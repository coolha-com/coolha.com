import { NextRequest, NextResponse } from "next/server";

const ALLOWED_HOST_SUFFIXES = [".coolha.com", ".agentbus.top"];
const ALLOWED_HOSTS = new Set(["coolha.com", "agentbus.top"]);

function isAllowedHost(hostname: string) {
  const lower = hostname.toLowerCase();
  if (ALLOWED_HOSTS.has(lower)) return true;
  return ALLOWED_HOST_SUFFIXES.some((suffix) => lower.endsWith(suffix));
}

function parseIconUrl(html: string, baseUrl: URL): URL | null {
  const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
  const candidates: { url: URL; score: number }[] = [];

  for (const tag of linkTags) {
    const relMatch = tag.match(/\brel=["']([^"']+)["']/i);
    const hrefMatch = tag.match(/\bhref=["']([^"']+)["']/i);
    if (!relMatch || !hrefMatch) continue;

    const rel = relMatch[1].toLowerCase();
    if (!rel.includes("icon")) continue;

    const rawHref = hrefMatch[1].trim();
    if (!rawHref) continue;

    let resolved: URL;
    try {
      resolved = new URL(rawHref, baseUrl);
    } catch {
      continue;
    }

    if ((resolved.protocol !== "https:" && resolved.protocol !== "http:") || !isAllowedHost(resolved.hostname)) {
      continue;
    }

    const typeMatch = tag.match(/\btype=["']([^"']+)["']/i);
    const sizesMatch = tag.match(/\bsizes=["'](\d+)x\d+["']/i);
    const type = typeMatch?.[1].toLowerCase() ?? "";
    const size = sizesMatch ? Number(sizesMatch[1]) : 0;

    let score = 10;
    if (rel.includes("apple-touch-icon")) score += 40;
    if (type.includes("svg") || resolved.pathname.toLowerCase().endsWith(".svg")) score += 50;
    if (type.includes("png") || resolved.pathname.toLowerCase().endsWith(".png")) score += 30;
    if (size >= 128 && size <= 512) score += 20;
    else if (size >= 64) score += 10;

    candidates.push({ url: resolved, score });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.url ?? new URL("/favicon.ico", baseUrl);
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");
  if (!rawUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: "Invalid url" }, { status: 400 });
  }

  if ((targetUrl.protocol !== "https:" && targetUrl.protocol !== "http:") || !isAllowedHost(targetUrl.hostname)) {
    return NextResponse.json({ error: "Host not allowed" }, { status: 403 });
  }

  try {
    const pageRes = await fetch(targetUrl.toString(), {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
      headers: {
        "User-Agent": "coolha-site-icon/1.0",
        Accept: "text/html,application/xhtml+xml",
      },
    });

    const iconUrl = pageRes.ok
      ? parseIconUrl(await pageRes.text(), targetUrl)
      : new URL("/favicon.ico", targetUrl);

    if (!iconUrl || !isAllowedHost(iconUrl.hostname)) {
      return NextResponse.json({ error: "Icon not found" }, { status: 404 });
    }

    const iconRes = await fetch(iconUrl.toString(), {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
      headers: {
        "User-Agent": "coolha-site-icon/1.0",
        Accept: "image/*",
      },
    });

    if (!iconRes.ok) {
      return NextResponse.json({ error: "Failed to fetch icon" }, { status: 502 });
    }

    const contentType = iconRes.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("image/")) {
      return NextResponse.json({ error: "Upstream response is not an image" }, { status: 502 });
    }

    const body = await iconRes.arrayBuffer();
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return NextResponse.json({ error: "Unable to index site icon" }, { status: 502 });
  }
}
