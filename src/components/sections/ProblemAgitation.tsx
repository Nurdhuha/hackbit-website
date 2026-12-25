"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, MotionValue, useSpring, useMotionValueEvent } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import { AlertTriangle, TrendingDown, Zap, ArrowRight, Clock3 } from "lucide-react";

const emptySubscribe = () => () => {};

const themeConfig = {
    red: {
        icon: AlertTriangle,
        labelColor: "text-red-400",
        dotBg: "bg-red-400",
        dotGlow: "shadow-[0_0_12px_rgba(248,113,113,0.9)]",
    },
    orange: {
        icon: TrendingDown,
        labelColor: "text-orange-400",
        dotBg: "bg-orange-400",
        dotGlow: "shadow-[0_0_12px_rgba(251,146,60,0.9)]",
    },
    green: {
        icon: Zap,
        labelColor: "text-brand-green",
        dotBg: "bg-brand-green",
        dotGlow: "shadow-[0_0_12px_rgba(118,253,15,0.9)]",
    },
};

const TOTAL = 3;

function getChapterInputRange(index: number): [number, number, number, number] {
    if (index === 0) return [0, 0.02, 0.28, 0.36];
    if (index === 1) return [0.28, 0.37, 0.62, 0.7];
    return [0.62, 0.71, 1, 1];
}

function getChapterOpacityRange(index: number): [number, number, number, number] {
    if (index === 0) return [1, 1, 1, 0];
    if (index === 1) return [0, 1, 1, 0];
    return [0, 1, 1, 1];
}

function getChapterClipRange(index: number): [string, string, string, string] {
    if (index === 0) return ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"];
    if (index === 1) return ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"];
    return ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"];
}

function getChapterYRange(index: number): [number, number, number, number] {
    if (index === 0) return [0, 0, 0, -64];
    if (index === 1) return [64, 0, 0, -64];
    return [64, 0, 0, 0];
}

function ProgressDot({
    index,
    activeChapter,
    theme,
    label,
    jumpToLabel,
    onSelect,
}: {
    index: number;
    activeChapter: number;
    theme: keyof typeof themeConfig;
    label: string;
    jumpToLabel: string;
    onSelect: (index: number) => void;
}) {
    const cfg = themeConfig[theme];
    const isActive = activeChapter === index;

    return (
        <button
            type="button"
            onClick={() => onSelect(index)}
            className="group relative flex items-center gap-3 py-1.5 cursor-pointer focus-visible:outline-none"
            aria-label={`${jumpToLabel} ${label}`}
        >
            <motion.span
                animate={{
                    scale: isActive ? 1.45 : 1,
                    opacity: isActive ? 1 : 0.35,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`relative z-10 w-3 h-3 rounded-full shrink-0 ${cfg.dotBg} ${isActive ? cfg.dotGlow : ""}`}
            />
            <span className="pointer-events-none hidden lg:inline-block absolute left-6 px-2.5 py-1 rounded-md bg-[#0f1012]/95 border border-[#262930] font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-300 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-xl z-30">
                <span className={cfg.labelColor}>{label}</span>
            </span>
        </button>
    );
}

// GPU-composited scaleX mobile progress bar
function MobileProgressBar({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const scaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

    return (
        <div className="sm:hidden absolute top-0 left-0 right-0 z-30 h-1 bg-[#1c1f24] overflow-hidden">
            <motion.div
                className="h-full w-full origin-left bg-linear-to-r from-red-400 via-orange-400 to-brand-green"
                style={{ scaleX }}
            />
        </div>
    );
}

// Dramatic masked clipPath slide item
function StorySlideItem({
    chapter,
    index,
    scrollYProgress,
    isActive,
}: {
    chapter: { id: string; label: string; theme: keyof typeof themeConfig; title: string; sub: string };
    index: number;
    scrollYProgress: MotionValue<number>;
    isActive: boolean;
}) {
    const { dict } = useLocale();
    const cfg = themeConfig[chapter.theme];
    const Icon = cfg.icon;
    const isLast = index === TOTAL - 1;

    const inputRange = getChapterInputRange(index);
    const clipPath = useTransform(scrollYProgress, inputRange, getChapterClipRange(index));
    const y = useTransform(scrollYProgress, inputRange, getChapterYRange(index));
    const opacity = useTransform(scrollYProgress, inputRange, getChapterOpacityRange(index));

    return (
        <motion.div
            style={{ clipPath, y, opacity, pointerEvents: isActive ? "auto" : "none" }}
            className="absolute inset-0 flex flex-col justify-center text-left"
        >
            <div className={`inline-flex items-center gap-2 mb-4 sm:mb-6 font-mono text-[10px] sm:text-xs font-bold tracking-[0.2em] ${cfg.labelColor}`}>
                <Icon className="w-4 h-4" />
                <span>{chapter.label}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[2.75rem] font-semibold tracking-[-0.025em] text-[#f4f4f5] leading-[1.12] mb-3 sm:mb-5 text-balance">
                {chapter.title}
            </h2>
            <p className="text-[#b0b0ba] text-sm sm:text-base lg:text-lg leading-[1.65] max-w-[54ch] mb-6 sm:mb-9">
                {chapter.sub}
            </p>
            {isLast && (
                <div>
                    <Button
                        href="#pricing"
                        variant="primary"
                        className="w-fit bg-brand-green! text-black! border-none! font-bold group"
                    >
                        {dict.problem.ctaButton}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>
            )}
        </motion.div>
    );
}

// Dramatic 3D perspective card deck on desktop
function VisualPanelItem({
    index,
    scrollYProgress,
}: {
    index: number;
    scrollYProgress: MotionValue<number>;
}) {
    const Visual = VISUALS[index];
    const inputRange = getChapterInputRange(index);
    const opacity = useTransform(scrollYProgress, inputRange, getChapterOpacityRange(index));
    const scaleRange: [number, number, number, number] =
        index === 0 ? [1, 1, 1, 0.8] : index === 2 ? [0.82, 1, 1, 1] : [0.82, 1, 1, 0.8];
    const yRange: [number, number, number, number] =
        index === 0 ? [0, 0, 0, -76] : index === 2 ? [88, 0, 0, 0] : [88, 0, 0, -76];
    const rotateXRange: [number, number, number, number] =
        index === 0 ? [0, 0, 0, -22] : index === 2 ? [24, 0, 0, 0] : [24, 0, 0, -22];
    const rotateYRange: [number, number, number, number] =
        index === 0 ? [0, 0, 0, -18] : index === 2 ? [22, 0, 0, 0] : [22, 0, 0, -18];

    const scale = useTransform(scrollYProgress, inputRange, scaleRange);
    const y = useTransform(scrollYProgress, inputRange, yRange);
    const rotateX = useTransform(scrollYProgress, inputRange, rotateXRange);
    const rotateY = useTransform(scrollYProgress, inputRange, rotateYRange);

    return (
        <motion.div
            style={{ opacity, scale, y, rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="absolute inset-0 flex items-center justify-center p-4"
        >
            <Visual scrollYProgress={scrollYProgress} />
        </motion.div>
    );
}

// Dramatic vertical deck on mobile (zero horizontal overflow)
function MobileVisualItem({
    index,
    scrollYProgress,
}: {
    index: number;
    scrollYProgress: MotionValue<number>;
}) {
    const Visual = VISUALS[index];
    const inputRange = getChapterInputRange(index);
    const opacity = useTransform(scrollYProgress, inputRange, getChapterOpacityRange(index));
    const scaleRange: [number, number, number, number] =
        index === 0 ? [1, 1, 1, 0.86] : index === 2 ? [0.86, 1, 1, 1] : [0.86, 1, 1, 0.86];
    const yRange: [number, number, number, number] =
        index === 0 ? [0, 0, 0, -40] : index === 2 ? [44, 0, 0, 0] : [44, 0, 0, -40];

    const scale = useTransform(scrollYProgress, inputRange, scaleRange);
    const y = useTransform(scrollYProgress, inputRange, yRange);

    return (
        <motion.div
            style={{ opacity, scale, y }}
            className="absolute inset-0 flex items-center justify-center"
        >
            <div className="w-full max-w-[342px]">
                <Visual scrollYProgress={scrollYProgress} />
            </div>
        </motion.div>
    );
}

// Slide 1: Manual Process Queue
function ManualProcessVisual() {
    const { dict } = useLocale();
    const { manualQueue } = dict.problem;

    return (
        <div className="bg-[#0f1012] rounded-2xl border border-[#202226] shadow-2xl w-full max-w-full sm:max-w-sm overflow-hidden">
            <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 border-b border-[#202226] bg-[#0b0c0f] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                    <Clock3 className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="text-xs font-medium text-[#f4f4f5] leading-tight">
                        {manualQueue.header}
                    </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 shrink-0">
                    {manualQueue.status}
                </span>
            </div>
            <div className="divide-y divide-[#1a1d22]">
                {manualQueue.items.map((item, idx) => (
                    <div key={idx} className="px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                    idx === 0 ? "bg-red-400" : idx === 1 ? "bg-amber-400" : "bg-neutral-500"
                                }`}
                            />
                            <span className="text-xs text-[#e4e4e7] leading-snug">
                                {item.label}
                            </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#a1a1aa] shrink-0">
                            {item.tag}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Individual scroll-scrubbed orange bar for Slide 2
function ScrubbedBar({
    targetHeight,
    index,
    scrollYProgress,
}: {
    targetHeight: number;
    index: number;
    scrollYProgress: MotionValue<number>;
}) {
    const start = 0.29 + index * 0.025;
    const end = start + 0.12;
    const scaleY = useTransform(scrollYProgress, [start, end], [0.05, targetHeight / 100]);

    return (
        <motion.div
            className="w-5 sm:w-7 h-full bg-orange-500/55 rounded-t-sm origin-bottom"
            style={{ scaleY }}
        />
    );
}

// Slide 2: Revenue / Leads Drop — physically scrubbed with scroll
function RevenueDropVisual({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const { dict } = useLocale();
    const barHeights = [40, 70, 50, 90, 30, 12];

    return (
        <div className="flex flex-col items-center justify-center p-5 sm:p-10 bg-[#0f1012] rounded-2xl border border-orange-500/25 shadow-2xl w-full max-w-full sm:max-w-sm">
            <div className="flex items-end gap-2 sm:gap-2.5 mb-6 sm:mb-8 h-24 sm:h-32">
                {barHeights.map((h, i) => (
                    <ScrubbedBar key={i} targetHeight={h} index={i} scrollYProgress={scrollYProgress} />
                ))}
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
                <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <TrendingDown className="w-10 h-10 sm:w-12 sm:h-12 text-orange-500" />
                </motion.div>
                <div>
                    <p className="text-orange-500 font-black text-xl sm:text-2xl leading-none uppercase tracking-tight">
                        {dict.problem.costStat}
                    </p>
                    <p className="text-orange-400/70 text-[10px] font-mono tracking-wider mt-1 uppercase">
                        {dict.problem.chapters[1]?.visualBadge}
                    </p>
                </div>
            </div>
        </div>
    );
}

function ScrubbedDurationBar({
    targetScale,
    colorClass,
    index,
    scrollYProgress,
}: {
    targetScale: number;
    colorClass: string;
    index: number;
    scrollYProgress: MotionValue<number>;
}) {
    const start = 0.65 + index * 0.06;
    const end = start + 0.14;
    const scaleX = useTransform(scrollYProgress, [start, end], [0, targetScale]);

    return <motion.div className={`h-full w-full rounded-full origin-left ${colorClass}`} style={{ scaleX }} />;
}

// Slide 3: Duration comparison — physically scrubbed with scroll
function ComparisonTable({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const { dict } = useLocale();
    return (
        <div className="bg-[#0f1012] rounded-2xl p-5 sm:p-8 border border-[#202226] shadow-2xl w-full max-w-full sm:max-w-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500 mb-4 sm:mb-6">
                {dict.problem.comparisonTitle}
            </p>
            <div className="space-y-4 sm:space-y-5">
                {dict.problem.comparison.map((item, idx) => {
                    const isAutomated = item.color.includes("green");
                    const targetScale = isAutomated ? 0.14 : 0.92;
                    return (
                        <div key={idx} className="space-y-2">
                            <div className="flex justify-between items-baseline text-[#f4f4f5]">
                                <span className="text-xs sm:text-sm font-medium">{item.label}</span>
                                <span
                                    className={`text-sm sm:text-base font-bold font-mono tabular-nums ${
                                        isAutomated ? "text-brand-green" : "text-red-400"
                                    }`}
                                >
                                    {item.value}
                                </span>
                            </div>
                            <div className="h-2.5 bg-[#15171a] border border-[#202226] rounded-full overflow-hidden">
                                <ScrubbedDurationBar
                                    targetScale={targetScale}
                                    colorClass={item.color}
                                    index={idx}
                                    scrollYProgress={scrollYProgress}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

const VISUALS = [ManualProcessVisual, RevenueDropVisual, ComparisonTable];

function DynamicBackground({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const redOpacity = useTransform(scrollYProgress, [0, 0.28, 0.36], [0.55, 0.45, 0]);
    const orangeOpacity = useTransform(scrollYProgress, [0.28, 0.36, 0.62, 0.69], [0, 0.55, 0.55, 0]);
    const greenOpacity = useTransform(scrollYProgress, [0.62, 0.7, 1], [0, 0.55, 0.4]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
                className="absolute top-1/3 left-1/4 w-[min(480px,90vw)] h-[min(480px,90vw)] rounded-full blur-[120px]"
                style={{ opacity: redOpacity, background: "rgba(248,113,113,0.14)" }}
            />
            <motion.div
                className="absolute top-1/3 right-1/4 w-[min(480px,90vw)] h-[min(480px,90vw)] rounded-full blur-[120px]"
                style={{ opacity: orangeOpacity, background: "rgba(251,146,60,0.14)" }}
            />
            <motion.div
                className="absolute top-1/3 left-1/3 w-[min(480px,90vw)] h-[min(480px,90vw)] rounded-full blur-[120px]"
                style={{ opacity: greenOpacity, background: "rgba(118,253,15,0.12)" }}
            />
        </div>
    );
}

export default function ProblemAgitation() {
    const { dict } = useLocale();
    const chapters = dict.problem.chapters;
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeChapter, setActiveChapter] = useState(0);

    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    const { scrollYProgress: rawScrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const scrollYProgress = useSpring(rawScrollYProgress, {
        stiffness: 110,
        damping: 26,
        restDelta: 0.001,
    });

    const railFillScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const nextChapter = latest < 0.33 ? 0 : latest < 0.66 ? 1 : 2;
        setActiveChapter((prev) => (prev === nextChapter ? prev : nextChapter));
    });

    const scrollToChapter = (idx: number) => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const scrollableSpan = el.offsetHeight - window.innerHeight;
        const ratio = idx === 0 ? 0.05 : idx === 1 ? 0.48 : 0.85;
        window.scrollTo({
            top: sectionTop + scrollableSpan * ratio,
            behavior: "smooth",
        });
    };

    return (
        <section ref={containerRef} className="relative z-10 bg-transparent">
            {mounted ? (
                <>
                    <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden border-y border-[#202226]">
                        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#272a30] to-transparent" />

                        <DynamicBackground scrollYProgress={scrollYProgress} />
                        <MobileProgressBar scrollYProgress={scrollYProgress} />

                        <Container className="h-full w-full flex items-center">
                            <div className="relative w-full h-[76vh] sm:h-[64vh] lg:h-[70vh] flex items-center sm:pl-12 lg:pl-16">
                                {/* Vertical Dot Rail with continuous scrubbed fill */}
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-4 z-20">
                                    <span aria-hidden="true" className="absolute inset-y-2 left-1/2 -translate-x-1/2 w-px bg-[#202226]" />
                                    <motion.span
                                        aria-hidden="true"
                                        style={{ scaleY: railFillScaleY }}
                                        className="absolute inset-y-2 left-1/2 -translate-x-1/2 w-[2px] origin-top bg-linear-to-b from-red-400 via-orange-400 to-brand-green"
                                    />
                                    {chapters.map((ch, i) => (
                                        <ProgressDot
                                            key={ch.id}
                                            index={i}
                                            activeChapter={activeChapter}
                                            theme={ch.theme}
                                            label={ch.label}
                                            jumpToLabel={dict.problem.jumpToLabel}
                                            onSelect={scrollToChapter}
                                        />
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center w-full h-full">
                                    {/* Mobile visual deck */}
                                    <div className="lg:hidden relative h-[31vh] min-h-[210px] w-full flex items-center justify-center">
                                        <div className="relative w-full h-full">
                                            {chapters.map((_, i) => (
                                                <MobileVisualItem
                                                    key={i}
                                                    index={i}
                                                    scrollYProgress={scrollYProgress}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Masked text slides */}
                                    <div className="relative col-span-1 lg:col-span-7 min-w-0 h-[36vh] sm:h-[40vh] lg:h-full flex items-center">
                                        {chapters.map((chapter, index) => (
                                            <StorySlideItem
                                                key={chapter.id}
                                                chapter={chapter}
                                                index={index}
                                                scrollYProgress={scrollYProgress}
                                                isActive={activeChapter === index}
                                            />
                                        ))}
                                    </div>

                                    {/* Desktop 3D perspective card deck */}
                                    <div
                                        className="hidden lg:flex relative lg:col-span-5 min-w-0 h-[60vh] items-center justify-center overflow-hidden"
                                        style={{ perspective: "1100px" }}
                                    >
                                        <div className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
                                            {chapters.map((_, i) => (
                                                <VisualPanelItem
                                                    key={i}
                                                    index={i}
                                                    scrollYProgress={scrollYProgress}
                                                />
                                            ))}
                                        </div>
                                        <div className="pointer-events-none absolute inset-0 bg-radial from-brand-green/[0.04] to-transparent -z-10" />
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </div>

                    {/* Extended runway for dramatic chapter scrubbing */}
                    <div className="h-[190vh] lg:h-[260vh] pointer-events-none" />
                </>
            ) : (
                <div className="h-[290vh] lg:h-[360vh]" />
            )}
        </section>
    );
}
