"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function BottomBlur() {
    const { scrollYProgress } = useScroll();

    // Soft atmospheric bottom fade that clears before reaching FAQ/footer
    const opacity = useTransform(scrollYProgress, [0.75, 0.9], [1, 0]);
    const pointerEvents = useTransform(scrollYProgress, [0.75, 0.9], ["auto", "none"]);

    return (
        <motion.div
            style={{ opacity, pointerEvents }}
            className="fixed bottom-0 left-0 right-0 h-20 z-40 pointer-events-none select-none"
        >
            <div
                className="absolute inset-0 backdrop-blur-xs"
                style={{
                    WebkitMaskImage: "linear-gradient(to top, black, transparent)",
                    maskImage: "linear-gradient(to top, black, transparent)",
                }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
        </motion.div>
    );
}
