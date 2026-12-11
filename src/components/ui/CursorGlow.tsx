"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const emptySubscribe = () => () => {};

/**
 * GPU-composited cursor glow using Framer Motion springs with zero React state
 * re-renders on mousemove.
 */
export default function CursorGlow() {
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    const mouseX = useMotionValue(-300);
    const mouseY = useMotionValue(-300);
    const opacity = useMotionValue(0);

    const smoothX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.4 });
    const smoothY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.4 });
    const smoothOpacity = useSpring(opacity, { stiffness: 200, damping: 25 });

    useEffect(() => {
        if (!mounted) return;
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!finePointer || reducedMotion) return;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            opacity.set(1);
        };

        const handleMouseLeave = () => {
            opacity.set(0);
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        document.addEventListener("mouseleave", handleMouseLeave);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [mounted, mouseX, mouseY, opacity]);

    if (!mounted) return null;

    return (
        <div
            className="pointer-events-none fixed inset-0 z-30 overflow-hidden hidden md:block"
            aria-hidden="true"
        >
            <motion.div
                className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 bg-brand-green/15 blur-[80px] rounded-full mix-blend-screen"
                style={{
                    x: smoothX,
                    y: smoothY,
                    opacity: smoothOpacity,
                    width: "300px",
                    height: "300px",
                    willChange: "transform, opacity",
                }}
            />
        </div>
    );
}
