"use client";

import { motion } from "framer-motion";

/**
 * Crisp isometric SVG fallback rendered immediately on SSR and for devices
 * without hardware WebGL or with prefers-reduced-motion enabled.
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
        <div className="relative w-full h-full flex items-center justify-center bg-[#0a0b0e] overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 50% 50%, rgba(118, 253, 15, 0.08), transparent 62%)",
                }}
            />

            <svg
                viewBox="0 0 480 336"
                className="relative z-10 w-full h-full"
                fill="none"
                role="img"
                aria-label="Automation pipeline diagram"
            >
                <defs>
                    <linearGradient id="hb-pipe-in" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#272a30" />
                        <stop offset="100%" stopColor="rgba(118,253,15,0.65)" />
                    </linearGradient>
                    <linearGradient id="hb-pipe-out" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(118,253,15,0.65)" />
                        <stop offset="100%" stopColor="#272a30" />
                    </linearGradient>
                </defs>

                {/* Input curved pipelines */}
                {inputNodes.map((n, i) => {
                    const d = `M ${n.cx} ${n.cy} C ${n.cx + 70} ${n.cy}, ${hub.cx - 70} ${hub.cy}, ${hub.cx} ${hub.cy}`;
                    return (
                        <g key={`in-${i}`}>
                            <path d={d} stroke="#202226" strokeWidth="2.5" />
                            <motion.path
                                d={d}
                                stroke="url(#hb-pipe-in)"
                                strokeWidth="1.5"
                                strokeDasharray="10 18"
                                initial={{ strokeDashoffset: 0 }}
                                animate={{ strokeDashoffset: -56 }}
                                transition={{
                                    duration: 2.4 + i * 0.2,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                            />
                        </g>
                    );
                })}

                {/* Output curved pipelines */}
                {outputNodes.map((n, i) => {
                    const d = `M ${hub.cx} ${hub.cy} C ${hub.cx + 70} ${hub.cy}, ${n.cx - 70} ${n.cy}, ${n.cx} ${n.cy}`;
                    return (
                        <g key={`out-${i}`}>
                            <path d={d} stroke="#202226" strokeWidth="2.5" />
                            <motion.path
                                d={d}
                                stroke="url(#hb-pipe-out)"
                                strokeWidth="1.5"
                                strokeDasharray="10 18"
                                initial={{ strokeDashoffset: 0 }}
                                animate={{ strokeDashoffset: -56 }}
                                transition={{
                                    duration: 2.4 + i * 0.2,
                                    repeat: Infinity,
                                    ease: "linear",
                                    delay: 0.35,
                                }}
                            />
                        </g>
                    );
                })}

                {/* Input node blocks */}
                {inputNodes.map((n, i) => (
                    <g key={`node-in-${i}`} transform={`translate(${n.cx - 20}, ${n.cy - 20})`}>
                        <rect width="40" height="40" rx="10" fill="#121418" stroke="#272a30" strokeWidth="1.2" />
                        <circle cx="20" cy="20" r="4" fill="#76fd0f" opacity="0.85" />
                    </g>
                ))}

                {/* Central Hub */}
                <g transform={`translate(${hub.cx - 42}, ${hub.cy - 42})`}>
                    <rect width="84" height="84" rx="18" fill="#0f1012" stroke="#2d3138" strokeWidth="1.5" />
                    <rect x="12" y="12" width="60" height="60" rx="12" fill="#15171a" stroke="rgba(118,253,15,0.45)" strokeWidth="1.2" />
                    <polygon points="42,24 58,42 42,60 26,42" fill="#0f1012" stroke="#76fd0f" strokeWidth="1.5" />
                    <circle cx="42" cy="42" r="4.5" fill="#76fd0f" />
                </g>

                {/* Output node blocks */}
                {outputNodes.map((n, i) => (
                    <g key={`node-out-${i}`} transform={`translate(${n.cx - 20}, ${n.cy - 20})`}>
                        <rect width="40" height="40" rx="10" fill="#121418" stroke="#272a30" strokeWidth="1.2" />
                        <rect x="14" y="14" width="12" height="12" rx="3" fill="none" stroke="#76fd0f" strokeWidth="1.4" opacity="0.85" />
                    </g>
                ))}
            </svg>
        </div>
    );
}
