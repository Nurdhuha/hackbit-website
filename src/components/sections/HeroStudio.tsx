"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import HeroMockup from "@/components/sections/HeroMockup";
import { useLocale } from "@/context/LocaleContext";
import { motion } from "framer-motion";

export default function HeroStudio() {
    const { dict } = useLocale();

    const containerVariants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.065,
                delayChildren: 0.08,
            },
        },
    };

    const wordVariants = {
        hidden: {
            y: "110%",
            opacity: 0,
        },
        visible: {
            y: "0%",
            opacity: 1,
            transition: {
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (
        <section className="relative overflow-hidden min-h-screen flex items-center justify-center pt-20 bg-[#08090c]">
            {/* Subtle directional vignette positioned solely behind visual column */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[70vw] max-w-[780px] aspect-square opacity-70"
                style={{
                    background:
                        "radial-gradient(circle at 60% 50%, rgba(118, 253, 15, 0.08), transparent 64%)",
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#202226] to-transparent"
            />

            <Container className="relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Text Content */}
                    <div className="lg:col-span-5 min-w-0 text-center lg:text-left">
                        {/* Crisp Per-Word Masked Slide-Up */}
                        <motion.h1
                            className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-bold tracking-tight text-white mb-6 leading-[1.08]"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {dict.hero.headline.split(" ").map((word, i) => {
                                const cleanWord = word.toLowerCase().replace(/[^a-z0-9/]/g, "");
                                const isHighlighted = dict.hero.highlightWords.some((hw) => {
                                    const cleanHw = hw.toLowerCase().replace(/[^a-z0-9/]/g, "");
                                    return cleanHw.length > 0 && cleanWord === cleanHw;
                                });
                                return (
                                    <span
                                        key={i}
                                        className="inline-block overflow-hidden align-bottom pb-1 mr-2.5 sm:mr-3.5"
                                    >
                                        <motion.span
                                            variants={wordVariants}
                                            className={`inline-block ${isHighlighted ? "text-brand-green" : ""}`}
                                        >
                                            {word}
                                        </motion.span>
                                    </span>
                                );
                            })}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="text-base sm:text-lg text-neutral-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                        >
                            {dict.hero.subheadline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                        >
                            <Button
                                href={`https://wa.me/${dict.global.whatsappNumber}?text=${encodeURIComponent(dict.global.whatsappMessage)}`}
                                variant="primary"
                                className="w-full max-w-xs sm:max-w-none sm:w-auto bg-brand-green! text-black! hover:bg-brand-green/90! font-bold border-none active:scale-[0.98]"
                            >
                                {dict.global.ctas.consultation}
                            </Button>
                            <Button
                                href="#automation"
                                variant="outline"
                                className="w-full max-w-xs sm:max-w-none sm:w-auto border-[#272a30] text-[#f4f4f5] hover:border-brand-green/60 hover:text-brand-green active:scale-[0.98]"
                            >
                                {dict.global.ctas.liveDemo}
                            </Button>
                        </motion.div>
                    </div>

                    {/* Visual Content — Process-Compression 3D Studio Bezel */}
                    <div className="lg:col-span-7 min-w-0 w-full">
                        <HeroMockup />
                    </div>
                </div>
            </Container>
        </section>
    );
}
