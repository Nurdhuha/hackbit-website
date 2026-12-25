"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Bot, ChevronRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { canRunHardwareWebGL } from "@/lib/webgl";
import HeroVisualFallback from "@/components/three/HeroVisualFallback";
import type { HeroFlowMode } from "@/components/three/HeroAutomationScene";

const HeroAutomationScene = dynamic(
    () => import("@/components/three/HeroAutomationScene"),
    {
        ssr: false,
        loading: () => <HeroVisualFallback />,
    }
);

const emptySubscribe = () => () => {};

/**
 * Simplified matte obsidian studio bezel focused on Hackbit's core value:
 * compressing a client's 5-step manual workflow down to 1 automated flow.
 */
export default function HeroMockup() {
    const { dict } = useLocale();
    const [mode, setMode] = useState<HeroFlowMode>("automated");
    const modeRef = useRef<HeroFlowMode>("automated");
    const [contextLost, setContextLost] = useState(false);

    const webglEnabled = useSyncExternalStore(
        emptySubscribe,
        () => canRunHardwareWebGL(),
        () => false
    );

    const handleModeChange = (nextMode: HeroFlowMode) => {
        modeRef.current = nextMode;
        setMode(nextMode);
    };

    const handleContextLost = useCallback(() => {
        setContextLost(true);
    }, []);

    const isManual = mode === "manual";
    const { compression } = dict.mockup;

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl mx-auto lg:max-w-none z-10 relative min-w-0"
        >
            <div className="relative rounded-2xl bg-[#0f1012] border border-[#202226] overflow-hidden shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]">
                {/* Subtle Hairline Border Beam */}
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-2xl border-beam z-20 transition-opacity duration-300 ${
                        isManual ? "opacity-15" : "opacity-55"
                    }`}
                />

                {/* Minimal Header Bar + Interactive 2-Way Toggle */}
                <div className="relative z-10 min-h-[48px] px-3.5 sm:px-4 py-2 flex items-center justify-between gap-3 border-b border-[#202226] bg-[#0b0c0f]">
                    <div className="flex items-center gap-2 min-w-0">
                        <span className="w-6 h-6 rounded-md bg-[#15171a] border border-[#262930] flex items-center justify-center shrink-0">
                            <Bot className={`w-3.5 h-3.5 transition-colors duration-200 ${isManual ? "text-amber-400" : "text-brand-green"}`} />
                        </span>
                        <span className="text-xs font-medium text-[#f4f4f5] truncate">
                            {dict.mockup.headerTitle}
                        </span>
                        <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded bg-[#15171a] border border-[#262930] text-[10px] font-mono uppercase tracking-wider text-[#a1a1aa] shrink-0">
                            {dict.mockup.sampleBadge}
                        </span>
                    </div>

                    {/* Segmented Mode Toggle */}
                    <div
                        role="group"
                        aria-label={dict.mockup.headerTitle}
                        className="inline-flex items-center rounded-full p-0.5 bg-[#15171a] border border-[#262930] shrink-0"
                    >
                        {(
                            [
                                { id: "manual" as const, label: dict.mockup.modeManual },
                                { id: "automated" as const, label: dict.mockup.modeAutomated },
                            ]
                        ).map((item) => {
                            const active = mode === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleModeChange(item.id)}
                                    aria-pressed={active}
                                    className={`relative px-2.5 sm:px-3 py-1 text-[11px] font-medium rounded-full cursor-pointer transition-colors duration-150 ${
                                        active
                                            ? item.id === "automated"
                                                ? "text-black"
                                                : "text-[#f4f4f5]"
                                            : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="hero-mode-pill"
                                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                            className={`absolute inset-0 rounded-full ${
                                                item.id === "automated"
                                                    ? "bg-brand-green"
                                                    : "bg-amber-500/25 border border-amber-400/40"
                                            }`}
                                        />
                                    )}
                                    <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Unobstructed 3D Pipeline Stage */}
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#0a0b0e]">
                    {webglEnabled && !contextLost ? (
                        <HeroAutomationScene modeRef={modeRef} onContextLost={handleContextLost} />
                    ) : (
                        <HeroVisualFallback mode={mode} />
                    )}

                    {/* Bottom Edge Labels */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-[#0b0c0f]/95 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-3.5 sm:inset-x-5 bottom-2.5 flex items-center justify-between gap-2 text-[10px] font-mono text-[#a1a1aa]">
                        <span className="truncate">{dict.mockup.inputEdgeLabel}</span>
                        <span className="truncate">{dict.mockup.outputEdgeLabel}</span>
                    </div>
                </div>

                {/* Bold Process-Compression Comparison (5 -> 1) */}
                <div className="relative z-10 px-4 sm:px-5 py-4 border-t border-[#202226] bg-[#0b0c0f] space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#a1a1aa]">
                            {compression.eyebrow}
                        </span>
                        <div className="flex items-baseline gap-1.5 tabular-nums">
                            <span
                                className={`text-lg sm:text-xl font-bold transition-colors duration-200 ${
                                    isManual ? "text-amber-400" : "text-[#71717a] line-through decoration-[#52525b]"
                                }`}
                            >
                                {compression.fromCount}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#52525b] self-center" />
                            <span
                                className={`text-2xl sm:text-[1.75rem] font-extrabold leading-none transition-colors duration-200 ${
                                    isManual ? "text-[#71717a]" : "text-brand-green"
                                }`}
                            >
                                {compression.toCount}
                            </span>
                            <span className="text-xs font-mono text-[#a1a1aa]">
                                {compression.unit}
                            </span>
                        </div>
                    </div>

                    {/* Manual 5-step row */}
                    <button
                        type="button"
                        onClick={() => handleModeChange("manual")}
                        className={`w-full flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-left rounded-lg px-2.5 py-2 -mx-2.5 transition-colors duration-150 cursor-pointer ${
                            isManual ? "bg-amber-500/[0.06]" : "opacity-60 hover:opacity-90"
                        }`}
                    >
                        <span className={`w-16 shrink-0 text-[11px] font-medium ${isManual ? "text-amber-400" : "text-[#71717a]"}`}>
                            {compression.manualLabel}
                        </span>
                        <div className="flex flex-wrap items-center gap-1 min-w-0">
                            {compression.manualSteps.map((step, i) => (
                                <span key={step} className="inline-flex items-center gap-1">
                                    <span
                                        className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors duration-150 ${
                                            isManual
                                                ? "bg-[#15171a] border-amber-500/35 text-[#f4f4f5]"
                                                : "bg-[#121418] border-[#202226] text-[#a1a1aa]"
                                        }`}
                                    >
                                        {step}
                                    </span>
                                    {i < compression.manualSteps.length - 1 && (
                                        <ChevronRight className="w-3 h-3 text-[#52525b] shrink-0" />
                                    )}
                                </span>
                            ))}
                        </div>
                    </button>

                    {/* Automated 1-flow row */}
                    <button
                        type="button"
                        onClick={() => handleModeChange("automated")}
                        className={`w-full flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-left rounded-lg px-2.5 py-2 -mx-2.5 transition-colors duration-150 cursor-pointer ${
                            !isManual ? "bg-brand-green/[0.06]" : "opacity-60 hover:opacity-90"
                        }`}
                    >
                        <span className={`w-16 shrink-0 text-[11px] font-medium ${!isManual ? "text-brand-green" : "text-[#71717a]"}`}>
                            {compression.automatedLabel}
                        </span>
                        <div className="flex-1 min-w-0 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-3 w-full">
                            <div className="w-full sm:flex-1 h-2 rounded-full bg-[#15171a] overflow-hidden border border-[#202226]">
                                <motion.div
                                    className="h-full rounded-full bg-brand-green origin-left"
                                    initial={false}
                                    animate={{ scaleX: isManual ? 0.25 : 1, opacity: isManual ? 0.45 : 1 }}
                                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </div>
                            <span className={`text-[11px] font-medium sm:whitespace-nowrap ${!isManual ? "text-[#f4f4f5]" : "text-[#71717a]"}`}>
                                {compression.automatedSummary}
                            </span>
                        </div>
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
