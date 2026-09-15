"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

export default function Navbar() {
    const { dict } = useLocale();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();
    const lastScrollY = useRef(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Toggle background based on scroll
        setIsScrolled(latest > 50);

        // Handle hide/show on scroll — low threshold for instant response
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

    return (
        <motion.nav
            initial="transparent"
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
                    transition: { visibility: { delay: 0.3 } },
                },
            }}
            animate={hidden && !mobileMenuOpen ? "hidden" : "visible"}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 z-50 w-full"
        >
            {/* Background Layer — blur applies instantly, only colors transition */}
            <div
                className={`absolute inset-0 z-[-1] border-b transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
                    isScrolled || mobileMenuOpen
                        ? "bg-black/50 backdrop-blur-xl border-white/5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
                        : "bg-transparent border-transparent shadow-none"
                }`}
            />
            <Container>
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white tracking-tight">
                        <Image
                            src="/logo.png"
                            alt="Hackbit Logo"
                            width={32}
                            height={32}
                            className="w-8 h-8 rounded-full border border-white/10"
                        />
                        <span>Hackbit<span className="text-brand-green"> Studio</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {dict.navbar.links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA & Language Switcher */}
                    <div className="hidden sm:flex items-center gap-3">
                        <LanguageSwitcher />
                        <Button
                            href={`https://wa.me/${dict.global.whatsappNumber}?text=${encodeURIComponent(dict.global.whatsappMessage)}`}
                            variant="primary"
                            className="bg-brand-green! text-black! font-bold py-2! h-auto! text-xs"
                        >
                            {dict.global.ctas.consultation}
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="flex sm:hidden items-center gap-2">
                        <LanguageSwitcher />
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 text-white hover:bg-neutral-800 rounded-lg transition-colors"
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:hidden py-4 border-t border-neutral-800"
                    >
                        <div className="flex flex-col gap-2">
                            {dict.navbar.links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="px-4 py-3 text-neutral-400 hover:bg-neutral-800 hover:text-brand-green rounded-lg font-medium transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-2">
                                <LanguageSwitcher variant="drawer" />
                            </div>
                            <Button
                                href={`https://wa.me/${dict.global.whatsappNumber}?text=${encodeURIComponent(dict.global.whatsappMessage)}`}
                                variant="primary"
                                className="mt-3 bg-brand-green! text-black! font-bold"
                            >
                                {dict.global.ctas.consultation}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </Container>
        </motion.nav>
    );
}
