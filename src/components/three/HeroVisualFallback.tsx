"use client";

import { motion } from "framer-motion";

/**
 * Frameless isometric SVG cube cluster fallback rendered immediately on SSR
 * and for devices without hardware WebGL or with prefers-reduced-motion enabled.
 */
export default function HeroVisualFallback() {
    const inputNodes = [
        { cx: 76, cy: 84 },
        { cx: 64, cy: 168 },
        { cx: 76, cy: 252 },
    ];
    const outputNodes = [
        { cx: 404, cy: 84 },
        { cx: 416, cy: 168 },
        { cx: 404, cy: 252 },
    ];
    const hub = { cx: 240, cy: 168 };

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <svg
                viewBox="0 0 480 336"
                className="relative z-10 w-full h-full"
                fill="none"
                role="img"
                aria-label="Automation cube cluster"
            >
                <defs>
                    <linearGradient id="hb-pipe-in" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#272a30" />
                        <stop offset="100%" stopColor="#76fd0f" stopOpacity={0.85} />
                    </linearGradient>
                    <linearGradient id="hb-pipe-out" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#76fd0f" stopOpacity={0.85} />
                        <stop offset="100%" stopColor="#272a30" />
                    </linearGradient>
                </defs>

                {inputNodes.map((n, i) => {
                    const d = `M ${n.cx} ${n.cy} C ${n.cx + 70} ${n.cy}, ${hub.cx - 70} ${hub.cy}, ${hub.cx} ${hub.cy}`;
                    return (
                        <g key={`in-${i}`}>
                            <path d={d} stroke="#202226" strokeWidth="2.5" />
                            <motion.path
                                d={d}
                                stroke="url(#hb-pipe-in)"
                                strokeWidth="1.5"
                                strokeDasharray="12 16"
                                initial={{ strokeDashoffset: 0 }}
                                animate={{ strokeDashoffset: -56 }}
                                transition={{ duration: 2.2 + i * 0.2, repeat: Infinity, ease: "linear" }}
                            />
                        </g>
                    );
                })}

                {outputNodes.map((n, i) => {
                    const d = `M ${hub.cx} ${hub.cy} C ${hub.cx + 70} ${hub.cy}, ${n.cx - 70} ${n.cy}, ${n.cx} ${n.cy}`;
                    return (
                        <g key={`out-${i}`}>
                            <path d={d} stroke="#202226" strokeWidth="2.5" />
                            <motion.path
                                d={d}
                                stroke="url(#hb-pipe-out)"
                                strokeWidth="1.5"
                                strokeDasharray="12 16"
                                initial={{ strokeDashoffset: 0 }}
                                animate={{ strokeDashoffset: -56 }}
                                transition={{ duration: 2.2 + i * 0.2, repeat: Infinity, ease: "linear", delay: 0.35 }}
                            />
                        </g>
                    );
                })}

                {inputNodes.map((n, i) => (
                    <g key={`node-in-${i}`} transform={`translate(${n.cx - 22}, ${n.cy - 22})`}>
                        <rect width="44" height="44" rx="10" fill="#121418" stroke="#30343d" strokeWidth="1.2" />
                        <circle cx="22" cy="22" r="4" fill="#76fd0f" opacity={0.9} />
                    </g>
                ))}

                <g transform={`translate(${hub.cx - 46}, ${hub.cy - 46})`}>
                    <rect width="92" height="92" rx="18" fill="#0f1012" stroke="#3f444d" strokeWidth="1.5" />
                    <rect x="14" y="14" width="64" height="64" rx="12" fill="#15171a" stroke="#76fd0f" strokeOpacity={0.55} strokeWidth="1.2" />
                    <polygon points="46,26 64,46 46,66 28,46" fill="#0f1012" stroke="#76fd0f" strokeWidth="1.5" />
                    <circle cx="46" cy="46" r="5" fill="#76fd0f" />
                </g>

                {outputNodes.map((n, i) => (
                    <g key={`node-out-${i}`} transform={`translate(${n.cx - 22}, ${n.cy - 22})`}>
                        <rect width="44" height="44" rx="10" fill="#121418" stroke="#30343d" strokeWidth="1.2" />
                        <rect x="16" y="16" width="12" height="12" rx="3" fill="none" stroke="#76fd0f" strokeWidth="1.4" opacity={0.9} />
                    </g>
                ))}
            </svg>
        </div>
    );
}
