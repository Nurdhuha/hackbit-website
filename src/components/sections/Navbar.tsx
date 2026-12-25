"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

export default function Navbar() {
    const { dict, locale } = useLocale();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();
    const lastScrollY = useRef(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);

        const diff = latest - lastScrollY.current;
        if (Math.abs(diff) > 15) {
            if (latest > lastScrollY.current && latest > 100) {
                setHidden(true);
            } else {
                setHidden(false);
            }
            lastScrollY.current = latest;
        }
    });

    const homeHref = locale === "en" ? "/en" : "/";
    const waHref = `https://wa.me/${dict.global.whatsappNumber}?text=${encodeURIComponent(dict.global.whatsappMessage)}`;

    return (
        <motion.nav
            initial="visible"
            variants={{
                visible: {
                    y: 0,
                    visibility: "visible" as const,
                    pointerEvents: "auto" as const,
                },
                hidden: {
                    y: "-100%",
                    visibility: "hidden" as const,
                    pointerEvents: "none" as const,
                    transition: { visibility: { delay: 0.25 } },
                },
            }}
            animate={hidden && !mobileMenuOpen ? "hidden" : "visible"}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 z-50 w-full"
        >
            {/* Background Layer */}
            <div
                className={`absolute inset-0 z-[-1] border-b transition-[background-color,border-color,box-shadow] duration-250 ease-out ${
                    isScrolled || mobileMenuOpen
                        ? "bg-black/65 backdrop-blur-xl border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
                        : "bg-transparent border-transparent shadow-none"
                }`}
            />
            <Container>
                <div className="flex h-16 items-center justify-between">
                    <Link
                        href={homeHref}
                        className="flex items-center gap-2 min-h-[44px] font-bold text-xl text-white tracking-tight"
                    >
                        <Image
                            src="/logo.png"
                            alt="Hackbit Logo"
                            width={32}
                            height={32}
                            className="w-8 h-8 rounded-full border border-white/10"
                        />
                        <span>Hackbit<span className="font-display text-brand-green"> Studio</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {dict.navbar.links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-150 group"
                            >
                                <span>{link.label}</span>
                                <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-brand-green rounded-full transition-all duration-200 ease-out group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA & Language Switcher */}
                    <div className="hidden sm:flex items-center gap-3">
                        <LanguageSwitcher />
                        <Button
                            href={waHref}
                            variant="primary"
                            className="bg-brand-green! text-black! hover:bg-brand-green/90! font-bold py-2! h-auto! text-xs"
                        >
                            {dict.global.ctas.consultation}
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="flex sm:hidden items-center gap-2">
                        <LanguageSwitcher />
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-white hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                            aria-label={mobileMenuOpen ? dict.navbar.closeMenuLabel : dict.navbar.openMenuLabel}
                            aria-expanded={mobileMenuOpen}
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="md:hidden overflow-hidden border-t border-neutral-800"
                        >
                            <div className="py-4 flex flex-col gap-2">
                                {dict.navbar.links.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center min-h-[44px] px-4 py-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-brand-green rounded-lg font-medium transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="pt-2">
                                    <LanguageSwitcher variant="drawer" />
                                </div>
                                <Button
                                    href={waHref}
                                    variant="primary"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="mt-3 min-h-[44px] bg-brand-green! text-black! font-bold"
                                >
                                    {dict.global.ctas.consultation}
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Container>
        </motion.nav>
    );
}
