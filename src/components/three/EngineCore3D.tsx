"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { disposeScene } from "@/lib/webgl";

export type EngineOrientation = "horizontal" | "vertical";

interface EngineCore3DProps {
    progressRef: React.RefObject<number>;
    orientation: EngineOrientation;
    onContextLost?: () => void;
}

const HALF_EXTENT = 4.6;
const PULSE_SPAN = 2.85;
const STRAND_COUNT = 9;
const CURVE_SEGMENTS = 96;
const OUTER_RING_RADIUS = 1.0;
const ACCENT_RING_RADIUS = 0.78;
const INNER_RING_RADIUS = 0.5;
const TICK_INNER = 1.05;
const TICK_OUTER = 1.2;
const HERO_INDICES = new Set([1, 4, 7]);
const MAX_RING_BREATH = 1.05;
const RING_BOUND_RADIUS = TICK_OUTER * MAX_RING_BREATH;
const BOUND_PADDING = 0.08;
const FOV_DEG = 36;

const STRAND_VERTEX = /* glsl */ `
    varying float vLocalY;
    void main() {
        vLocalY = position.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const STRAND_FRAGMENT = /* glsl */ `
    uniform float uInputGlow;
    uniform float uOutputSweep;
    uniform float uBaseAlpha;
    uniform float uLitAlpha;
    uniform vec3 uDormantColor;
    uniform vec3 uInputColor;
    uniform vec3 uOutputColor;
    varying float vLocalY;

    void main() {
        // +Y is input (Card 01), -Y is output (Card 03)
        float isOutput = smoothstep(0.55, -0.35, vLocalY);
        float isInput = 1.0 - isOutput;

        // Progressive green sweep traveling from aperture center (y = 0.35) toward Card 03 (y = -4.1)
        float sweepFrontY = mix(0.35, -4.1, uOutputSweep);
        float waveReached = smoothstep(sweepFrontY - 0.55, sweepFrontY + 0.65, vLocalY) * step(0.005, uOutputSweep);
        float outputLit = isOutput * waveReached * smoothstep(0.0, 0.22, uOutputSweep);

        // Soft glowing front edge while the green wave sweeps down the strands
        float frontBand = exp(-pow((vLocalY - sweepFrontY) / 0.42, 2.0)) * sin(uOutputSweep * 3.14159265) * isOutput;

        vec3 inputCol = mix(uDormantColor, uInputColor, uInputGlow);
        vec3 outputCol = mix(uDormantColor, uOutputColor, outputLit);
        vec3 col = mix(inputCol, outputCol, isOutput);
        col = mix(col, vec3(0.85, 1.0, 0.73), clamp(frontBand * 0.65, 0.0, 1.0));

        float litAmount = isInput * uInputGlow + isOutput * outputLit;
        float alpha = mix(uBaseAlpha, uLitAlpha, clamp(litAmount, 0.0, 1.0)) + frontBand * 0.16;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
    }
`;

function computeCameraAngles(orientation: EngineOrientation, progress: number) {
    if (orientation === "horizontal") {
        return {
            azimuth: -0.48 + progress * 0.14,
            elevation: 0.18 + progress * 0.06,
        };
    }

    return {
        azimuth: -0.14 + progress * 0.28,
        elevation: 0.36 + progress * 0.04,
    };
}

function cameraOffsetFromAngles(azimuth: number, elevation: number, radius: number, out: THREE.Vector3) {
    const cosEl = Math.cos(elevation);
    out.set(
        Math.sin(azimuth) * cosEl * radius,
        Math.sin(elevation) * radius,
        Math.cos(azimuth) * cosEl * radius
    );
    return out;
}

function computeSafeDistance(
    aspect: number,
    orientation: EngineOrientation,
    aperturePoints: THREE.Vector3[]
): number {
    const tanHalfFovY = Math.tan(THREE.MathUtils.degToRad(FOV_DEG) * 0.5);
    const tanHalfFovX = tanHalfFovY * Math.max(aspect, 0.35);

    const rotZ = orientation === "horizontal" ? Math.PI / 2 : 0;
    const cosZ = Math.cos(rotZ);
    const sinZ = Math.sin(rotZ);
    const yShift = orientation === "horizontal" ? -0.22 : 0;

    const fillX = orientation === "horizontal" ? 0.78 : 0.8;
    const fillY = orientation === "horizontal" ? 0.62 : 0.82;

    const testProgress = [0, 0.5, 1];
    const camDir = new THREE.Vector3();
    const right = new THREE.Vector3();
    const up = new THREE.Vector3();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const rotated = new THREE.Vector3();

    let maxDist = 3.2;

    for (const p of testProgress) {
        const { azimuth, elevation } = computeCameraAngles(orientation, p);
        cameraOffsetFromAngles(azimuth, elevation, 1, camDir).normalize();
        right.crossVectors(worldUp, camDir).normalize();
        up.crossVectors(camDir, right).normalize();

        for (const pt of aperturePoints) {
            rotated.set(
                pt.x * cosZ - pt.y * sinZ,
                pt.x * sinZ + pt.y * cosZ + yShift,
                pt.z
            );
            const cx = Math.abs(rotated.dot(right)) + BOUND_PADDING;
            const cy = Math.abs(rotated.dot(up)) + BOUND_PADDING;
            const cz = rotated.dot(camDir) + BOUND_PADDING;

            const dx = cz + cx / (fillX * tanHalfFovX);
            const dy = cz + cy / (fillY * tanHalfFovY);
            maxDist = Math.max(maxDist, dx, dy);
        }
    }

    return maxDist;
}

/**
 * Scroll-synced 3D Signal Aperture Reticle.
 * Starts as a dormant dark monochrome silhouette (#2e3239-#3f444d) and gradually
 * illuminates in sequence (01 input -> 02 aperture ring -> 03 green output sweep
 * and calm traveling pulses) as the user scrolls down through Cara Kerja Otomasi.
 */
export default function EngineCore3D({
    progressRef,
    orientation,
    onContextLost,
}: EngineCore3DProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const orientationRef = useRef<EngineOrientation>(orientation);
    const refitRef = useRef<(() => void) | null>(null);

    useEffect(() => {
        orientationRef.current = orientation;
        refitRef.current?.();
    }, [orientation]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const maxDpr = Math.min(window.devicePixelRatio || 1, 2);
        const scene = new THREE.Scene();

        const initWidth = Math.max(container.clientWidth, 1);
        const initHeight = Math.max(container.clientHeight, 1);
        const camera = new THREE.PerspectiveCamera(FOV_DEG, initWidth / initHeight, 0.1, 60);

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: "high-performance",
            });
        } catch {
            onContextLost?.();
            return;
        }

        renderer.setPixelRatio(maxDpr);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.setSize(initWidth, initHeight, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.appendChild(renderer.domElement);

        const assembly = new THREE.Group();
        scene.add(assembly);

        // Color palette for dormant -> ignited transitions
        const dormantRingColor = new THREE.Color(0x30353d);
        const dormantOuterColor = new THREE.Color(0x2c3037);
        const dormantPinColor = new THREE.Color(0x40454f);
        const litOuterColor = new THREE.Color(0x686d78);
        const litGreenColor = new THREE.Color(0x76fd0f);
        const litInnerColor = new THREE.Color(0xd9ffba);

        const outerRingMat = new THREE.MeshBasicMaterial({
            color: dormantOuterColor.clone(),
            transparent: true,
            opacity: 0.36,
        });
        const outerRing = new THREE.Mesh(
            new THREE.TorusGeometry(OUTER_RING_RADIUS, 0.011, 10, 96),
            outerRingMat
        );
        outerRing.rotation.x = Math.PI / 2;
        assembly.add(outerRing);

        const accentRingMat = new THREE.MeshBasicMaterial({
            color: dormantRingColor.clone(),
            transparent: true,
            opacity: 0.28,
        });
        const accentRing = new THREE.Mesh(
            new THREE.TorusGeometry(ACCENT_RING_RADIUS, 0.014, 10, 96),
            accentRingMat
        );
        accentRing.rotation.x = Math.PI / 2;
        assembly.add(accentRing);

        const innerRingMat = new THREE.MeshBasicMaterial({
            color: dormantOuterColor.clone(),
            transparent: true,
            opacity: 0.2,
        });
        const innerRing = new THREE.Mesh(
            new THREE.TorusGeometry(INNER_RING_RADIUS, 0.009, 8, 72),
            innerRingMat
        );
        innerRing.rotation.x = Math.PI / 2;
        assembly.add(innerRing);

        const tickPts = [
            new THREE.Vector3(-TICK_OUTER, 0, 0), new THREE.Vector3(-TICK_INNER, 0, 0),
            new THREE.Vector3(TICK_INNER, 0, 0), new THREE.Vector3(TICK_OUTER, 0, 0),
            new THREE.Vector3(0, 0, -TICK_OUTER), new THREE.Vector3(0, 0, -TICK_INNER),
            new THREE.Vector3(0, 0, TICK_INNER), new THREE.Vector3(0, 0, TICK_OUTER),
        ];
        const ticksMat = new THREE.LineBasicMaterial({
            color: dormantRingColor.clone(),
            transparent: true,
            opacity: 0.24,
        });
        const ticks = new THREE.LineSegments(
            new THREE.BufferGeometry().setFromPoints(tickPts),
            ticksMat
        );
        assembly.add(ticks);

        const aperturePoints: THREE.Vector3[] = [];
        for (let k = 0; k < 24; k++) {
            const angle = (k / 24) * Math.PI * 2;
            aperturePoints.push(
                new THREE.Vector3(
                    Math.cos(angle) * RING_BOUND_RADIUS,
                    0,
                    Math.sin(angle) * RING_BOUND_RADIUS
                )
            );
        }

        const strandCurves: THREE.CatmullRomCurve3[] = [];
        const strandMats: THREE.ShaderMaterial[] = [];
        const pulseItems: {
            mesh: THREE.Mesh;
            material: THREE.MeshBasicMaterial;
            strandIndex: number;
            speed: number;
            offset: number;
            isHero: boolean;
        }[] = [];

        const dormantStrandColor = new THREE.Color(0x2e3239);
        const heroInputColor = new THREE.Color(0xa1a1aa);
        const minorInputColor = new THREE.Color(0x71717a);
        const heroOutputColor = new THREE.Color(0x76fd0f);
        const minorOutputColor = new THREE.Color(0x4d9e10);

        const pulseHeroGeo = new THREE.SphereGeometry(0.044, 10, 10);
        const pulseMinorGeo = new THREE.SphereGeometry(0.03, 8, 8);
        const pulseInputColor = new THREE.Color(0xd4d4d8);
        const pulseOutputHeroColor = new THREE.Color(0xd9ffba);
        const pulseOutputMinorColor = new THREE.Color(0x76fd0f);

        for (let i = 0; i < STRAND_COUNT; i++) {
            const norm = i / (STRAND_COUNT - 1) - 0.5;
            const isHero = HERO_INDICES.has(i);
            const pts: THREE.Vector3[] = [];

            for (let s = 0; s <= CURVE_SEGMENTS; s++) {
                const f = s / CURVE_SEGMENTS;
                const y = HALF_EXTENT - f * (HALF_EXTENT * 2);

                const order = THREE.MathUtils.smoothstep(
                    THREE.MathUtils.clamp((1.15 - y) / 1.45, 0, 1),
                    0,
                    1
                );
                const chaosWaveX =
                    norm * 1.42 +
                    Math.sin(y * 1.55 + i * 1.15) * 0.24 +
                    Math.cos(y * 2.35 + i * 0.72) * 0.11;
                const chaosWaveZ = Math.cos(y * 1.35 + i * 0.9) * 0.28;

                const laneX = norm * 0.76;
                const laneZ = Math.sin(i * 0.7) * 0.05;

                pts.push(
                    new THREE.Vector3(
                        THREE.MathUtils.lerp(chaosWaveX, laneX, order),
                        y,
                        THREE.MathUtils.lerp(chaosWaveZ, laneZ, order)
                    )
                );
            }

            const curve = new THREE.CatmullRomCurve3(pts);
            strandCurves.push(curve);

            const mat = new THREE.ShaderMaterial({
                vertexShader: STRAND_VERTEX,
                fragmentShader: STRAND_FRAGMENT,
                transparent: true,
                depthWrite: false,
                uniforms: {
                    uInputGlow: { value: 0 },
                    uOutputSweep: { value: 0 },
                    uBaseAlpha: { value: isHero ? 0.36 : 0.2 },
                    uLitAlpha: { value: isHero ? 0.92 : 0.48 },
                    uDormantColor: { value: dormantStrandColor.clone() },
                    uInputColor: { value: (isHero ? heroInputColor : minorInputColor).clone() },
                    uOutputColor: { value: (isHero ? heroOutputColor : minorOutputColor).clone() },
                },
            });
            strandMats.push(mat);

            if (isHero) {
                const tubeGeo = new THREE.TubeGeometry(curve, 96, 0.015, 6, false);
                assembly.add(new THREE.Mesh(tubeGeo, mat));
            } else {
                const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(104));
                assembly.add(new THREE.Line(lineGeo, mat));
            }

            if (isHero || i % 2 === 0) {
                const pMat = new THREE.MeshBasicMaterial({
                    color: (isHero ? pulseOutputHeroColor : pulseOutputMinorColor).clone(),
                    transparent: true,
                    opacity: 0,
                });
                const mesh = new THREE.Mesh(isHero ? pulseHeroGeo : pulseMinorGeo, pMat);
                mesh.visible = false;
                assembly.add(mesh);
                pulseItems.push({
                    mesh,
                    material: pMat,
                    strandIndex: i,
                    speed: 0.14 + (i % 3) * 0.035,
                    offset: (i * 0.21) % 1,
                    isHero,
                });
            }
        }

        const pinMat = new THREE.MeshBasicMaterial({ color: dormantPinColor.clone() });
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.066, 16, 16), pinMat);
        assembly.add(pin);

        let safeDistance = computeSafeDistance(
            initWidth / initHeight,
            orientationRef.current,
            aperturePoints
        );
        const camPosTemp = new THREE.Vector3();
        const pulseTempColor = new THREE.Color();

        const pulseStartU = (HALF_EXTENT - PULSE_SPAN) / (HALF_EXTENT * 2);
        const pulseEndU = (HALF_EXTENT + PULSE_SPAN) / (HALF_EXTENT * 2);

        const refit = () => {
            const w = Math.max(container.clientWidth, 1);
            const h = Math.max(container.clientHeight, 1);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);

            const orient = orientationRef.current;
            assembly.rotation.z = orient === "horizontal" ? Math.PI / 2 : 0;
            assembly.position.y = orient === "horizontal" ? -0.22 : 0;
            safeDistance = computeSafeDistance(w / h, orient, aperturePoints);
        };
        refitRef.current = refit;
        refit();

        const resizeObserver = new ResizeObserver(refit);
        resizeObserver.observe(container);

        const handleContextLost = (event: Event) => {
            event.preventDefault();
            stopLoop();
            onContextLost?.();
        };
        renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

        let rafId = 0;
        let isVisible = true;
        let isPageVisible = !document.hidden;
        let lastTime = performance.now();
        let t = 0;

        const renderFrame = (now: number) => {
            const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
            lastTime = now;

            const p = Math.max(0, Math.min(1, progressRef.current ?? 0));
            const orient = orientationRef.current;

            // Sequential relaxed ignition: 01 input -> 02 aperture -> 03 green sweep & calm pulses
            const inputGlow = THREE.MathUtils.smoothstep(p, 0.04, 0.28);
            const coreGlow = THREE.MathUtils.smoothstep(p, 0.22, 0.58);
            const outputSweep = THREE.MathUtils.smoothstep(p, 0.46, 0.88);
            const pulseGlow = THREE.MathUtils.smoothstep(p, 0.58, 0.92);

            // Calm relaxed rotation & pulse tempo
            t += dt * (0.38 + coreGlow * 0.28);

            const { azimuth, elevation } = computeCameraAngles(orient, p);
            cameraOffsetFromAngles(azimuth, elevation, safeDistance, camPosTemp);
            camera.position.copy(camPosTemp);
            camera.lookAt(0, 0, 0);

            const breath = 1 + Math.sin(t * 1.45) * 0.02 * coreGlow;
            outerRingMat.color.copy(dormantOuterColor).lerp(litOuterColor, coreGlow);
            outerRingMat.opacity = 0.36 + coreGlow * 0.38;
            outerRing.scale.setScalar(1 + Math.sin(t * 1.05) * 0.012);

            accentRingMat.color.copy(dormantRingColor).lerp(litGreenColor, coreGlow);
            accentRingMat.opacity = 0.28 + coreGlow * 0.66;
            accentRing.scale.setScalar(0.98 + coreGlow * 0.04 * breath);

            innerRingMat.color.copy(dormantOuterColor).lerp(litInnerColor, coreGlow);
            innerRingMat.opacity = 0.2 + coreGlow * 0.4;

            ticksMat.color.copy(dormantRingColor).lerp(litGreenColor, coreGlow);
            ticksMat.opacity = 0.24 + coreGlow * 0.66;
            ticks.rotation.y = -t * 0.12;

            pinMat.color.copy(dormantPinColor).lerp(litGreenColor, coreGlow);
            pin.scale.setScalar(0.86 + coreGlow * 0.22 + Math.sin(t * 2.1) * 0.03 * coreGlow);

            for (let i = 0; i < strandMats.length; i++) {
                strandMats[i].uniforms.uInputGlow.value = inputGlow;
                strandMats[i].uniforms.uOutputSweep.value = outputSweep;
            }

            const pulsesVisible = pulseGlow > 0.01;
            for (let i = 0; i < pulseItems.length; i++) {
                const item = pulseItems[i];
                item.mesh.visible = pulsesVisible;
                if (!pulsesVisible) continue;

                const raw = (t * item.speed + item.offset) % 1;
                const u = THREE.MathUtils.lerp(pulseStartU, pulseEndU, raw);
                item.mesh.position.copy(strandCurves[item.strandIndex].getPointAt(u));
                item.mesh.scale.setScalar(0.55 + pulseGlow * 0.45);
                item.material.opacity = pulseGlow;

                const passed = THREE.MathUtils.smoothstep(raw, 0.44, 0.58);
                pulseTempColor
                    .copy(pulseInputColor)
                    .lerp(item.isHero ? pulseOutputHeroColor : pulseOutputMinorColor, passed);
                item.material.color.copy(pulseTempColor);
            }

            renderer.render(scene, camera);
            rafId = requestAnimationFrame(renderFrame);
        };

        const startLoop = () => {
            if (rafId !== 0 || !isVisible || !isPageVisible) return;
            lastTime = performance.now();
            rafId = requestAnimationFrame(renderFrame);
        };

        const stopLoop = () => {
            if (rafId === 0) return;
            cancelAnimationFrame(rafId);
            rafId = 0;
        };

        const io = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                if (isVisible) startLoop();
                else stopLoop();
            },
            { threshold: 0.05 }
        );
        io.observe(container);

        const handleVisibilityChange = () => {
            isPageVisible = !document.hidden;
            if (isPageVisible) startLoop();
            else stopLoop();
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);

        startLoop();

        return () => {
            stopLoop();
            refitRef.current = null;
            io.disconnect();
            resizeObserver.disconnect();
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            renderer.domElement.removeEventListener("webglcontextlost", handleContextLost, false);
            disposeScene(scene);
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [progressRef, onContextLost]);

    return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
}
