"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion, MotionValue, useMotionValue, useTransform } from "framer-motion";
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
 * Full-viewport fixed WebGL ribbon overlay so zooming on scroll expands freely
 * across the entire screen with zero rectangular canvas boundaries.
 * Fades cleanly into obsidian before Problem Agitation takes over.
 */
export default function HeroMockup({ scrollRef, scrollProgress }: HeroMockupProps) {
    const [contextLost, setContextLost] = useState(false);
    const defaultProgress = useMotionValue(0);

    const webglEnabled = useSyncExternalStore(
        emptySubscribe,
        () => canRunHardwareWebGL(),
        () => false
    );

    const handleContextLost = useCallback(() => {
        setContextLost(true);
    }, []);

    const overlayOpacity = useTransform(
        scrollProgress ?? defaultProgress,
        [0, 0.58, 0.96],
        [1, 0.92, 0]
    );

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

            {/* Unbounded full-viewport 3D canvas layer (pointer-events: none) */}
            <motion.div
                style={{ opacity: overlayOpacity }}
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
