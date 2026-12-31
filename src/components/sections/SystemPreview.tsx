"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";

const STEP_DURATION_MS = 2800;
const EASE = [0.22, 1, 0.36, 1] as const;

const STEP_ICONS = {
    chat: MessageCircle,
    check: ShieldCheck,
    done: CheckCircle2,
};

const reducedMotionSubscribe = (cb: () => void) => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

export default function SystemPreview() {
    const { dict } = useLocale();
    const { preview } = dict;

    const prefersReducedMotion = useSyncExternalStore(
        reducedMotionSubscribe,
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        () => false
    );

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (prefersReducedMotion) return;
        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % preview.steps.length);
        }, STEP_DURATION_MS);
        return () => window.clearInterval(timer);
    }, [prefersReducedMotion, preview.steps.length, activeIndex]);

    return (
        <section
            id="preview"
            className="relative z-10 py-14 sm:py-24 bg-transparent border-t border-[#1c1f24] scroll-mt-20 overflow-hidden"
        >
            <Container>
                <motion.div
                    initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 24 }}
                    whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="text-center max-w-xl mx-auto mb-8 sm:mb-12"
                >
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mb-3 rounded-full bg-[#15171a] border border-[#262930] font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#b0b0ba]">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        {preview.badge}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#f4f4f5] mb-2.5 text-balance">
                        {preview.title}
                    </h2>
                    <p className="text-[#b0b0ba] text-sm sm:text-base leading-[1.6]">
                        {preview.subtitle}
                    </p>
                </motion.div>

                {/* 3 plain-language step cards highlighting in sequence */}
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-5">
                    {preview.steps.map((step, idx) => {
                        const Icon = STEP_ICONS[step.id];
                        const isActive = prefersReducedMotion || activeIndex === idx;

                        return (
                            <motion.button
                                key={step.id}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-pressed={activeIndex === idx}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                                className={`group relative flex lg:flex-col items-start gap-4 p-5 sm:p-6 lg:p-7 rounded-2xl border text-left cursor-pointer overflow-hidden transition-all duration-300 ease-out active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                                    isActive
                                        ? "bg-[#111510] border-brand-green/55 opacity-100 shadow-[0_18px_40px_-24px_rgba(118,253,15,0.22)]"
                                        : "bg-[#0f1012] border-[#202226] opacity-55 hover:opacity-85 hover:border-[#2e3239]"
                                }`}
                            >
                                <div
                                    className={`flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl shrink-0 border transition-colors duration-300 ${
                                        isActive
                                            ? "bg-brand-green/15 border-brand-green/40 text-brand-green"
                                            : "bg-[#15171a] border-[#202226] text-[#a1a1aa] group-hover:text-[#f4f4f5]"
                                    }`}
                                >
                                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <span
                                            className={`font-mono text-xs font-semibold tabular-nums transition-colors duration-300 ${
                                                isActive ? "text-brand-green" : "text-[#71717a]"
                                            }`}
                                        >
                                            {step.number}.
                                        </span>
                                        <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#f4f4f5]">
                                            {step.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm sm:text-[15px] text-[#b0b0ba] leading-[1.6]">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Thin active loop indicator along bottom edge */}
                                {!prefersReducedMotion && activeIndex === idx && (
                                    <motion.div
                                        key={`bar-${idx}-${activeIndex}`}
                                        aria-hidden="true"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: STEP_DURATION_MS / 1000, ease: "linear" }}
                                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-green origin-left"
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>

                <p className="mt-6 sm:mt-8 text-center text-xs text-[#71717a]">
                    {preview.caption}
                </p>
            </Container>
        </section>
    );
}
