"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useScroll, useTransform, useSpring } from "framer-motion";
import Container from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";
import { canRunHardwareWebGL } from "@/lib/webgl";
import { Bot, Database, Zap, FileSpreadsheet, MessageSquare, Mail, LineChart, FileText, Bell } from "lucide-react";

const EngineCore3D = dynamic(
    () => import("@/components/three/EngineCore3D"),
    { ssr: false }
);

const emptySubscribe = () => () => {};
const desktopSubscribe = (cb: () => void) => {
    const mq = window.matchMedia("(min-width: 768px)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

function EngineCoreFallback() {
    return (
        <div className="relative w-20 h-20 sm:w-40 sm:h-40 flex items-center justify-center mx-auto">
            <div className="absolute inset-0 border border-[#272a30] rounded-full" />
            <div className="absolute inset-2 sm:inset-3 border border-brand-green/35 border-dashed rounded-full animate-spin-slow" />
            <div className="relative bg-[#0f1012] border border-brand-green/70 p-3 sm:p-6 rounded-full">
                <Bot className="w-6 h-6 sm:w-12 sm:h-12 text-brand-green" />
            </div>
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
        () => window.matchMedia("(min-width: 768px)").matches,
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

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 26,
        restDelta: 0.001,
    });

    useMotionValueEvent(smoothProgress, "change", (latest) => {
        progressRef.current = latest;
    });

    // Header masked upward wipe
    const headerClip = useTransform(smoothProgress, [0, 0.14], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
    const headerY = useTransform(smoothProgress, [0, 0.14], [40, 0]);

    // Dramatic converging wings (horizontal + rotateY on desktop, vertical lift on mobile)
    const inputX = useTransform(smoothProgress, [0, 0.3], isDesktop ? [-140, 0] : [0, 0]);
    const inputY = useTransform(smoothProgress, [0, 0.3], isDesktop ? [0, 0] : [48, 0]);
    const inputRotateY = useTransform(smoothProgress, [0, 0.3], isDesktop ? [24, 0] : [0, 0]);
    const inputScale = useTransform(smoothProgress, [0, 0.3], [0.86, 1]);
    const inputOpacity = useTransform(smoothProgress, [0, 0.18], [0.35, 1]);

    // Curved SVG beam 1
    const beam1Length = useTransform(smoothProgress, [0.14, 0.42], [0, 1]);
    const line1MobileHeight = useTransform(smoothProgress, [0.14, 0.42], ["0%", "100%"]);

    // Engine dramatic expansion + camera dolly (driven inside EngineCore3D via progressRef)
    const engineOpacity = useTransform(smoothProgress, [0.12, 0.38], [0.45, 1]);
    const engineScale = useTransform(smoothProgress, [0.12, 0.52], [0.76, 1.08]);

    // Curved SVG beam 2
    const beam2Length = useTransform(smoothProgress, [0.45, 0.74], [0, 1]);
    const line2MobileHeight = useTransform(smoothProgress, [0.45, 0.74], ["0%", "100%"]);

    // Output wing converges from opposite side
    const outputX = useTransform(smoothProgress, [0.4, 0.76], isDesktop ? [140, 0] : [0, 0]);
    const outputY = useTransform(smoothProgress, [0.4, 0.76], isDesktop ? [0, 0] : [-44, 0]);
    const outputRotateY = useTransform(smoothProgress, [0.4, 0.76], isDesktop ? [-24, 0] : [0, 0]);
    const outputScale = useTransform(smoothProgress, [0.4, 0.76], [0.86, 1]);
    const outputOpacity = useTransform(smoothProgress, [0.4, 0.62], [0.3, 1]);

    // Ambient spotlight blooms as wings lock
    const finalGlow = useTransform(smoothProgress, [0.64, 0.96], [0.15, 0.95]);

    return (
        <section id="automation" ref={containerRef} className="relative z-10 bg-transparent scroll-mt-16">
            {mounted ? (
                <>
                    <div
                        className="sticky top-0 h-dvh w-full flex flex-col justify-center items-center overflow-hidden border-y border-[#202226] pt-12 pb-16 md:py-0"
                        style={{ perspective: "1200px" }}
                    >
                        <motion.div
                            style={{ opacity: finalGlow }}
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,100vw)] h-[min(600px,100vw)] rounded-full"
                        >
                            <div
                                className="w-full h-full rounded-full"
                                style={{
                                    background:
                                        "radial-gradient(circle, rgba(118,253,15,0.11) 0%, transparent 65%)",
                                }}
                            />
                        </motion.div>

                        <Container className="relative z-10 w-full">
                            <motion.div
                                style={{ clipPath: headerClip, y: headerY }}
                                className="text-center max-w-3xl mx-auto mb-3.5 md:mb-16"
                            >
                                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#f4f4f5] mb-1.5 sm:mb-5 text-balance">
                                    {dict.automation.titlePrefix}
                                    <span className="text-brand-green">{dict.automation.titleHighlight}</span>
                                    {dict.automation.titleSuffix}
                                </h2>
                                <p className="text-[#b0b0ba] text-xs sm:text-lg leading-[1.55] sm:leading-[1.65] max-w-[58ch] mx-auto">
                                    {dict.automation.description}
                                </p>
                            </motion.div>

                            <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-1.5 md:gap-0">
                                {/* Stage 1: Inputs converging inward */}
                                <motion.div
                                    style={{
                                        opacity: inputOpacity,
                                        x: inputX,
                                        y: inputY,
                                        rotateY: inputRotateY,
                                        scale: inputScale,
                                        transformStyle: "preserve-3d",
                                    }}
                                    className="flex-1 w-full md:w-auto min-w-0"
                                >
                                    <div className="bg-[#0f1012] border border-[#202226] hover:border-[#2e3239] p-3 sm:p-6 rounded-2xl relative z-20 transition-colors duration-200 shadow-2xl">
                                        <h3 className="text-[#f4f4f5] font-semibold mb-2 sm:mb-4 flex items-center justify-center md:justify-start gap-2 text-xs sm:text-base">
                                            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400 shrink-0" />
                                            <span>{dict.automation.stage1Title}</span>
                                        </h3>
                                        <div className="flex flex-col gap-1.5 sm:gap-2.5">
                                            <div className="flex items-center gap-2.5 bg-[#15171a] px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg border border-[#202226] hover:border-brand-green/35 transition-colors duration-150">
                                                <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400 shrink-0" />
                                                <span className="text-xs sm:text-sm text-[#e4e4e7]">
                                                    {dict.automation.stage1Items[0]?.name}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2.5 bg-[#15171a] px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg border border-[#202226] hover:border-brand-green/35 transition-colors duration-150">
                                                <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                                                <span className="text-xs sm:text-sm text-[#e4e4e7]">
                                                    {dict.automation.stage1Items[1]?.name}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2.5 bg-[#15171a] px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg border border-[#202226] hover:border-brand-green/35 transition-colors duration-150">
                                                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 shrink-0" />
                                                <span className="text-xs sm:text-sm text-[#e4e4e7]">
                                                    {dict.automation.stage1Items[2]?.name}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Desktop Curved Animated SVG Beams: Stage 1 -> Core */}
                                <div className="hidden md:flex items-center justify-center w-20 lg:w-28 h-40 shrink-0" aria-hidden="true">
                                    <svg viewBox="0 0 112 160" className="w-full h-full overflow-visible" fill="none">
                                        {["M 0 36 C 54 36, 58 80, 112 80", "M 0 80 L 112 80", "M 0 124 C 54 124, 58 80, 112 80"].map(
                                            (d, i) => (
                                                <g key={i}>
                                                    <path d={d} stroke="#202226" strokeWidth="1.75" />
                                                    <motion.path
                                                        d={d}
                                                        stroke="#76fd0f"
                                                        strokeWidth="1.75"
                                                        strokeLinecap="round"
                                                        style={{ pathLength: beam1Length }}
                                                    />
                                                    <motion.path
                                                        d={d}
                                                        stroke="#d9ffba"
                                                        strokeWidth="1.75"
                                                        strokeLinecap="round"
                                                        strokeDasharray="6 42"
                                                        style={{ opacity: beam1Length }}
                                                        animate={{ strokeDashoffset: [0, -48] }}
                                                        transition={{ duration: 1.9 + i * 0.15, repeat: Infinity, ease: "linear" }}
                                                    />
                                                </g>
                                            )
                                        )}
                                    </svg>
                                </div>
                                <div className="md:hidden relative w-px h-5 bg-[#202226]">
                                    <motion.div
                                        className="absolute top-0 left-0 w-full bg-brand-green"
                                        style={{ height: line1MobileHeight }}
                                    />
                                </div>

                                {/* Stage 2: Scroll-Synced 3D Core with Camera Dolly */}
                                <motion.div
                                    style={{ opacity: engineOpacity, scale: engineScale }}
                                    className="shrink-0 relative z-10 py-0.5 sm:py-0"
                                >
                                    <div className="relative w-24 h-24 sm:w-44 sm:h-44 lg:w-48 lg:h-48 mx-auto flex items-center justify-center">
                                        {webglEnabled && !contextLost ? (
                                            <EngineCore3D
                                                progressRef={progressRef}
                                                onContextLost={handleContextLost}
                                            />
                                        ) : (
                                            <EngineCoreFallback />
                                        )}
                                    </div>
                                    <div className="text-center mt-1 sm:mt-3">
                                        <h3 className="text-[#f4f4f5] font-semibold text-xs sm:text-base">
                                            {dict.automation.stage2Title}
                                        </h3>
                                        <p className="text-[10px] sm:text-[11px] font-mono text-brand-green mt-0.5">
                                            {dict.automation.stage2Subtitle}
                                        </p>
                                    </div>
                                </motion.div>

                                {/* Desktop Curved Animated SVG Beams: Core -> Stage 3 */}
                                <div className="hidden md:flex items-center justify-center w-20 lg:w-28 h-40 shrink-0" aria-hidden="true">
                                    <svg viewBox="0 0 112 160" className="w-full h-full overflow-visible" fill="none">
                                        {["M 0 80 C 54 80, 58 36, 112 36", "M 0 80 L 112 80", "M 0 80 C 54 80, 58 124, 112 124"].map(
                                            (d, i) => (
                                                <g key={i}>
                                                    <path d={d} stroke="#202226" strokeWidth="1.75" />
                                                    <motion.path
                                                        d={d}
                                                        stroke="#76fd0f"
                                                        strokeWidth="1.75"
                                                        strokeLinecap="round"
                                                        style={{ pathLength: beam2Length }}
                                                    />
                                                    <motion.path
                                                        d={d}
                                                        stroke="#d9ffba"
                                                        strokeWidth="1.75"
                                                        strokeLinecap="round"
                                                        strokeDasharray="6 42"
                                                        style={{ opacity: beam2Length }}
                                                        animate={{ strokeDashoffset: [0, -48] }}
                                                        transition={{ duration: 1.9 + i * 0.15, repeat: Infinity, ease: "linear", delay: 0.35 }}
                                                    />
                                                </g>
                                            )
                                        )}
                                    </svg>
                                </div>
                                <div className="md:hidden relative w-px h-5 bg-[#202226]">
                                    <motion.div
                                        className="absolute top-0 left-0 w-full bg-brand-green"
                                        style={{ height: line2MobileHeight }}
                                    />
                                </div>

                                {/* Stage 3: Outputs converging inward */}
                                <motion.div
                                    style={{
                                        opacity: outputOpacity,
                                        x: outputX,
                                        y: outputY,
                                        rotateY: outputRotateY,
                                        scale: outputScale,
                                        transformStyle: "preserve-3d",
                                    }}
                                    className="flex-1 w-full md:w-auto min-w-0"
                                >
                                    <div className="bg-[#0f1012] border border-[#202226] hover:border-[#2e3239] p-3 sm:p-6 rounded-2xl relative z-20 transition-colors duration-200 shadow-2xl">
                                        <h3 className="text-[#f4f4f5] font-semibold mb-2 sm:mb-4 flex items-center justify-center md:justify-start gap-2 text-xs sm:text-base">
                                            <Database className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 shrink-0" />
                                            <span>{dict.automation.stage3Title}</span>
                                        </h3>
                                        <div className="flex flex-col gap-1.5 sm:gap-2.5">
                                            <div className="flex items-center gap-2.5 bg-[#15171a] px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg border border-[#202226] hover:border-brand-green/35 transition-colors duration-150">
                                                <LineChart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                                                <span className="text-xs sm:text-sm text-[#e4e4e7]">
                                                    {dict.automation.stage3Items[0]?.name}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2.5 bg-[#15171a] px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg border border-[#202226] hover:border-brand-green/35 transition-colors duration-150">
                                                <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                                                <span className="text-xs sm:text-sm text-[#e4e4e7]">
                                                    {dict.automation.stage3Items[1]?.name}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2.5 bg-[#15171a] px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg border border-[#202226] hover:border-brand-green/35 transition-colors duration-150">
                                                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400 shrink-0" />
                                                <span className="text-xs sm:text-sm text-[#e4e4e7]">
                                                    {dict.automation.stage3Items[2]?.name}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </Container>
                    </div>

                    {/* Extended runway for dramatic pipeline assembly */}
                    <div className="h-[210vh] lg:h-[240vh] pointer-events-none" />
                </>
            ) : (
                <div className="h-[310vh] lg:h-[340vh]" />
            )}
        </section>
    );
}
