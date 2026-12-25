"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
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
 * Frameless floating Three.js cube cluster directly over the luxury obsidian canvas.
 * Supports hover lighting, click pulse waves, and drag-to-orbit rotation.
 */
export default function HeroMockup() {
    const [contextLost, setContextLost] = useState(false);

    const webglEnabled = useSyncExternalStore(
        emptySubscribe,
        () => canRunHardwareWebGL(),
        () => false
    );

    const handleContextLost = useCallback(() => {
        setContextLost(true);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl mx-auto lg:max-w-none z-10 relative min-w-0"
        >
            <div className="relative aspect-[16/11] w-full max-w-[360px] sm:max-w-none mx-auto">
                {webglEnabled && !contextLost ? (
                    <HeroAutomationScene onContextLost={handleContextLost} />
                ) : (
                    <HeroVisualFallback />
                )}
            </div>
        </motion.div>
    );
}
