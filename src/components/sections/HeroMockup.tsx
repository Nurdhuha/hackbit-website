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

interface HeroMockupProps {
    scrollRef?: React.RefObject<number>;
}

/**
 * Unbounded frameless Kinetic Optical Flow Ribbon with generous bleed padding
 * so rotation, drag-to-orbit, and scroll twist never clip against box edges.
 */
export default function HeroMockup({ scrollRef }: HeroMockupProps) {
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
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl mx-auto lg:max-w-none z-0 relative min-w-0"
        >
            {/* Layout spacer keeps vertical rhythm crisp while inner canvas bleeds freely */}
            <div className="relative aspect-[16/11] w-full max-w-[360px] sm:max-w-none mx-auto">
                <div className="absolute -inset-x-[18%] -inset-y-[26%] sm:-inset-x-[20%] sm:-inset-y-[30%] lg:-inset-x-[22%] lg:-inset-y-[34%]">
                    {webglEnabled && !contextLost ? (
                        <HeroAutomationScene scrollRef={scrollRef} onContextLost={handleContextLost} />
                    ) : (
                        <HeroVisualFallback />
                    )}
                </div>
            </div>
        </motion.div>
    );
}
