'use client'
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { RiArrowDownSLine, RiArrowRightLine, RiArrowRightUpLine, RiCloseLine, RiCpuLine, RiMenuLine } from "react-icons/ri";
import Image from "next/image";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "/", key: "home" },
  { href: "/products", key: "products" },
  { href: "/agent", key: "agent" },
  { href: "/rwa", key: "rwa" },
  { href: "/about", key: "about" },
] as const;

type Product = {
    key: string;
    href?: string;
    comingSoon?: boolean;
    icon?: string;
    iconWidth?: number;
    iconHeight?: number;
    iconPlate?: string;
    iconClass?: string;
    mobileIconClass?: string;
    cardLogo?: string;
    cardLogoWidth?: number;
    cardLogoHeight?: number;
    cardLogoClass?: string;
    dynamicIconFromHref?: boolean;
};

const PRODUCTS: Product[] = [
  {
    key: "productsAgentbus",
    href: "https://ai.coolha.com/",
    icon: "/logo/logo.png",
    iconWidth: 36,
    iconHeight: 36,
    iconPlate: "",
    iconClass: "size-9 rounded-full",
    mobileIconClass: "size-8 rounded-full",
    cardLogo: "/logo/logo.png",
    cardLogoWidth: 48,
    cardLogoHeight: 48,
    cardLogoClass: "size-12 rounded-full",
    dynamicIconFromHref: true,
  },
  {
    key: "productsDsh",
    href: "https://ai.coolha.com/dsh-agent-business",
    icon: "/logo/agentbus.svg",
    iconWidth: 32,
    iconHeight: 32,
    iconPlate: "",
    iconClass: "size-9 rounded-lg",
    mobileIconClass: "size-8 rounded-md",
    cardLogo: "/logo/agentbus.svg",
    cardLogoWidth: 32,
    cardLogoHeight: 32,
    cardLogoClass: "size-12 rounded-xl",
  },
  {
    key: "productsCompute",
    comingSoon: true,
    iconPlate: "bg-white/[0.06]",
  },
];

function IndexedSiteIcon({
    siteUrl,
    fallbackSrc,
    width,
    height,
    className,
}: {
    siteUrl: string;
    fallbackSrc: string;
    width: number;
    height: number;
    className?: string;
}) {
    const [failed, setFailed] = useState(false);
    const src = failed ? fallbackSrc : `/api/site-icon?url=${encodeURIComponent(siteUrl)}`;
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src}
            alt=""
            width={width}
            height={height}
            onError={() => setFailed(true)}
            className={className}
        />
    );
}

function ProductGlyph({ product, mobile = false }: { product: Product; mobile?: boolean }) {
    const className = mobile ? (product.mobileIconClass ?? product.iconClass) : product.iconClass;
    if (product.icon) {
        if (product.dynamicIconFromHref && product.href) {
            return (
                <IndexedSiteIcon
                    siteUrl={product.href}
                    fallbackSrc={product.icon}
                    width={product.iconWidth ?? 32}
                    height={product.iconHeight ?? 32}
                    className={className}
                />
            );
        }
        return (
            <Image
                src={product.icon}
                alt=""
                width={product.iconWidth ?? 32}
                height={product.iconHeight ?? 32}
                className={className}
            />
        );
    }
    return <RiCpuLine className="size-5 text-[#C8F237]" />;
}

function isActive(pathname: string, href: string) {
  const clean = pathname.replace(/^\/(en|zh-Hans|zh-Hant)/, "") || "/";
  if (href === "/") return clean === "/" || clean === "";
  return clean === href || clean.startsWith(href + "/");
}

export default function Header() {
    const pathname = usePathname();
    // 顶部时铺满全宽，向下滚动后收缩为圆角胶囊
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        // 滞后阈值：下滑超过 40px 才收缩，回到 16px 以内才展开，避免阈值附近反复切换
        const update = () => {
            const y = window.scrollY;
            setScrolled((prev) => (prev ? y > 16 : y > 40));
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    // 路由变化时关闭菜单
    useEffect(() => { setMenuOpen(false); }, [pathname]);

    return (
        <header className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${scrolled ? "px-3 pt-3 md:px-6 md:pt-4" : "px-0 pt-0"}`}>
            <div className={`glass-panel-strong mx-auto flex w-full items-center justify-between border transition-[max-width,height,padding,border-radius,border-color] duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
                scrolled
                    ? "h-14 max-w-5xl rounded-[1.75rem] border-white/12 px-2.5 md:px-3"
                    : "h-16 max-w-full rounded-none border-transparent px-4 md:h-18 md:px-6"
            }`}>

                <div className="flex items-center gap-4">
                    <Link href={'/'} className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F237]">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Image src="/logo/logo.png" alt="Coolha" width={40} height={40} className="rounded-xl" />
                        </motion.div>
                    </Link>

                    <ul className="hidden md:flex gap-1 items-center">
                        <LinkMenu pathname={pathname} />
                    </ul>
                </div>

                <div className="flex items-center gap-3">
                    <LanguageSwitcher />

                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full md:hidden"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((v) => !v)}
                    >
                        {menuOpen ? <RiCloseLine className="size-6" /> : <RiMenuLine className="size-6" />}
                    </Button>
                </div>
            </div>

            {/* 移动端下拉菜单：在导航条下方展开，点外部或链接关闭 */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        {/* 点击外部关闭的透明遮罩 */}
                        <motion.div
                            className="fixed inset-0 -z-10 md:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                            aria-hidden="true"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -12, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12, scale: 0.98 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-2 md:hidden"
                        >
                            <nav className="glass-panel-strong flex flex-col gap-1 rounded-2xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
                                <LinkMenu pathname={pathname} isMobile onNavigate={() => setMenuOpen(false)} />
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    )
}

function LinkMenu({ isMobile = false, pathname = "", onNavigate }: { isMobile?: boolean; pathname?: string; onNavigate?: () => void }) {
    const t = useTranslations('header');

    if (isMobile) {
        return (
            <>
                {NAV.map((item) => (
                    item.key === "products" ? (
                        <MobileProducts key={item.href} onNavigate={onNavigate} />
                    ) : (
                        <MobileNavLink
                            key={item.href}
                            href={item.href}
                            label={t(item.key)}
                            active={isActive(pathname, item.href)}
                            onClick={onNavigate}
                        />
                    )
                ))}
            </>
        );
    }

    return (
        <>
            {NAV.map((item) => {
                if (item.key === "products") {
                    return <DesktopProducts key={item.href} pathname={pathname} />;
                }

                const active = isActive(pathname, item.href);
                return (
                    <li key={item.href} className="list-none">
                        <Link
                            href={item.href}
                            prefetch={false}
                            aria-current={active ? "page" : undefined}
                            className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                                active
                                    ? "bg-white/[0.12] text-white"
                                    : "text-white/55 hover:bg-white/[0.06] hover:text-white"
                            }`}
                        >
                            {t(item.key)}
                        </Link>
                    </li>
                );
            })}
        </>
    );
}

function DesktopProducts({ pathname }: { pathname: string }) {
    const t = useTranslations('header');
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const rootRef = useRef<HTMLLIElement>(null);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const cancelClose = () => {
        if (closeTimer.current) {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
    };

    const show = () => {
        cancelClose();
        setOpen(true);
    };

    const hide = () => {
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), 160);
    };

    useEffect(() => {
        return () => cancelClose();
    }, []);

    // 路由切换、点击外部、按 Esc、页面滚动时收起
    useEffect(() => {
        if (!open) return;

        const onPointerDown = (event: PointerEvent) => {
            if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        const onScroll = () => setOpen(false);

        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("scroll", onScroll);
        };
    }, [open]);

    useEffect(() => { setOpen(false); }, [pathname]);

    const activeProduct = PRODUCTS[active];

    return (
        <li
            ref={rootRef}
            className="relative list-none"
            onMouseEnter={show}
            onMouseLeave={hide}
        >
            <button
                type="button"
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    open
                        ? "bg-white/[0.12] text-white"
                        : "text-white/55 hover:bg-white/[0.06] hover:text-white"
                }`}
            >
                {t("products")}
                <RiArrowDownSLine className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 top-full z-50 pt-2"
                        style={{ transformOrigin: "top left" }}
                    >
                        <div className="glass-panel-strong w-[600px] max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 p-2">
                            <div className="grid grid-cols-[max-content_minmax(0,1fr)] gap-2">
                                <div className="flex flex-col justify-start gap-1 rounded-xl bg-black/25 p-1.5">
                                    {PRODUCTS.map((product, index) => (
                                        <button
                                            key={product.key}
                                            type="button"
                                            onMouseEnter={() => setActive(index)}
                                            onFocus={() => setActive(index)}
                                            onClick={() => setActive(index)}
                                            className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                                                active === index
                                                    ? "bg-white/[0.10] text-white"
                                                    : "text-white/60 hover:bg-white/[0.06] hover:text-white"
                                            }`}
                                        >
                                            <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${product.iconPlate ?? ""}`}>
                                                <ProductGlyph product={product} />
                                            </span>
                                            <span className="flex-1 whitespace-nowrap text-sm font-medium leading-snug">
                                                {t(product.key)}
                                            </span>
                                            {product.comingSoon ? (
                                                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#C8F237]/25 bg-[#C8F237]/10 px-2 py-0.5 text-[10px] font-semibold leading-none text-[#C8F237]">
                                                    {t("productsComingSoon")}
                                                </span>
                                            ) : (
                                                <RiArrowRightLine
                                                    className={`size-4 shrink-0 transition-colors ${
                                                        active === index ? "text-white/60" : "text-white/25"
                                                    }`}
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>

                                {activeProduct.comingSoon ? (
                                    <motion.div
                                        key={activeProduct.key}
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.16 }}
                                        className="product-preview-card relative flex min-h-[236px] cursor-default flex-col justify-between overflow-hidden rounded-xl p-5"
                                    >
                                        <div className="flex h-12 items-center gap-2.5">
                                            <span className="flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]">
                                                <RiCpuLine className="size-7 text-[#C8F237]" />
                                            </span>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-white">{t(activeProduct.key)}</div>
                                            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8F237]">
                                                <span className="size-1.5 rounded-full bg-[#C8F237]" aria-hidden="true" />
                                                {t("productsComingSoon")}
                                            </span>
                                        </div>
                                    </motion.div>
                                ) : (
                                <motion.a
                                    key={activeProduct.key}
                                    href={activeProduct.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.16 }}
                                    className="product-preview-card group relative flex min-h-[236px] flex-col justify-between overflow-hidden rounded-xl p-5"
                                >
                                    <div className="flex h-12 items-center gap-2.5">
                                        {activeProduct.cardLogo && (
                                            activeProduct.dynamicIconFromHref && activeProduct.href ? (
                                                <IndexedSiteIcon
                                                    siteUrl={activeProduct.href}
                                                    fallbackSrc={activeProduct.cardLogo}
                                                    width={activeProduct.cardLogoWidth ?? 32}
                                                    height={activeProduct.cardLogoHeight ?? 32}
                                                    className={activeProduct.cardLogoClass}
                                                />
                                            ) : (
                                                <Image
                                                    src={activeProduct.cardLogo}
                                                    alt=""
                                                    width={activeProduct.cardLogoWidth ?? 32}
                                                    height={activeProduct.cardLogoHeight ?? 32}
                                                    className={activeProduct.cardLogoClass}
                                                />
                                            )
                                        )}
                                        {activeProduct.key === "productsAgentbus" && (
                                            <span className="text-[24px] font-semibold leading-none tracking-tight text-white">
                                                Coolha<span className="text-[#C8F237]"> AI</span>
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-white">{t(activeProduct.key)}</div>
                                        <p className="mt-2 text-xs leading-relaxed text-white/60">
                                            {t(`${activeProduct.key}Desc`)}
                                        </p>
                                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#C8F237]">
                                            {t("productsVisit")}
                                            <RiArrowRightUpLine className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        </span>
                                    </div>
                                </motion.a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </li>
    );
}

function MobileProducts({ onNavigate }: { onNavigate?: () => void }) {
    const t = useTranslations('header');
    const [open, setOpen] = useState(false);

    return (
        <div className="flex flex-col">
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 transition-colors ${
                    open ? "bg-white/[0.12] text-white" : "text-white/65 hover:bg-white/[0.06] hover:text-white"
                }`}
            >
                <span className="text-base font-medium">{t("products")}</span>
                <RiArrowDownSLine className={`size-5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="flex flex-col gap-1 px-2 pb-2 pt-1">
                            {PRODUCTS.map((product) =>
                                product.comingSoon ? (
                                    <div
                                        key={product.key}
                                        className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3"
                                    >
                                        <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg ${product.iconPlate ?? ""}`}>
                                            <ProductGlyph product={product} mobile />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-white">
                                                {t(product.key)}
                                                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#C8F237]/25 bg-[#C8F237]/10 px-2 py-0.5 text-[10px] font-semibold leading-none text-[#C8F237]">
                                                    {t("productsComingSoon")}
                                                </span>
                                            </span>
                                        </span>
                                    </div>
                                ) : (
                                    <a
                                        key={product.key}
                                        href={product.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={onNavigate}
                                        className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 transition-colors hover:bg-white/[0.08]"
                                    >
                                        <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg ${product.iconPlate ?? ""}`}>
                                            <ProductGlyph product={product} mobile />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="flex items-center gap-1 text-sm font-medium text-white">
                                                {t(product.key)}
                                                <RiArrowRightUpLine className="size-3.5 text-white/45" />
                                            </span>
                                            <span className="mt-1 block text-xs leading-relaxed text-white/50">
                                                {t(`${product.key}Desc`)}
                                            </span>
                                        </span>
                                    </a>
                                )
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function MobileNavLink({ href, label, active = false, onClick, isExternal = false }: { href: string; label: string; active?: boolean; onClick?: () => void; isExternal?: boolean }) {
    return (
        <Link
            href={href}
            target={isExternal ? "_blank" : undefined}
            aria-current={active ? "page" : undefined}
            onClick={onClick}
            className={`group flex items-center justify-between rounded-xl px-4 py-3 transition-colors ${
                active
                    ? "bg-white/[0.12] text-white"
                    : "text-white/65 hover:bg-white/[0.06] hover:text-white"
            }`}
        >
            <span className="text-base font-medium">{label}{isExternal && <> ↗</>}</span>
            {active && <span className="size-2 rounded-full bg-[#C8F237] shadow-[0_0_10px_2px_rgba(200,242,55,0.35)]" aria-hidden="true" />}
        </Link>
    );
}
