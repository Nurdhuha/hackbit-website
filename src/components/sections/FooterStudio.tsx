"use client";

import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Instagram } from "lucide-react";
import Container from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";

export default function FooterStudio() {
    const { dict, locale } = useLocale();
    const currentYear = new Date().getFullYear();
    const homeHref = locale === "en" ? "/en" : "/";

    return (
        <footer className="relative z-10 bg-transparent border-t border-[#1c1f24] pt-12 pb-24 sm:pb-12">
            <Container>
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href={homeHref} className="inline-flex items-center gap-2 min-h-[44px] font-bold text-xl text-white">
                            <Image
                                src="/logo.png"
                                alt="Hackbit Logo"
                                width={32}
                                height={32}
                                className="w-8 h-8 rounded-full border border-white/10"
                            />
                            <span className="font-display">Hackbit<span className="text-brand-green"> Studio</span></span>
                        </Link>
                        <p className="text-neutral-500 text-sm max-w-xs">
                            {dict.footer.tagline}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-3">{dict.footer.quickLinksTitle}</h4>
                        <div className="flex flex-col">
                            {dict.navbar.links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="inline-flex items-center min-h-[44px] sm:min-h-[34px] text-neutral-500 hover:text-brand-green transition-colors text-sm"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-3">{dict.footer.contactTitle}</h4>
                        <div className="flex flex-col">
                            <a
                                href={`https://wa.me/${dict.global.whatsappNumber}?text=${encodeURIComponent(dict.global.whatsappMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[34px] text-neutral-500 hover:text-brand-green transition-colors text-sm"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp
                            </a>
                            <a
                                href="https://instagram.com/hackbit_studio"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[34px] text-neutral-500 hover:text-brand-green transition-colors text-sm"
                            >
                                <Instagram className="w-4 h-4" />
                                @hackbit_studio
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-[#1c1f24] text-center text-[#71717a] text-sm">
                    <p>© {currentYear} {dict.global.brandName}. {dict.footer.copyright}</p>
                </div>
            </Container>
        </footer>
    );
}
