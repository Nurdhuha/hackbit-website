"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Container from "@/components/ui/Container";
import PricingCard from "@/components/ui/PricingCard";
import { useLocale } from "@/context/LocaleContext";

export default function PricingTables() {
    const { dict } = useLocale();
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "center center"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 26,
        restDelta: 0.001,
    });

    // Dramatic perspective lift scrubbed with scroll
    const cardRotateX = useTransform(smoothProgress, [0, 1], [24, 0]);
    const cardScale = useTransform(smoothProgress, [0, 1], [0.86, 1]);
    const cardY = useTransform(smoothProgress, [0, 1], [92, 0]);
    const cardOpacity = useTransform(smoothProgress, [0, 0.45], [0.25, 1]);

    return (
        <section
            id="pricing"
            ref={sectionRef}
            className="relative z-10 py-16 sm:py-24 bg-transparent border-t border-[#1c1f24] scroll-mt-20 overflow-hidden"
        >
            <Container>
                <motion.div
                    initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 28 }}
                    whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
                >
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#f4f4f5] mb-3 text-balance">
                        {dict.pricing.headerTitle}
                    </h2>
                    <p className="text-[#b0b0ba] leading-[1.65]">{dict.pricing.headerSubtitle}</p>
                </motion.div>

                <div className="max-w-xl mx-auto" style={{ perspective: "1100px" }}>
                    {dict.pricing.plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            style={{
                                rotateX: cardRotateX,
                                scale: cardScale,
                                y: cardY,
                                opacity: cardOpacity,
                                transformStyle: "preserve-3d",
                            }}
                        >
                            <PricingCard {...plan} />
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
