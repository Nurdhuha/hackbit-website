"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";

const STEP_DURATION_MS = 3400;
const EASE = [0.22, 1, 0.36, 1] as const;
const STAGE_GATE_TARGETS = [0.28, 0.5, 0.72] as const;
const STRAND_COUNT = 15;

const reducedMotionSubscribe = (cb: () => void) => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

function smoothstep(edge0: number, edge1: number, x: number): number {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
}

interface StrandMeta {
    index: number;
    norm: number;
    phaseA: number;
    phaseB: number;
    freqA: number;
    freqB: number;
    ampFactor: number;
    speed: number;
    pulseOffset: number;
    chaosTint: "neutral" | "amber" | "red";
}

function createStrands(): StrandMeta[] {
    return Array.from({ length: STRAND_COUNT }, (_, i) => {
        const norm = i / (STRAND_COUNT - 1) - 0.5;
        return {
            index: i,
            norm,
            phaseA: i * 0.93 + 0.4,
            phaseB: i * 1.71 + 1.1,
            freqA: 2.2 + (i % 4) * 0.65,
            freqB: 4.8 + (i % 3) * 1.25,
            ampFactor: 0.72 + ((i * 7) % 5) * 0.14,
            speed: 0.24 + ((i * 3) % 5) * 0.045,
            pulseOffset: (i * 0.29) % 1,
            chaosTint: i % 5 === 0 ? "red" : i % 4 === 1 ? "amber" : "neutral",
        };
    });
}

const STRANDS = createStrands();

function renderSignalFrame(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    timeSec: number,
    gateNorm: number,
    pointerTilt: number
) {
    ctx.clearRect(0, 0, w, h);

    const midY = h * 0.5;
    const gateX = w * gateNorm;
    const laneSpacing = Math.min(13, (h * 0.52) / STRAND_COUNT);
    const maxChaosAmp = h * 0.34;
    const sampleStep = Math.max(4, Math.floor(w / 140));
    const spreadWidth = w < 640 ? 0.22 : 0.15;

    // Subtle horizontal technical baseline hairlines
    ctx.lineWidth = 1;
    for (let g = -2; g <= 2; g++) {
        const gy = midY + g * (h * 0.16);
        ctx.strokeStyle = g === 0 ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.025)";
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
    }

    // Soft radial aura anchored at the Focus Gate
    const aura = ctx.createRadialGradient(gateX, midY, 0, gateX, midY, Math.min(w, h) * 0.62);
    aura.addColorStop(0, "rgba(118, 253, 15, 0.16)");
    aura.addColorStop(0.45, "rgba(118, 253, 15, 0.045)");
    aura.addColorStop(1, "rgba(8, 9, 12, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    const computeY = (strand: StrandMeta, xNorm: number): number => {
        const order = smoothstep(gateNorm - spreadWidth, gateNorm + spreadWidth * 0.85, xNorm);
        const chaosDecay = 1 - order;

        const w1 = Math.sin(xNorm * Math.PI * strand.freqA - timeSec * 1.15 + strand.phaseA);
        const w2 = Math.cos(xNorm * Math.PI * strand.freqB + timeSec * 0.85 + strand.phaseB);
        const w3 = Math.sin(xNorm * Math.PI * 1.4 + strand.norm * 5.2 - timeSec * 0.65);

        const chaosY =
            midY +
            strand.norm * h * 0.44 * chaosDecay +
            (w1 * 0.52 + w2 * 0.28 + w3 * 0.2) * maxChaosAmp * strand.ampFactor +
            pointerTilt * (1 - xNorm) * 26 * Math.sin(strand.phaseA + xNorm * 3);

        const harmonicBreath = Math.sin(timeSec * 1.6 - xNorm * 5.0 + strand.index * 0.22) * 2.2;
        const laneY = midY + strand.norm * STRAND_COUNT * laneSpacing + harmonicBreath;

        return lerp(chaosY, laneY, order);
    };

    // Draw ribbons with smooth color transition across the Focus Gate
    for (let s = 0; s < STRANDS.length; s++) {
        const strand = STRANDS[s];
        const isHero = s === 3 || s === 7 || s === 11;
        const grad = ctx.createLinearGradient(0, 0, w, 0);

        const chaosAlpha = isHero ? 0.34 : 0.16;
        const leftColor =
            strand.chaosTint === "red"
                ? `rgba(248, 113, 113, ${chaosAlpha * 0.9})`
                : strand.chaosTint === "amber"
                    ? `rgba(251, 146, 60, ${chaosAlpha * 0.9})`
                    : `rgba(244, 244, 245, ${chaosAlpha})`;

        const rightAlpha = isHero ? 0.88 : 0.32;
        const stopLeft = Math.max(0.02, gateNorm - spreadWidth * 0.6);
        const stopMid = Math.max(stopLeft + 0.01, Math.min(0.95, gateNorm + 0.02));
        const stopRight = Math.min(0.99, gateNorm + spreadWidth * 1.2);

        grad.addColorStop(0, "rgba(244, 244, 245, 0.03)");
        grad.addColorStop(stopLeft * 0.65, leftColor);
        grad.addColorStop(stopMid, isHero ? "rgba(182, 255, 116, 0.9)" : "rgba(118, 253, 15, 0.42)");
        grad.addColorStop(stopRight, `rgba(118, 253, 15, ${rightAlpha})`);
        grad.addColorStop(1, `rgba(118, 253, 15, ${isHero ? 0.16 : 0.05})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = isHero ? 1.6 : 0.9;
        ctx.beginPath();

        for (let x = 0; x <= w; x += sampleStep) {
            const xNorm = x / w;
            const y = computeY(strand, xNorm);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.lineTo(w, computeY(strand, 1));
        ctx.stroke();

        // Traveling signal photon pulse along hero & alternating strands
        if (s % 2 === 0 || isHero) {
            const pxNorm = (timeSec * strand.speed + strand.pulseOffset) % 1;
            const px = pxNorm * w;
            const py = computeY(strand, pxNorm);
            const pastGate = smoothstep(gateNorm - 0.05, gateNorm + 0.06, pxNorm);

            const edgeFade = Math.min(1, pxNorm * 9, (1 - pxNorm) * 9);
            const radius = isHero ? 2.6 : 1.7;

            ctx.beginPath();
            ctx.arc(px, py, radius * (1 + pastGate * 0.25), 0, Math.PI * 2);
            if (pastGate > 0.35) {
                ctx.fillStyle = `rgba(217, 255, 186, ${0.95 * edgeFade})`;
            } else if (strand.chaosTint === "red") {
                ctx.fillStyle = `rgba(248, 113, 113, ${0.72 * edgeFade})`;
            } else if (strand.chaosTint === "amber") {
                ctx.fillStyle = `rgba(251, 146, 60, ${0.72 * edgeFade})`;
            } else {
                ctx.fillStyle = `rgba(244, 244, 245, ${0.55 * edgeFade})`;
            }
            ctx.fill();

            // Subtle trailing tail once stabilized
            if (pastGate > 0.3 && edgeFade > 0.15) {
                const tailNorm = Math.max(0, pxNorm - (isHero ? 0.075 : 0.045));
                const tailX = tailNorm * w;
                const tailY = computeY(strand, tailNorm);
                const tailGrad = ctx.createLinearGradient(tailX, tailY, px, py);
                tailGrad.addColorStop(0, "rgba(118, 253, 15, 0)");
                tailGrad.addColorStop(1, `rgba(217, 255, 186, ${isHero ? 0.85 * edgeFade : 0.5 * edgeFade})`);
                ctx.strokeStyle = tailGrad;
                ctx.lineWidth = isHero ? 2.2 : 1.25;
                ctx.beginPath();
                ctx.moveTo(tailX, tailY);
                ctx.lineTo(px, py);
                ctx.stroke();
            }
        }
    }

    // Crisp architectural Focus Gate vertical reticle
    const gateLineGrad = ctx.createLinearGradient(0, 0, 0, h);
    gateLineGrad.addColorStop(0, "rgba(118, 253, 15, 0)");
    gateLineGrad.addColorStop(0.25, "rgba(118, 253, 15, 0.38)");
    gateLineGrad.addColorStop(0.5, "rgba(190, 255, 130, 0.92)");
    gateLineGrad.addColorStop(0.75, "rgba(118, 253, 15, 0.38)");
    gateLineGrad.addColorStop(1, "rgba(118, 253, 15, 0)");

    ctx.strokeStyle = gateLineGrad;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(gateX, 0);
    ctx.lineTo(gateX, h);
    ctx.stroke();

    // Minimal Swiss editorial bracket ticks at top & bottom of reticle
    ctx.strokeStyle = "rgba(118, 253, 15, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gateX - 6, 12);
    ctx.lineTo(gateX + 6, 12);
    ctx.moveTo(gateX - 6, h - 12);
    ctx.lineTo(gateX + 6, h - 12);
    ctx.stroke();

    // Crisp aperture node at center
    ctx.beginPath();
    ctx.arc(gateX, midY, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#08090c";
    ctx.fill();
    ctx.lineWidth = 1.75;
    ctx.strokeStyle = "#76fd0f";
    ctx.stroke();
}

export default function SystemPreview() {
    const { dict } = useLocale();
    const { preview } = dict;

    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const activeStageRef = useRef(0);
    const pointerRef = useRef<{ active: boolean; xNorm: number; yTilt: number }>({
        active: false,
        xNorm: 0.5,
        yTilt: 0,
    });

    const prefersReducedMotion = useSyncExternalStore(
        reducedMotionSubscribe,
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        () => false
    );

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        activeStageRef.current = activeIndex;
    }, [activeIndex]);

    useEffect(() => {
        if (prefersReducedMotion) return;
        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % preview.steps.length);
        }, STEP_DURATION_MS);
        return () => window.clearInterval(timer);
    }, [prefersReducedMotion, preview.steps.length, activeIndex]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const section = sectionRef.current;
        if (!canvas || !section) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let rafId = 0;
        let inView = true;
        let currentGate: number = STAGE_GATE_TARGETS[activeStageRef.current] ?? 0.5;
        let currentTilt = 0;
        let startTime = performance.now();

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = Math.max(1, rect.width);
            height = Math.max(1, rect.height);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            if (prefersReducedMotion) {
                renderSignalFrame(
                    ctx,
                    width,
                    height,
                    1.2,
                    STAGE_GATE_TARGETS[activeStageRef.current] ?? 0.5,
                    0
                );
            }
        };

        resize();
        window.addEventListener("resize", resize);

        const io = new IntersectionObserver(
            (entries) => {
                inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
        );
        io.observe(section);

        const loop = (now: number) => {
            rafId = requestAnimationFrame(loop);
            if (!inView) return;

            const elapsed = Math.max(0, (now - startTime) * 0.001);
            const targetGate = pointerRef.current.active
                ? Math.max(0.18, Math.min(0.82, pointerRef.current.xNorm))
                : STAGE_GATE_TARGETS[activeStageRef.current] ?? 0.5;
            const targetTilt = pointerRef.current.active ? pointerRef.current.yTilt : 0;

            currentGate = lerp(currentGate, targetGate, 0.065);
            currentTilt = lerp(currentTilt, targetTilt, 0.06);

            renderSignalFrame(ctx, width, height, elapsed, currentGate, currentTilt);
        };

        if (prefersReducedMotion) {
            renderSignalFrame(
                ctx,
                width,
                height,
                1.2,
                STAGE_GATE_TARGETS[activeStageRef.current] ?? 0.5,
                0
            );
        } else {
            startTime = performance.now();
            rafId = requestAnimationFrame(loop);
        }

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", resize);
            io.disconnect();
        };
    }, [prefersReducedMotion]);

    // Re-draw static reduced-motion frame when stage changes
    useEffect(() => {
        if (!prefersReducedMotion) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const rect = canvas.getBoundingClientRect();
        renderSignalFrame(
            ctx,
            Math.max(1, rect.width),
            Math.max(1, rect.height),
            1.2,
            STAGE_GATE_TARGETS[activeIndex] ?? 0.5,
            0
        );
    }, [activeIndex, prefersReducedMotion]);

    const handleCanvasPointer = (clientX: number, clientY: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const xNorm = (clientX - rect.left) / rect.width;
        const yTilt = ((clientY - rect.top) / rect.height - 0.5) * 2;
        pointerRef.current = { active: true, xNorm, yTilt };
    };

    const resetPointer = () => {
        pointerRef.current.active = false;
    };

    return (
        <section
            id="preview"
            ref={sectionRef}
            className="relative z-10 w-full bg-transparent border-t border-[#1c1f24] scroll-mt-20 overflow-hidden"
        >
            {/* Top Editorial Header */}
            <Container className="pt-12 pb-6 sm:pt-16 sm:pb-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-7">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#a1a1aa] tabular-nums">
                        {preview.steps[activeIndex]?.index ?? "01"} / 03
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        {preview.badge}
                    </span>
                </div>

                <motion.h2
                    initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 28 }}
                    whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="font-display text-[clamp(2.2rem,5.4vw,4.5rem)] font-semibold tracking-[-0.035em] leading-[1.02] text-[#f4f4f5] text-balance"
                >
                    {preview.title}
                </motion.h2>
            </Container>

            {/* Subtle axis labels cleanly above the canvas (never overlapped by reticle) */}
            <Container className="pb-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em]">
                    <span className="text-[#71717a]">{preview.chaosLabel}</span>
                    <span className="text-brand-green/80">{preview.flowLabel}</span>
                </div>
            </Container>

            {/* Full-Bleed Kinetic Signal Band */}
            <div
                className="relative w-full h-[185px] sm:h-[260px] lg:h-[320px] select-none touch-pan-y cursor-crosshair border-y border-[#1c1f24]/80 bg-transparent"
                onPointerMove={(e) => handleCanvasPointer(e.clientX, e.clientY)}
                onPointerLeave={resetPointer}
                onPointerDown={(e) => handleCanvasPointer(e.clientX, e.clientY)}
                onPointerUp={resetPointer}
            >
                <canvas
                    ref={canvasRef}
                    aria-hidden="true"
                    className="block w-full h-full"
                />
            </div>

            {/* Hairline Stage Rail (text strictly aligned to Container margins) */}
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1c1f24]">
                    {preview.steps.map((step, idx) => {
                        const isActive = activeIndex === idx;
                        return (
                            <button
                                key={step.id}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-pressed={isActive}
                                className={`group relative py-4 sm:py-7 lg:py-8 ${
                                    idx === 0
                                        ? "md:pr-7 lg:pr-10"
                                        : idx === 1
                                            ? "md:px-7 lg:px-10"
                                            : "md:pl-7 lg:pl-10"
                                } text-left cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green bg-transparent`}
                            >
                                {/* Top active progress hairline (runs continuously unless reduced motion is set) */}
                                {isActive && !prefersReducedMotion && (
                                    <motion.span
                                        key={`progress-${idx}-${activeIndex}`}
                                        aria-hidden="true"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: STEP_DURATION_MS / 1000, ease: "linear" }}
                                        className="absolute top-0 left-0 right-0 h-[2px] bg-brand-green origin-left"
                                    />
                                )}
                                {isActive && prefersReducedMotion && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute top-0 left-0 right-0 h-[2px] bg-brand-green"
                                    />
                                )}

                                <div className="flex items-baseline justify-between gap-3 mb-2">
                                    <span
                                        className={`font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] tabular-nums transition-colors duration-200 ${
                                            isActive ? "text-brand-green" : "text-[#3f3f46] group-hover:text-[#71717a]"
                                        }`}
                                    >
                                        {step.index}
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                                            isActive ? "bg-brand-green" : "bg-[#27272a]"
                                        }`}
                                    />
                                </div>

                                <h3
                                    className={`font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] mb-1.5 transition-colors duration-200 ${
                                        isActive ? "text-[#f4f4f5]" : "text-[#a1a1aa] group-hover:text-[#f4f4f5]"
                                    }`}
                                >
                                    {step.title}
                                </h3>
                                <p
                                    className={`text-sm leading-[1.6] max-w-[38ch] transition-colors duration-200 ${
                                        isActive ? "text-[#b0b0ba]" : "text-[#71717a]"
                                    }`}
                                >
                                    {step.description}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
