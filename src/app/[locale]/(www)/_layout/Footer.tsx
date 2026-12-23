'use client'
import { Link } from "@/i18n/navigation";
import MediaLink from "./MediaLink";
import { useTranslations } from "next-intl";
import { RiArrowRightUpLine } from "react-icons/ri";

export default function Footer() {
    const t = useTranslations('footer');
    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-[#0a0a0b]/70">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#C8F237]/60 to-transparent" />
            <div className="px-6 py-16">
                <div className="mx-auto w-full max-w-5xl md:px-3">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Media Column */}
                    <div className="flex flex-col gap-4">
                        <h3 className="quiet-label text-xs font-semibold">{t("media")}</h3>
                        <div className="flex flex-wrap gap-2">
                            <MediaLink />
                        </div>
                    </div>

                    {/* Products Column */}
                    <div className="flex flex-col gap-4">
                        <h3 className="quiet-label text-xs font-semibold">{t("products")}</h3>
                        <div className="flex flex-col gap-3">
                            <a href="https://ai.coolha.com/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-sm leading-6 text-white/55 transition-colors hover:text-white">
                                {t("productsAgentbus")}
                                <RiArrowRightUpLine className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                            </a>
                            <a href="https://ai.coolha.com/dsh-agent-business" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-sm leading-6 text-white/55 transition-colors hover:text-white">
                                {t("productsDsh")}
                                <RiArrowRightUpLine className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                            </a>
                        </div>
                    </div>

                    {/* Info Column */}
                    <div className="flex flex-col gap-4">
                        <h3 className="quiet-label text-xs font-semibold">{t("info")}</h3>
                        <div className="flex flex-col gap-3">

                            <Link href={`/agent`} prefetch={false} className="text-sm leading-6 text-white/55 transition-colors hover:text-white">
                                {t("agent")}
                            </Link>
                            <Link href={`/rwa`} prefetch={false} className="text-sm leading-6 text-white/55 transition-colors hover:text-white">
                                {t("rwa")}
                            </Link>
                            <Link href={`/about`} prefetch={false} className="text-sm leading-6 text-white/55 transition-colors hover:text-white">
                                {t("about")}
                            </Link>
                        </div>
                    </div>

                    {/* Resources Column */}
                    <div className="flex flex-col gap-4">
                        <h3 className="quiet-label text-xs font-semibold">{t("resources")}</h3>
                        <div className="flex flex-col gap-3">
                            <Link href={`/privacy`} prefetch={false} className="text-sm leading-6 text-white/55 transition-colors hover:text-white">
                                {t("privacy")}
                            </Link>
                            <Link href={`/terms`} prefetch={false} className="text-sm leading-6 text-white/55 transition-colors hover:text-white">
                                {t("terms")}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-14 border-t border-white/10 pt-8 text-center">
                    <p className="text-xs leading-5 text-white/40">
                        © 2026 coolha.com All rights reserved.
                    </p>
                </div>
                </div>
            </div>
        </footer>
    )
}
