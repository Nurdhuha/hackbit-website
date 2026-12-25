"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, animate, MotionValue } from "framer-motion";
import { Bot, Clock, CheckCircle2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

// Animated circular progress meter with ref-based numeric count-up (zero per-frame re-renders)
function EfficiencyMeter({ label, decimalSeparator }: { label: string; decimalSeparator: string }) {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const wholeRef = useRef<HTMLSpanElement>(null);
    const decimalRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const controls = animate(0, 99.9, {
            duration: 1.8,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => {
                const [whole, decimal] = latest.toFixed(1).split(".");
                if (wholeRef.current) wholeRef.current.textContent = whole;
                if (decimalRef.current) decimalRef.current.textContent = `${decimalSeparator}${decimal}`;
            },
        });
        return () => controls.stop();
    }, [decimalSeparator]);

    return (
        <div className="flex flex-col items-center gap-1">
            <div className="relative w-24 h-24">
                <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                    {/* Track */}
                    <circle cx="40" cy="40" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                    {/* Animated arc */}
                    <motion.circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="url(#meterGradient)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 1.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <defs>
                        <linearGradient id="meterGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#76fd0f" />
                            <stop offset="100%" stopColor="#3ddb1a" />
                        </linearGradient>
                    </defs>
                </svg>
                {/* Counter in center */}
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-2xl font-bold text-white font-mono leading-none tabular-nums">
                        <span ref={wholeRef}>99</span>
                        <span ref={decimalRef} className="text-sm">{decimalSeparator}9</span>
                    </span>
                    <span className="text-[8px] text-brand-green font-bold">%</span>
                </div>
            </div>
            <motion.span
                className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
            >
                {label}
            </motion.span>
        </div>
    );
}

// Animated automation metric bars
function AutomationBars({
    metrics,
}: {
    metrics: { label: string; value: number; time: string; color: string }[];
}) {
    return (
        <div className="flex flex-col gap-2.5 flex-1">
            {metrics.map((metric, i) => (
                <div key={metric.label} className="flex items-center gap-2">
                    <span className="text-[10px] text-neutral-500 font-mono w-10 shrink-0">{metric.label}</span>
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full rounded-full"
                            style={{ background: metric.color }}
                            initial={{ width: "0%" }}
                            animate={{ width: `${Math.min(metric.value * 100, 100)}%` }}
                            transition={{ duration: 1.0, delay: 0.65 + i * 0.16, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </div>
                    <motion.span
                        className="text-[10px] text-white font-mono w-10 text-right shrink-0 tabular-nums"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.85 + i * 0.16 }}
                    >
                        {metric.time}
                    </motion.span>
                </div>
            ))}
        </div>
    );
}

// Code typing animation with active line execution cycle
const codeLines = [
    { code: "const task = ", highlight: "onNewLead", rest: "(wa);" },
    { code: "task.", highlight: "process", rest: "(withAI);" },
    { code: "await task.", highlight: "sync", rest: "(sheets);" },
];

function WorkflowSnippet() {
    const [activeLine, setActiveLine] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setActiveLine((prev) => (prev + 1) % codeLines.length);
        }, 1800);
        return () => window.clearInterval(interval);
    }, []);

    return (
        <div className="bg-black/60 rounded-lg p-3 border border-white/5 font-mono text-[10px] leading-relaxed">
            <div className="flex items-center gap-1.5 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-500/80" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                <div className="w-2 h-2 rounded-full bg-green-500/80" />
                <span className="text-neutral-500 ml-1">workflow.ts</span>
            </div>
            {codeLines.map((line, i) => {
                const isRunning = activeLine === i;
                return (
                    <motion.div
                        key={i}
                        className={`flex items-center rounded px-1.5 py-0.5 -mx-1.5 transition-colors duration-300 ${
                            isRunning ? "bg-brand-green/10" : "bg-transparent"
                        }`}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 + i * 0.25, duration: 0.4 }}
                    >
                        <span className={`mr-2 select-none tabular-nums ${isRunning ? "text-brand-green" : "text-neutral-600"}`}>
                            {i + 1}
                        </span>
                        <span className="text-neutral-400">{line.code}</span>
                        <span className="text-brand-green">{line.highlight}</span>
                        <span className="text-neutral-400">{line.rest}</span>
                    </motion.div>
                );
            })}
            {/* Blinking cursor */}
            <motion.div
                className="inline-block w-1.5 h-3 bg-brand-green/80 ml-4 mt-1"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "loop" }}
            />
        </div>
    );
}

// Floating badge with subtle counter-parallax depth
function FloatingBadge({
    icon,
    label,
    value,
    className,
    delay,
    floatDuration,
    floatDistance,
    parallaxX,
    parallaxY,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    className: string;
    delay: number;
    floatDuration: number;
    floatDistance: number;
    parallaxX: MotionValue<number>;
    parallaxY: MotionValue<number>;
}) {
    return (
        <motion.div
            className={`absolute bg-neutral-900/90 backdrop-blur-md border border-neutral-700/60 hover:border-brand-green/50 px-3 py-2 rounded-xl shadow-xl z-30 transition-colors duration-200 ${className}`}
            style={{ x: parallaxX, y: parallaxY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
                opacity: 1,
                scale: 1,
            }}
            transition={{
                opacity: { delay, duration: 0.45 },
                scale: { delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            }}
        >
            <motion.div
                animate={{ y: [0, -floatDistance, 0] }}
                transition={{ delay: delay + 0.4, duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-2"
            >
                {icon}
                <div>
                    <p className="text-[9px] text-neutral-400 leading-none">{label}</p>
                    <p className="text-sm font-bold text-white leading-tight tabular-nums">{value}</p>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function HeroMockup() {
    const { dict, locale } = useLocale();
    const decimalSeparator = locale === "id" ? "," : ".";
    // Pointer-tracked 3D spring parallax around resting (-8deg, 4deg) tilt
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);

    const smoothPX = useSpring(pointerX, { stiffness: 160, damping: 24, mass: 0.6 });
    const smoothPY = useSpring(pointerY, { stiffness: 160, damping: 24, mass: 0.6 });

    const rotateY = useTransform(smoothPX, [-0.5, 0.5], [-12, 4]);
    const rotateX = useTransform(smoothPY, [-0.5, 0.5], [8, -4]);

    const badgeFarX = useTransform(smoothPX, [-0.5, 0.5], [10, -10]);
    const badgeFarY = useTransform(smoothPY, [-0.5, 0.5], [8, -8]);
    const badgeNearX = useTransform(smoothPX, [-0.5, 0.5], [-12, 12]);
    const badgeNearY = useTransform(smoothPY, [-0.5, 0.5], [-9, 9]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        pointerX.set(nx);
        pointerY.set(ny);
    };

    const handleMouseLeave = () => {
        pointerX.set(0);
        pointerY.set(0);
    };

    return (
        <div
            className="flex-1 w-full max-w-xl lg:max-w-none z-10 relative"
            style={{ perspective: "1200px" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* 3D Pointer-Tracked Mockup */}
            <motion.div
                className="relative group cursor-pointer"
                style={{
                    rotateY,
                    rotateX,
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Main Gentle Ambient Float */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                    {/* Browser Frame */}
                    <div className="relative rounded-xl bg-neutral-900 border border-neutral-800 p-2 shadow-2xl mockup-glow overflow-hidden">
                        {/* Subtle Border Beam */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-xl border-beam"
                        />
                        {/* Browser Chrome */}
                        <div className="h-8 bg-neutral-800 rounded-t-lg flex items-center px-3 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <div className="ml-4 flex-1 h-5 bg-neutral-900 rounded-full flex items-center px-3 text-[10px] text-neutral-400 font-mono">
                                <span className="text-brand-green mr-1.5">●</span> hackbitstudio.com
                            </div>
                        </div>

                        {/* Screen Content — Dashboard */}
                        <div className="aspect-16/10 bg-neutral-950 rounded-b-lg overflow-hidden relative">
                            {/* Grid background */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.03)_1px,transparent_1px)] bg-size-[20px_20px]" />

                            {/* Dashboard Layout */}
                            <div className="relative z-10 p-4 h-full flex flex-col gap-3">
                                {/* Header */}
                                <motion.div
                                    className="flex items-center justify-between"
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3, duration: 0.4 }}
                                >
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-4 h-4 rounded-sm bg-brand-green/20 flex items-center justify-center">
                                            <Bot className="w-2.5 h-2.5 text-brand-green" />
                                        </div>
                                        <span className="text-[10px] text-white font-semibold">{dict.mockup.headerTitle}</span>
                                        <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-mono uppercase tracking-wider text-neutral-400">
                                            {dict.mockup.sampleBadge}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <motion.div
                                            className="w-1.5 h-1.5 rounded-full bg-brand-green"
                                            animate={{ opacity: [1, 0.3, 1] }}
                                            transition={{ duration: 1.8, repeat: Infinity }}
                                        />
                                        <span className="text-[9px] text-neutral-400 font-mono">{dict.mockup.statusLabel}</span>
                                    </div>
                                </motion.div>

                                {/* Metrics Row */}
                                <div className="flex gap-3 items-start flex-1">
                                    <EfficiencyMeter
                                        label={dict.mockup.efficiencyLabel}
                                        decimalSeparator={decimalSeparator}
                                    />
                                    <AutomationBars metrics={dict.mockup.metrics} />
                                </div>

                                {/* Code Snippet */}
                                <WorkflowSnippet />
                            </div>

                            {/* Scan line */}
                            <motion.div
                                animate={{ top: ["0%", "100%"], opacity: [0.6, 0] }}
                                transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-px bg-brand-green/60 shadow-[0_0_12px_rgba(57,255,20,0.5)] z-20"
                            />
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Floating Badges with Differential Parallax */}
            <FloatingBadge
                icon={
                    <div className="w-7 h-7 rounded-full bg-brand-green/20 flex items-center justify-center">
                        <Clock className="w-3.5 h-3.5 text-brand-green" />
                    </div>
                }
                label={dict.mockup.badges.active.label}
                value={dict.mockup.badges.active.value}
                className="-bottom-4 -left-4 sm:-bottom-6 sm:-left-6"
                delay={0.7}
                floatDuration={5}
                floatDistance={8}
                parallaxX={badgeNearX}
                parallaxY={badgeNearY}
            />
            <FloatingBadge
                icon={
                    <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center">
                        <Bot className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                }
                label={dict.mockup.badges.automated.label}
                value={dict.mockup.badges.automated.value}
                className="-top-4 -right-2 sm:-top-6 sm:-right-4"
                delay={0.9}
                floatDuration={6}
                floatDistance={7}
                parallaxX={badgeFarX}
                parallaxY={badgeFarY}
            />
            <FloatingBadge
                icon={
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                }
                label={dict.mockup.badges.accuracy.label}
                value={dict.mockup.badges.accuracy.value}
                className="top-1/2 -right-4 sm:-right-8 -translate-y-1/2 hidden sm:flex"
                delay={1.1}
                floatDuration={7}
                floatDistance={10}
                parallaxX={badgeNearX}
                parallaxY={badgeFarY}
            />
        </div>
    );
}
