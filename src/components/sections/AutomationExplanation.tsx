"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useScroll, useTransform, useSpring } from "framer-motion";
import Container from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";
import { canRunHardwareWebGL } from "@/lib/webgl";
import { FileSpreadsheet, MessageSquare, Mail, LineChart, FileText, Bell } from "lucide-react";

const EngineCore3D = dynamic(
    () => import("@/components/three/EngineCore3D"),
    { ssr: false }
);

const emptySubscribe = () => () => {};
const desktopSubscribe = (cb: () => void) => {
    const mq = window.matchMedia("(min-width: 1024px)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

const INPUT_ICONS = [MessageSquare, FileSpreadsheet, Mail];
const OUTPUT_ICONS = [LineChart, Bell, FileText];

function EngineCoreFallback({ orientation }: { orientation: "horizontal" | "vertical" }) {
    const isHorizontal = orientation === "horizontal";
    return (
        <div className="relative w-full h-full flex items-center justify-center" aria-hidden="true">
            <svg
                viewBox={isHorizontal ? "0 0 360 240" : "0 0 300 240"}
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full"
                fill="none"
            >
                {isHorizontal ? (
                    <>
                        <path d="M 0 76 C 72 44, 128 118, 180 128 L 360 112" stroke="#52525b" strokeWidth="1.2" />
                        <path d="M 0 128 C 72 156, 130 98, 180 128 L 360 128" stroke="#76fd0f" strokeWidth="1.8" />
                        <path d="M 0 180 C 76 208, 136 138, 180 128 L 360 144" stroke="#52525b" strokeWidth="1.2" />
                        <ellipse cx="180" cy="128" rx="22" ry="52" stroke="#3f444d" strokeWidth="1.2" />
                        <ellipse cx="180" cy="128" rx="15" ry="38" stroke="#76fd0f" strokeWidth="1.5" strokeOpacity="0.85" />
                        <circle cx="180" cy="128" r="4" fill="#76fd0f" />
                    </>
                ) : (
                    <>
                        <path d="M 104 0 C 82 54, 138 92, 150 120 L 128 240" stroke="#52525b" strokeWidth="1.2" />
                        <path d="M 150 0 C 174 52, 128 86, 150 120 L 150 240" stroke="#76fd0f" strokeWidth="1.8" />
                        <path d="M 196 0 C 218 54, 162 92, 150 120 L 172 240" stroke="#52525b" strokeWidth="1.2" />
                        <ellipse cx="150" cy="120" rx="54" ry="18" stroke="#3f444d" strokeWidth="1.2" />
                        <ellipse cx="150" cy="120" rx="38" ry="12" stroke="#76fd0f" strokeWidth="1.5" strokeOpacity="0.85" />
                        <circle cx="150" cy="120" r="4" fill="#76fd0f" />
                    </>
                )}
            </svg>
        </div>
    );
}

export default function AutomationExplanation() {
    const { dict } = useLocale();
    const containerRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef(0);
    const [contextLost, setContextLost] = useState(false);

    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    const isDesktop = useSyncExternalStore(
        desktopSubscribe,
        () => window.matchMedia("(min-width: 1024px)").matches,
        () => true
    );

    const webglEnabled = useSyncExternalStore(
        emptySubscribe,
        () => canRunHardwareWebGL(),
        () => false
    );

    const handleContextLost = useCallback(() => {
        setContextLost(true);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Relaxed cinematic spring for calm scroll illumination
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 65,
        damping: 24,
        restDelta: 0.0005,
    });

    useMotionValueEvent(smoothProgress, "change", (latest) => {
        progressRef.current = latest;
    });

    const headerClip = useTransform(smoothProgress, [0, 0.18], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
    const headerY = useTransform(smoothProgress, [0, 0.18], [24, 0]);

    const inputOpacity = useTransform(smoothProgress, [0.02, 0.26], [0.48, 1]);
    const inputX = useTransform(smoothProgress, [0.02, 0.3], isDesktop ? [-28, 0] : [0, 0]);

    const engineOpacity = useTransform(smoothProgress, [0, 0.22], [0.85, 1]);

    // Sequential label & icon illumination synced to EngineCore3D ignition stages
    const stage2Color = useTransform(smoothProgress, [0.24, 0.58], ["#52525b", "#76fd0f"]);
    const stage2SubColor = useTransform(smoothProgress, [0.24, 0.58], ["#52525b", "rgba(118, 253, 15, 0.85)"]);

    const outputOpacity = useTransform(smoothProgress, [0.48, 0.86], [0.45, 1]);
    const outputX = useTransform(smoothProgress, [0.48, 0.86], isDesktop ? [28, 0] : [0, 0]);
    const stage3Color = useTransform(smoothProgress, [0.54, 0.88], ["#52525b", "#76fd0f"]);
    const stage3SubColor = useTransform(smoothProgress, [0.54, 0.88], ["#52525b", "rgba(118, 253, 15, 0.8)"]);
    const stage3IconColor = useTransform(smoothProgress, [0.54, 0.88], ["#71717a", "#76fd0f"]);

    const orientation = isDesktop ? "horizontal" : "vertical";

    return (
        <section id="automation" ref={containerRef} data-hide-navbar="true" className="relative z-10 bg-transparent scroll-mt-16">
            {mounted ? (
                <>
                    <div className="sticky top-0 min-h-dvh w-full flex flex-col justify-center overflow-hidden border-t border-[#1c1f24] py-14 lg:py-0">
                        {/* Editorial Header matching SystemPreview rhythm */}
                        <Container className="w-full mb-7 lg:mb-10">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
                                <span className="font-mono text-[11px] tracking-[0.2em] text-[#a1a1aa] tabular-nums">
                                    01 — 03
                                </span>
                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                                    {dict.automation.stage2Subtitle}
                                </span>
                            </div>

                            <motion.div style={{ clipPath: headerClip, y: headerY }} className="max-w-3xl">
                                <h2 className="font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold tracking-[-0.03em] leading-[1.04] text-[#f4f4f5] mb-2.5 sm:mb-4 text-balance">
                                    {dict.automation.titlePrefix}
                                    <span className="text-brand-green">{dict.automation.titleHighlight}</span>
                                    {dict.automation.titleSuffix}
                                </h2>
                                <p className="text-[#b0b0ba] text-xs sm:text-base lg:text-lg leading-[1.6] max-w-[56ch]">
                                    {dict.automation.description}
                                </p>
                            </motion.div>
                        </Container>

                        {/* Full-Width Hairline Rules, Text Strictly Aligned to Container Margins */}
                        <div className="w-full border-y border-[#1c1f24]">
                            <Container>
                                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_420px_minmax(0,1fr)] divide-y lg:divide-y-0 lg:divide-x divide-[#1c1f24]">
                                    {/* Column 01: Data Masuk */}
                                    <motion.div
                                        style={{ opacity: inputOpacity, x: inputX }}
                                        className="py-5 sm:py-7 lg:py-10 lg:pr-10 flex flex-col justify-between min-w-0"
                                    >
                                        <div>
                                            <div className="flex items-baseline justify-between gap-3 mb-3 sm:mb-4">
                                                <span className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#71717a] tabular-nums">
                                                    01
                                                </span>
                                                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717a]">
                                                    {dict.automation.stage1Title}
                                                </span>
                                            </div>

                                            <ul className="divide-y divide-[#1a1d22]">
                                                {dict.automation.stage1Items.map((item, idx) => {
                                                    const Icon = INPUT_ICONS[idx] ?? MessageSquare;
                                                    return (
                                                        <li
                                                            key={item.name}
                                                            className="py-2.5 sm:py-3.5 flex items-center gap-3 text-xs sm:text-sm text-[#e4e4e7]"
                                                        >
                                                            <Icon className="w-4 h-4 text-[#a1a1aa] shrink-0" />
                                                            <span>{item.name}</span>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    </motion.div>

                                    {/* Column 02: Edge-to-Edge 3D Signal Aperture Bridging Card 01 -> Card 03 */}
                                    <div className="relative h-[240px] sm:h-[270px] lg:h-auto lg:min-h-[300px] p-0 overflow-hidden min-w-0">
                                        <motion.div
                                            style={{ opacity: engineOpacity }}
                                            className="absolute inset-0 w-full h-full"
                                        >
                                            {webglEnabled && !contextLost ? (
                                                <EngineCore3D
                                                    progressRef={progressRef}
                                                    orientation={orientation}
                                                    onContextLost={handleContextLost}
                                                />
                                            ) : (
                                                <EngineCoreFallback orientation={orientation} />
                                            )}
                                        </motion.div>

                                        {/* Header illuminates sequentially from dormant slate to brand-green */}
                                        <div className="pointer-events-none absolute top-3.5 left-0 right-0 sm:top-4 lg:top-10 lg:px-8 flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 z-10">
                                            <motion.span
                                                style={{ color: stage2Color }}
                                                className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] tabular-nums"
                                            >
                                                02
                                            </motion.span>
                                            <motion.span
                                                style={{ color: stage2SubColor }}
                                                className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] leading-tight max-w-[84px] sm:max-w-none"
                                            >
                                                {dict.automation.stage2Title}
                                            </motion.span>
                                        </div>
                                    </div>

                                    {/* Column 03: Hasil Otomatis */}
                                    <motion.div
                                        style={{ opacity: outputOpacity, x: outputX }}
                                        className="py-5 sm:py-7 lg:py-10 lg:pl-10 flex flex-col justify-between min-w-0"
                                    >
                                        <div>
                                            <div className="flex items-baseline justify-between gap-3 mb-3 sm:mb-4">
                                                <motion.span
                                                    style={{ color: stage3Color }}
                                                    className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] tabular-nums"
                                                >
                                                    03
                                                </motion.span>
                                                <motion.span
                                                    style={{ color: stage3SubColor }}
                                                    className="font-mono text-[10px] uppercase tracking-[0.18em]"
                                                >
                                                    {dict.automation.stage3Title}
                                                </motion.span>
                                            </div>

                                            <ul className="divide-y divide-[#1a1d22]">
                                                {dict.automation.stage3Items.map((item, idx) => {
                                                    const Icon = OUTPUT_ICONS[idx] ?? LineChart;
                                                    return (
                                                        <li
                                                            key={item.name}
                                                            className="py-2.5 sm:py-3.5 flex items-center gap-3 text-xs sm:text-sm text-[#f4f4f5]"
                                                        >
                                                            <motion.span style={{ color: stage3IconColor }} className="shrink-0">
                                                                <Icon className="w-4 h-4" />
                                                            </motion.span>
                                                            <span>{item.name}</span>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    </motion.div>
                                </div>
                            </Container>
                        </div>
                    </div>

                    {/* Extended relaxed scroll runway (210vh mobile / 240vh desktop) */}
                    <div className="h-[210vh] lg:h-[240vh] pointer-events-none" />
                </>
            ) : (
                <div className="h-[310vh] lg:h-[340vh]" />
            )}
        </section>
    );
}
