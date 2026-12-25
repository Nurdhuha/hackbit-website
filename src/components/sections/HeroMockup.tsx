"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Bot } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { canRunHardwareWebGL } from "@/lib/webgl";
import HeroVisualFallback from "@/components/three/HeroVisualFallback";

const HeroAutomationScene = dynamic(
    () => import("@/components/three/HeroAutomationScene"),
    {
        ssr: false,
        loading: () => <HeroVisualFallback />,
    }
);

const emptySubscribe = () => () => {};

/**
 * Matte obsidian studio bezel housing the lazy-loaded procedural Three.js
 * automation node pipeline with a single restrained telemetry footer bar.
 */
export default function HeroMockup() {
    const { dict, locale } = useLocale();
    const [contextLost, setContextLost] = useState(false);

    const webglEnabled = useSyncExternalStore(
        emptySubscribe,
        () => canRunHardwareWebGL(),
        () => false
    );

    const handleContextLost = useCallback(() => {
        setContextLost(true);
    }, []);

    const accuracyText = locale === "id" ? "99,9%" : "99.9%";

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 w-full max-w-xl lg:max-w-none z-10 relative min-w-0"
        >
            <div className="relative rounded-2xl bg-[#0f1012] border border-[#202226] overflow-hidden shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]">
                {/* Hairline Border Beam */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl border-beam opacity-50 z-20"
                />

                {/* Minimal Studio Header Bar */}
                <div className="relative z-10 h-11 px-4 flex items-center justify-between border-b border-[#202226] bg-[#0b0c0f]">
                    <div className="flex items-center gap-2 min-w-0">
                        <span className="w-6 h-6 rounded-md bg-[#15171a] border border-[#262930] flex items-center justify-center shrink-0">
                            <Bot className="w-3.5 h-3.5 text-brand-green" />
                        </span>
                        <span className="text-xs font-medium text-[#f4f4f5] truncate">
                            {dict.mockup.headerTitle}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-[#15171a] border border-[#262930] text-[10px] font-mono uppercase tracking-wider text-[#a1a1aa] shrink-0">
                            {dict.mockup.sampleBadge}
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-60 animate-ping" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green" />
                        </span>
                        <span className="text-[11px] font-mono text-[#a1a1aa]">
                            {dict.mockup.statusLabel}
                        </span>
                    </div>
                </div>

                {/* 3D Automation Pipeline Canvas (or crisp SSR SVG fallback) */}
                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full bg-[#0a0b0e]">
                    {webglEnabled && !contextLost ? (
                        <HeroAutomationScene onContextLost={handleContextLost} />
                    ) : (
                        <HeroVisualFallback />
                    )}

                    {/* Soft inner bottom vignette for crisp telemetry separation */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-[#0b0c0f]/90 to-transparent"
                    />
                </div>

                {/* Single Restrained Telemetry Footer Strip */}
                <div className="relative z-10 grid grid-cols-3 divide-x divide-[#202226] border-t border-[#202226] bg-[#0b0c0f]">
                    <div className="px-3 sm:px-4 py-3 min-w-0">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-[#71717a] truncate">
                            {dict.mockup.efficiencyLabel}
                        </p>
                        <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#f4f4f5] tabular-nums">
                            {accuracyText}
                        </p>
                    </div>
                    <div className="px-3 sm:px-4 py-3 min-w-0">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-[#71717a] truncate">
                            {dict.mockup.badges.automated.label}
                        </p>
                        <p className="mt-0.5 text-sm sm:text-base font-semibold text-brand-green tabular-nums">
                            {dict.mockup.badges.automated.value}
                        </p>
                    </div>
                    <div className="px-3 sm:px-4 py-3 min-w-0">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-[#71717a] truncate">
                            {dict.mockup.badges.active.label}
                        </p>
                        <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#f4f4f5] tabular-nums">
                            {dict.mockup.badges.active.value}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
