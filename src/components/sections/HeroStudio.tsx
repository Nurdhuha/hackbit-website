"use client";

import { useRef, useSyncExternalStore } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import HeroMockup from "@/components/sections/HeroMockup";
import { useLocale } from "@/context/LocaleContext";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

const desktopLgSubscribe = (cb: () => void) => {
    const mq = window.matchMedia("(min-width: 1024px)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

export default function HeroStudio() {
    const { dict } = useLocale();
    const heroRef = useRef<HTMLElement>(null);
    const scrollRef = useRef(0);

    const isDesktop = useSyncExternalStore(
        desktopLgSubscribe,
        () => window.matchMedia("(min-width: 1024px)").matches,
        () => true
    );

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    const smoothScroll = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 26,
        restDelta: 0.001,
    });

    useMotionValueEvent(smoothScroll, "change", (latest) => {
        scrollRef.current = latest;
    });

    // Dramatic opposing parallax peel; on desktop all Hero text fades cleanly to 0 as ribbon zooms in
    const copyY = useTransform(smoothScroll, [0, 1], [0, -110]);
    const copyScale = useTransform(smoothScroll, [0, 1], [1, 0.9]);
    const copyRotateX = useTransform(smoothScroll, [0, 1], [0, 10]);
    const copyOpacity = useTransform(
        smoothScroll,
        isDesktop ? [0.05, 0.45] : [0.42, 0.92],
        isDesktop ? [1, 0] : [1, 0.1]
    );
    const copyPointerEvents = useTransform(copyOpacity, (val) => (val < 0.08 ? "none" : "auto"));

    const containerVariants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.055,
                delayChildren: 0.1,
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
        <section
            ref={heroRef}
            className="relative min-h-svh flex items-start lg:items-center justify-center pt-28 pb-10 sm:pt-32 sm:pb-14 lg:py-0 bg-transparent"
            style={{ perspective: "1200px" }}
        >
            {/* Soft luxury radial halo (fully feathered inside box to avoid hard edges) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-0 top-1/2 -translate-y-1/2 w-[92vw] max-w-[920px] aspect-square opacity-85"
                style={{
                    background:
                        "radial-gradient(circle at 50% 50%, rgba(118, 253, 15, 0.085), transparent 64%)",
                }}
            />

            <Container className="relative z-20 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
                    {/* Text Content with Awwwards Display Typography & Dramatic Scroll Peel */}
                    <motion.div
                        style={{
                            y: copyY,
                            scale: copyScale,
                            rotateX: copyRotateX,
                            opacity: copyOpacity,
                            pointerEvents: copyPointerEvents,
                            transformStyle: "preserve-3d",
                        }}
                        className="relative z-20 lg:col-span-6 min-w-0 px-2 sm:px-0 text-left"
                    >
                        <motion.h1
                            className="font-display text-[clamp(2.05rem,8.4vw,2.85rem)] sm:text-[3.35rem] lg:text-[3.6rem] xl:text-[4.25rem] font-semibold tracking-[-0.04em] text-[#f4f4f5] mb-4 sm:mb-6 leading-[1.01] sm:leading-[0.98] xl:leading-[1.0] text-balance tabular-nums"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {dict.hero.headline.split(" ").map((word, i, arr) => {
                                const cleanWord = word.toLowerCase().replace(/[^a-z0-9/]/g, "");
                                const isHighlighted = dict.hero.highlightWords.some((hw) => {
                                    const cleanHw = hw.toLowerCase().replace(/[^a-z0-9/]/g, "");
                                    return cleanHw.length > 0 && cleanWord === cleanHw;
                                });
                                return (
                                    <span key={i}>
                                        <span className="inline-block overflow-hidden align-bottom pb-[0.06em]">
                                            <motion.span
                                                variants={wordVariants}
                                                className={`inline-block ${isHighlighted ? "text-brand-green" : ""}`}
                                            >
                                                {word}
                                            </motion.span>
                                        </span>
                                        {i < arr.length - 1 ? " " : ""}
                                    </span>
                                );
                            })}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="text-[0.8125rem] sm:text-[0.9375rem] lg:text-[0.975rem] text-[#b0b0ba] mb-5 sm:mb-8 max-w-[46ch] leading-[1.62] tracking-[-0.005em]"
                        >
                            {dict.hero.subheadline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-2.5 sm:gap-3.5"
                        >
                            <Button
                                href={`https://wa.me/${dict.global.whatsappNumber}?text=${encodeURIComponent(dict.global.whatsappMessage)}`}
                                variant="primary"
                                className="w-full sm:w-auto bg-brand-green! text-black! hover:bg-brand-green/90! font-bold border-none active:scale-[0.98]"
                            >
                                {dict.global.ctas.consultation}
                            </Button>
                            <Button
                                href="#automation"
                                variant="outline"
                                className="w-full sm:w-auto border-[#272a30] text-[#f4f4f5] hover:border-brand-green/60 hover:text-brand-green active:scale-[0.98]"
                            >
                                {dict.global.ctas.howItWorks}
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Spacer + Fixed Full-Viewport Unbounded 3D Filter */}
                    <div className="lg:col-span-6 min-w-0 w-full">
                        <HeroMockup scrollRef={scrollRef} scrollProgress={smoothScroll} />
                    </div>
                </div>
            </Container>
        </section>
    );
}
