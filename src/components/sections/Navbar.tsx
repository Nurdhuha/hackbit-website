"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

const compactNavSubscribe = (cb: () => void) => {
    const mq = window.matchMedia("(max-width: 1023px)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

function isInsidePinnedScrollSection(): boolean {
    const sections = document.querySelectorAll<HTMLElement>('[data-hide-navbar="true"]');
    if (sections.length === 0) return false;

    const navZoneTop = 0;
    const navZoneBottom = 96;

    // Treat consecutive pinned sections as one gap-free hide zone so scrolling
    // up across their shared seam never flashes the navbar back into view.
    let minTop = Infinity;
    let maxBottom = -Infinity;
    for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= navZoneBottom && rect.bottom >= navZoneTop) {
            return true;
        }
        if (rect.top < minTop) minTop = rect.top;
        if (rect.bottom > maxBottom) maxBottom = rect.bottom;
    }

    return minTop <= navZoneBottom && maxBottom >= navZoneTop;
}

export default function Navbar() {
    const { dict, locale } = useLocale();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();
    const lastScrollY = useRef(0);

    const isCompactViewport = useSyncExternalStore(
        compactNavSubscribe,
        () => window.matchMedia("(max-width: 1023px)").matches,
        () => false
    );

    const evaluateNavVisibility = useCallback(
        (latest: number) => {
            setIsScrolled(latest > 50);

            if (isCompactViewport && isInsidePinnedScrollSection()) {
                setHidden(true);
                lastScrollY.current = latest;
                return;
            }

            const diff = latest - lastScrollY.current;
            if (Math.abs(diff) > 15) {
                if (latest > lastScrollY.current && latest > 100) {
                    setHidden(true);
                } else {
                    setHidden(false);
                }
                lastScrollY.current = latest;
            } else if (latest <= 100) {
                setHidden(false);
            }
        },
        [isCompactViewport]
    );

    useMotionValueEvent(scrollY, "change", evaluateNavVisibility);

    useEffect(() => {
        const sync = () => evaluateNavVisibility(window.scrollY);
        sync();
        window.addEventListener("resize", sync, { passive: true });
        return () => window.removeEventListener("resize", sync);
    }, [evaluateNavVisibility]);

    const homeHref = locale === "en" ? "/en" : "/";
    const resolveHref = (href: string) => (href.startsWith("#") ? `${homeHref}${href}` : href);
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
                        className="flex items-center gap-1.5 sm:gap-2 min-h-[44px] font-bold text-lg sm:text-xl text-white tracking-tight shrink-0"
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
                                href={resolveHref(link.href)}
                                className="relative py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-150 group"
                            >
                                <span>{link.label}</span>
                                <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-brand-green rounded-full transition-all duration-200 ease-out group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    {/* Desktop / Tablet CTA & Language Switcher */}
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

                    {/* Mobile Menu Toggle with 3-line morphing animation */}
                    <div className="flex sm:hidden items-center">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-white hover:bg-neutral-800/80 rounded-lg transition-colors cursor-pointer"
                            aria-label={mobileMenuOpen ? dict.navbar.closeMenuLabel : dict.navbar.openMenuLabel}
                            aria-expanded={mobileMenuOpen}
                        >
                            <span className="relative flex flex-col items-center justify-center w-5 h-4" aria-hidden="true">
                                <motion.span
                                    initial={false}
                                    animate={
                                        mobileMenuOpen
                                            ? { rotate: 45, y: 0, width: "20px" }
                                            : { rotate: 0, y: -6, width: "20px" }
                                    }
                                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute block h-[1.75px] bg-current rounded-full origin-center"
                                />
                                <motion.span
                                    initial={false}
                                    animate={
                                        mobileMenuOpen
                                            ? { opacity: 0, scaleX: 0 }
                                            : { opacity: 1, scaleX: 1 }
                                    }
                                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute block h-[1.75px] w-5 bg-current rounded-full origin-center"
                                />
                                <motion.span
                                    initial={false}
                                    animate={
                                        mobileMenuOpen
                                            ? { rotate: -45, y: 0, width: "20px" }
                                            : { rotate: 0, y: 6, width: "20px" }
                                    }
                                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute block h-[1.75px] bg-current rounded-full origin-center"
                                />
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu (links only; consultation CTA lives in Hero & FloatingWA) */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="md:hidden overflow-hidden border-t border-neutral-800"
                        >
                            <div className="py-4 flex flex-col gap-1">
                                {dict.navbar.links.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={resolveHref(link.href)}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center min-h-[44px] px-4 py-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-brand-green rounded-lg font-medium transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Container>
        </motion.nav>
    );
}
