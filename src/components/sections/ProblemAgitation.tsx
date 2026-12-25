"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, MotionValue, useSpring, useMotionValueEvent } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import { AlertTriangle, TrendingDown, Zap, ArrowRight, Clock } from "lucide-react";

const emptySubscribe = () => () => {};

// ─── Theme ───────────────────────────────────────────────────────────────────
const themeConfig = {
    red: {
        icon: AlertTriangle,
        labelColor: "text-red-400",
        dotBg: "bg-red-400",
        dotGlow: "shadow-[0_0_12px_rgba(248,113,113,0.9)]",
        glowColor: "rgba(248,113,113,0.12)",
    },
    orange: {
        icon: TrendingDown,
        labelColor: "text-orange-400",
        dotBg: "bg-orange-400",
        dotGlow: "shadow-[0_0_12px_rgba(251,146,60,0.9)]",
        glowColor: "rgba(251,146,60,0.12)",
    },
    green: {
        icon: Zap,
        labelColor: "text-brand-green",
        dotBg: "bg-brand-green",
        dotGlow: "shadow-[0_0_12px_rgba(57,255,20,0.9)]",
        glowColor: "rgba(57,255,20,0.12)",
    },
};

const TOTAL = 3;

function getChapterInputRange(index: number): [number, number, number, number] {
    if (index === 0) return [0, 0.02, 0.30, 0.35];
    if (index === 1) return [0.30, 0.36, 0.63, 0.68];
    return [0.64, 0.70, 1, 1];
}

function getChapterOpacityRange(index: number): [number, number, number, number] {
    if (index === 0) return [1, 1, 1, 0];
    if (index === 1) return [0, 1, 1, 0];
    return [0, 1, 1, 1];
}

function getChapterYRange(index: number): [number, number, number, number] {
    if (index === 0) return [0, 0, 0, -24];
    if (index === 1) return [24, 0, 0, -24];
    return [24, 0, 0, 0];
}

// ─── Progress Dot (Interactive w/ Hover Label) ───────────────────────────────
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
                className={`w-3 h-3 rounded-full shrink-0 ${cfg.dotBg} ${isActive ? cfg.dotGlow : ""}`}
            />
            <span
                className="pointer-events-none hidden lg:inline-block absolute left-6 px-2.5 py-1 rounded-md bg-neutral-900/95 border border-neutral-800 font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-300 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-xl z-30"
            >
                <span className={cfg.labelColor}>{label}</span>
            </span>
        </button>
    );
}

// ─── Mobile Progress Bar ─────────────────────────────────────────────────────
function MobileProgressBar({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const width = useTransform(scrollYProgress, [0, 1], ["12%", "100%"]);

    return (
        <div className="sm:hidden absolute top-0 left-0 right-0 z-30 h-1 bg-neutral-800">
            <motion.div
                className="h-full bg-linear-to-r from-red-400 via-orange-400 to-brand-green"
                style={{ width }}
            />
        </div>
    );
}

// ─── Story Slide Item ────────────────────────────────────────────────────────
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
    const opacity = useTransform(scrollYProgress, inputRange, getChapterOpacityRange(index));
    const y = useTransform(scrollYProgress, inputRange, getChapterYRange(index));

    return (
        <motion.div
            style={{ opacity, y, pointerEvents: isActive ? "auto" : "none" }}
            className="absolute inset-0 flex flex-col justify-center text-left"
        >
            <div className={`inline-flex items-center gap-2 mb-4 sm:mb-6 font-mono text-[10px] sm:text-xs font-bold tracking-[0.2em] ${cfg.labelColor}`}>
                <Icon className="w-4 h-4" />
                <span>{chapter.label}</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-3 sm:mb-6">
                {chapter.title}
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl mb-6 sm:mb-10">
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

// ─── Visual Panel Item ───────────────────────────────────────────────────────
function VisualPanelItem({
    index,
    scrollYProgress,
    isActive,
}: {
    index: number;
    scrollYProgress: MotionValue<number>;
    isActive: boolean;
}) {
    const Visual = VISUALS[index];
    const inputRange = getChapterInputRange(index);
    const opacity = useTransform(scrollYProgress, inputRange, getChapterOpacityRange(index));
    const scaleRange: [number, number, number, number] =
        index === 0 ? [1, 1, 1, 0.94] : index === 2 ? [0.94, 1, 1, 1] : [0.94, 1, 1, 0.94];
    const scale = useTransform(scrollYProgress, inputRange, scaleRange);

    return (
        <motion.div
            style={{ opacity, scale }}
            className="absolute inset-0 flex items-center justify-center p-4"
        >
            <Visual isActive={isActive} />
        </motion.div>
    );
}

// ─── Mobile Visual ───────────────────────────────────────────────────────────
function MobileVisualItem({
    index,
    scrollYProgress,
    isActive,
}: {
    index: number;
    scrollYProgress: MotionValue<number>;
    isActive: boolean;
}) {
    const Visual = VISUALS[index];
    const inputRange = getChapterInputRange(index);
    const opacity = useTransform(scrollYProgress, inputRange, getChapterOpacityRange(index));

    return (
        <motion.div
            style={{ opacity }}
            className="absolute inset-0 flex items-center justify-center"
        >
            <div className="w-full max-w-[240px]">
                <Visual isActive={isActive} />
            </div>
        </motion.div>
    );
}

// ─── Visual Components (Chapter-Synced Micro-Animations) ─────────────────────

// Manual Process Overhead
function ManualProcessVisual() {
    const { dict } = useLocale();
    return (
        <div className="flex flex-col items-center justify-center p-4 sm:p-12 bg-red-950/20 rounded-2xl sm:rounded-3xl border border-red-500/20 backdrop-blur-md shadow-2xl w-full max-w-[240px] sm:max-w-sm">
            <Clock className="w-8 h-8 sm:w-16 sm:h-16 text-red-500 mb-3 sm:mb-8 opacity-40 animate-spin-slow" />
            <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-red-500/20 blur-3xl animate-pulse rounded-full" />
                <div className="relative w-20 h-20 sm:w-32 sm:h-32 rounded-full border-4 border-red-500/30 flex items-center justify-center px-2">
                    <motion.span
                        className="text-sm sm:text-xl font-black text-red-500 glitch-text text-center leading-tight whitespace-pre-line"
                        animate={{ opacity: [1, 0.55, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        {dict.problem.manualStamp}
                    </motion.span>
                </div>
            </div>
            <p className="mt-3 sm:mt-8 text-red-400 font-mono text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-center whitespace-pre-line">
                {dict.problem.chapters[0]?.visualBadge}
            </p>
        </div>
    );
}

// Revenue Drop — Bars trigger when chapter becomes active
function RevenueDropVisual({ isActive }: { isActive: boolean }) {
    const { dict } = useLocale();
    const barHeights = [40, 70, 50, 90, 30, 10];

    return (
        <div className="flex flex-col items-center justify-center p-6 sm:p-12 bg-orange-950/20 rounded-2xl sm:rounded-3xl border border-orange-500/20 backdrop-blur-md shadow-2xl w-full max-w-[240px] sm:max-w-sm">
            <div className="flex items-end gap-2 sm:gap-2.5 mb-6 sm:mb-8 h-24 sm:h-32">
                {barHeights.map((h, i) => (
                    <motion.div
                        key={i}
                        className="w-5 sm:w-7 bg-orange-500/45 rounded-t-sm"
                        initial={{ height: 0 }}
                        animate={{ height: isActive ? `${h}%` : "0%" }}
                        transition={{
                            duration: 0.7,
                            delay: isActive ? 0.1 + i * 0.08 : 0,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    />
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
                    <motion.p
                        className="text-orange-500 font-black text-xl sm:text-2xl leading-none uppercase tracking-tight"
                        animate={{ opacity: [1, 0.55, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        {dict.problem.costStat}
                    </motion.p>
                    <p className="text-orange-400/70 text-[10px] font-mono tracking-wider mt-1 uppercase">
                        {dict.problem.chapters[1]?.visualBadge}
                    </p>
                </div>
            </div>
        </div>
    );
}

// Comparison Table — Progress bars animate when chapter becomes active
function ComparisonTable({ isActive }: { isActive: boolean }) {
    const { dict } = useLocale();
    return (
        <div className="bg-neutral-900/60 backdrop-blur-lg rounded-2xl sm:rounded-2xl p-4 sm:p-8 border border-neutral-800 shadow-2xl w-full max-w-[240px] sm:max-w-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500 mb-4 sm:mb-6">
                {dict.problem.comparisonTitle}
            </p>
            <div className="space-y-4 sm:space-y-5">
                {dict.problem.comparison.map((item, idx) => {
                    const isGood = item.color.includes("green");
                    const targetWidth = isGood ? 95 : 30;
                    return (
                        <div key={idx} className="space-y-2">
                            <div className="flex justify-between items-baseline text-white">
                                <span className="text-xs sm:text-sm font-semibold">{item.label}</span>
                                <span
                                    className={`text-lg sm:text-xl font-black font-mono tabular-nums ${
                                        isGood ? "text-brand-green" : "text-red-400"
                                    }`}
                                >
                                    {item.value}
                                </span>
                            </div>
                            <div className="h-2.5 sm:h-3 bg-neutral-800 rounded-full overflow-hidden">
                                <motion.div
                                    className={`h-full rounded-full ${item.color}`}
                                    initial={{ width: "0%" }}
                                    animate={{ width: isActive ? `${targetWidth}%` : "0%" }}
                                    transition={{
                                        duration: 0.9,
                                        delay: isActive ? 0.15 + idx * 0.2 : 0,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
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

// ─── Dynamic Background Glow ─────────────────────────────────────────────────
function DynamicBackground({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const redOpacity = useTransform(scrollYProgress, [0, 0.28, 0.36], [0.65, 0.6, 0]);
    const orangeOpacity = useTransform(scrollYProgress, [0.28, 0.36, 0.62, 0.69], [0, 0.65, 0.65, 0]);
    const greenOpacity = useTransform(scrollYProgress, [0.62, 0.70, 1], [0, 0.65, 0.55]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
                className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full blur-[200px]"
                style={{ opacity: redOpacity, background: "rgba(248,113,113,0.16)" }}
            />
            <motion.div
                className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full blur-[200px]"
                style={{ opacity: orangeOpacity, background: "rgba(251,146,60,0.16)" }}
            />
            <motion.div
                className="absolute top-1/3 left-1/3 w-[600px] h-[600px] rounded-full blur-[200px]"
                style={{ opacity: greenOpacity, background: "rgba(57,255,20,0.14)" }}
            />
        </div>
    );
}

// ─── Main Component ──────────────────────────────────────────────────────────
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
        stiffness: 130,
        damping: 30,
        restDelta: 0.001,
    });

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
        <section ref={containerRef} className="relative bg-neutral-950">
            {mounted ? (
                <>
                    <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden border-y border-neutral-900">
                        {/* Gradient Divider */}
                        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-green/40 to-transparent" />

                        <DynamicBackground scrollYProgress={scrollYProgress} />
                        <MobileProgressBar scrollYProgress={scrollYProgress} />

                        <Container className="h-full w-full flex items-center">
                            <div className="relative w-full h-[65vh] sm:h-[60vh] lg:h-[70vh] flex items-center sm:pl-12 lg:pl-16">
                                {/* Interactive Chapter Dots */}
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-3 z-20">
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

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-center w-full h-full">
                                    {/* Mobile visual */}
                                    <div className="lg:hidden relative h-[25vh] w-full flex items-center justify-center">
                                        <div className="relative w-full h-full">
                                            {chapters.map((_, i) => (
                                                <MobileVisualItem
                                                    key={i}
                                                    index={i}
                                                    scrollYProgress={scrollYProgress}
                                                    isActive={activeChapter === i}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Text content */}
                                    <div className="relative col-span-1 lg:col-span-7 min-w-0 h-[30vh] sm:h-[40vh] lg:h-full flex items-center">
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

                                    {/* Desktop visual */}
                                    <div className="hidden lg:flex relative lg:col-span-5 min-w-0 h-[60vh] items-center justify-center">
                                        <div className="relative w-full h-full">
                                            {chapters.map((_, i) => (
                                                <VisualPanelItem
                                                    key={i}
                                                    index={i}
                                                    scrollYProgress={scrollYProgress}
                                                    isActive={activeChapter === i}
                                                />
                                            ))}
                                        </div>
                                        <div className="absolute -inset-32 bg-brand-green/5 blur-[160px] rounded-full -z-10 bg-radial pointer-events-none" />
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </div>

                    {/* Tighter scroll height for snappy chapter pacing */}
                    <div className="h-[115vh] lg:h-[160vh] pointer-events-none" />
                </>
            ) : (
                <div className="h-[215vh] lg:h-[260vh]" />
            )}
        </section>
    );
}
