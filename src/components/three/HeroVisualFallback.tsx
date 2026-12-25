"use client";

import { motion } from "framer-motion";

/**
 * Minimal optical-flow ribbon SVG fallback rendered on SSR and for devices
 * without hardware WebGL or with prefers-reduced-motion enabled.
 */
export default function HeroVisualFallback() {
    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <svg
                viewBox="0 0 480 336"
                className="relative z-10 w-full h-full"
                fill="none"
                role="img"
                aria-label="Optical flow ribbon"
            >
                <defs>
                    <linearGradient id="ribbon-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#76fd0f" />
                        <stop offset="50%" stopColor="#e4e4e7" />
                        <stop offset="100%" stopColor="#76fd0f" />
                    </linearGradient>
                </defs>

                {/* Base obsidian ribbon band */}
                <path
                    d="M 100 168 C 100 84, 210 84, 240 168 C 270 252, 380 252, 380 168 C 380 84, 270 84, 240 168 C 210 252, 100 252, 100 168 Z"
                    stroke="#1e2128"
                    strokeWidth="26"
                    strokeLinecap="round"
                />
                <path
                    d="M 100 168 C 100 84, 210 84, 240 168 C 270 252, 380 252, 380 168 C 380 84, 270 84, 240 168 C 210 252, 100 252, 100 168 Z"
                    stroke="#2f343e"
                    strokeWidth="2"
                />

                {/* Traveling optical strands */}
                <motion.path
                    d="M 100 168 C 100 84, 210 84, 240 168 C 270 252, 380 252, 380 168 C 380 84, 270 84, 240 168 C 210 252, 100 252, 100 168 Z"
                    stroke="url(#ribbon-glow)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="110 260"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -740 }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                    d="M 100 168 C 100 84, 210 84, 240 168 C 270 252, 380 252, 380 168 C 380 84, 270 84, 240 168 C 210 252, 100 252, 100 168 Z"
                    stroke="#76fd0f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="48 320"
                    initial={{ strokeDashoffset: -180 }}
                    animate={{ strokeDashoffset: -920 }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
                />
            </svg>
        </div>
    );
}
