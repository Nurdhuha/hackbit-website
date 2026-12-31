"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion, MotionValue, useMotionTemplate, useMotionValue, useTransform } from "framer-motion";
import { canRunHardwareWebGL } from "@/lib/webgl";
import HeroVisualFallback from "@/components/three/HeroVisualFallback";

const HeroAutomationScene = dynamic(
    () => import("@/components/three/HeroAutomationScene"),
    {
        ssr: false,
        loading: () => null,
    }
);

const emptySubscribe = () => () => {};

interface HeroMockupProps {
    scrollRef?: React.RefObject<number>;
    scrollProgress?: MotionValue<number>;
}

/**
 * Full-viewport fixed WebGL aperture overlay so zooming on scroll expands freely
 * across the viewport. Dissolves upward from the bottom edge via a scroll-driven
 * gradient mask so strands never cut harshly against the viewport bottom or
 * Problem Agitation entering below.
 */
export default function HeroMockup({ scrollRef, scrollProgress }: HeroMockupProps) {
    const [contextLost, setContextLost] = useState(false);
    const defaultProgress = useMotionValue(0);
    const progress = scrollProgress ?? defaultProgress;

    const webglEnabled = useSyncExternalStore(
        emptySubscribe,
        () => canRunHardwareWebGL(),
        () => false
    );

    const handleContextLost = useCallback(() => {
        setContextLost(true);
    }, []);

    // Holds full illustration through mid-scroll, then sweeps a feathered fade upward from the bottom
    const maskStopOpaque = useTransform(progress, [0, 0.42, 0.98], [88, 72, -16]);
    const maskStopClear = useTransform(progress, [0, 0.42, 0.98], [100, 96, 6]);
    const bottomFadeMask = useMotionTemplate`linear-gradient(to bottom, rgba(0,0,0,1) ${maskStopOpaque}%, rgba(0,0,0,0) ${maskStopClear}%)`;

    const overlayOpacity = useTransform(progress, [0, 0.85, 1], [1, 1, 0]);

    if (!webglEnabled || contextLost) {
        return (
            <div className="relative aspect-[16/11] w-full max-w-[330px] sm:max-w-none mx-auto">
                <HeroVisualFallback />
            </div>
        );
    }

    return (
        <>
            {/* Invisible grid spacer preserves Hero vertical height on mobile/tablet */}
            <div
                className="relative aspect-[16/11] w-full max-w-[330px] sm:max-w-none mx-auto pointer-events-none"
                aria-hidden="true"
            />

            {/* Unbounded full-viewport 3D canvas layer with smooth bottom-up fade mask */}
            <motion.div
                style={{
                    opacity: overlayOpacity,
                    maskImage: bottomFadeMask,
                    WebkitMaskImage: bottomFadeMask,
                }}
                className="fixed inset-0 z-10 pointer-events-none"
                aria-hidden="true"
            >
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full"
                >
                    <HeroAutomationScene scrollRef={scrollRef} onContextLost={handleContextLost} />
                </motion.div>
            </motion.div>
        </>
    );
}
