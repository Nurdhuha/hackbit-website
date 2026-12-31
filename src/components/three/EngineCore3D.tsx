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

function applyStrandVertexColors(
    geo: THREE.BufferGeometry,
    inputColor: THREE.Color,
    outputColor: THREE.Color
) {
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const temp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        // Smooth transition from neutral input (+Y) to brand-green output (-Y) across the aperture ring
        const v = THREE.MathUtils.clamp((0.65 - y) / 1.15, 0, 1);
        const mix = THREE.MathUtils.smoothstep(v, 0, 1);
        temp.copy(inputColor).lerp(outputColor, mix);
        colors[i * 3] = temp.r;
        colors[i * 3 + 1] = temp.g;
        colors[i * 3 + 2] = temp.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

function computeCameraAngles(orientation: EngineOrientation, progress: number) {
    if (orientation === "horizontal") {
        // 3/4 oblique view so the upright YZ aperture ring reads clearly as a 3D ellipse
        return {
            azimuth: -0.48 + progress * 0.14,
            elevation: 0.18 + progress * 0.06,
        };
    }

    // Elevated slight sway for the flat XZ aperture ring in vertical mobile/tablet layout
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

/**
 * Fits camera distance strictly to the central aperture rings, orbiting ticks,
 * and chaotic inner belly while allowing strand tails to span edge-to-edge across
 * Card 01 -> Card 02 -> Card 03 with zero gap and zero aperture clipping.
 */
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

    // Reserve breathing room for the top 02 header row on desktop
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
 * Scroll-synced 3D Signal Aperture Reticle whose strands bridge seamlessly from
 * Card 01 (Data Masuk) through the central #76fd0f reticle into Card 03 (Hasil Otomatis).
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

        // Canonical vertical assembly: +Y is input (01), -Y is output (03).
        // Rotating +PI/2 around Z maps +Y -> -X (left / Card 01) and -Y -> +X (right / Card 03).
        const assembly = new THREE.Group();
        scene.add(assembly);

        const outerRingMat = new THREE.MeshBasicMaterial({
            color: 0x52525b,
            transparent: true,
            opacity: 0.72,
        });
        const outerRing = new THREE.Mesh(
            new THREE.TorusGeometry(OUTER_RING_RADIUS, 0.011, 10, 96),
            outerRingMat
        );
        outerRing.rotation.x = Math.PI / 2;
        assembly.add(outerRing);

        const accentRingMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.68,
        });
        const accentRing = new THREE.Mesh(
            new THREE.TorusGeometry(ACCENT_RING_RADIUS, 0.014, 10, 96),
            accentRingMat
        );
        accentRing.rotation.x = Math.PI / 2;
        assembly.add(accentRing);

        const innerRingMat = new THREE.MeshBasicMaterial({
            color: 0xd9ffba,
            transparent: true,
            opacity: 0.38,
        });
        const innerRing = new THREE.Mesh(
            new THREE.TorusGeometry(INNER_RING_RADIUS, 0.009, 8, 72),
            innerRingMat
        );
        innerRing.rotation.x = Math.PI / 2;
        assembly.add(innerRing);

        // Minimal Swiss crosshair reticle ticks orbiting around flow axis
        const tickPts = [
            new THREE.Vector3(-TICK_OUTER, 0, 0), new THREE.Vector3(-TICK_INNER, 0, 0),
            new THREE.Vector3(TICK_INNER, 0, 0), new THREE.Vector3(TICK_OUTER, 0, 0),
            new THREE.Vector3(0, 0, -TICK_OUTER), new THREE.Vector3(0, 0, -TICK_INNER),
            new THREE.Vector3(0, 0, TICK_INNER), new THREE.Vector3(0, 0, TICK_OUTER),
        ];
        const ticksMat = new THREE.LineBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.72,
        });
        const ticks = new THREE.LineSegments(
            new THREE.BufferGeometry().setFromPoints(tickPts),
            ticksMat
        );
        assembly.add(ticks);

        // Aperture ring sample points strictly bounded inside viewport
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

        // Extended fiber strands bridging directly from Card 01 edge to Card 03 edge
        const strandCurves: THREE.CatmullRomCurve3[] = [];
        const pulseItems: {
            mesh: THREE.Mesh;
            material: THREE.MeshBasicMaterial;
            strandIndex: number;
            speed: number;
            offset: number;
            isHero: boolean;
        }[] = [];

        const inputLineColor = new THREE.Color(0x71717a);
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

                // Transition from continuous chaotic wave (y > 0.45) to razor-straight parallel lanes (y < -0.25)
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

                const pt = new THREE.Vector3(
                    THREE.MathUtils.lerp(chaosWaveX, laneX, order),
                    y,
                    THREE.MathUtils.lerp(chaosWaveZ, laneZ, order)
                );
                pts.push(pt);
            }

            const curve = new THREE.CatmullRomCurve3(pts);
            strandCurves.push(curve);

            if (isHero) {
                const tubeGeo = new THREE.TubeGeometry(curve, 96, 0.015, 6, false);
                applyStrandVertexColors(tubeGeo, inputLineColor, heroOutputColor);
                const tubeMat = new THREE.MeshBasicMaterial({
                    vertexColors: true,
                    transparent: true,
                    opacity: 0.92,
                });
                assembly.add(new THREE.Mesh(tubeGeo, tubeMat));
            } else {
                const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(104));
                applyStrandVertexColors(lineGeo, inputLineColor, minorOutputColor);
                const lineMat = new THREE.LineBasicMaterial({
                    vertexColors: true,
                    transparent: true,
                    opacity: 0.46,
                });
                assembly.add(new THREE.Line(lineGeo, lineMat));
            }

            // Traveling pulses locked to each strand's own curve
            if (isHero || i % 2 === 0) {
                const mat = new THREE.MeshBasicMaterial({
                    color: isHero ? pulseOutputHeroColor : pulseOutputMinorColor,
                });
                const mesh = new THREE.Mesh(isHero ? pulseHeroGeo : pulseMinorGeo, mat);
                assembly.add(mesh);
                pulseItems.push({
                    mesh,
                    material: mat,
                    strandIndex: i,
                    speed: 0.24 + (i % 3) * 0.065,
                    offset: (i * 0.21) % 1,
                    isHero,
                });
            }
        }

        // Center aperture core pin
        const pinMat = new THREE.MeshBasicMaterial({ color: 0x76fd0f });
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.066, 16, 16), pinMat);
        assembly.add(pin);

        // Camera framing state (recomputed only on resize / orientation change)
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
            t += dt * (0.7 + p * 0.85);

            // Fixed safe distance + subtle 3/4 scroll sway (no zoom, no aperture clipping)
            const { azimuth, elevation } = computeCameraAngles(orient, p);
            cameraOffsetFromAngles(azimuth, elevation, safeDistance, camPosTemp);
            camera.position.copy(camPosTemp);
            camera.lookAt(0, 0, 0);

            const breath = 1 + Math.sin(t * 2.0) * 0.025;
            accentRing.scale.setScalar(0.98 + p * 0.04 * breath);
            outerRing.scale.setScalar(1 + Math.sin(t * 1.4) * 0.015);
            accentRingMat.opacity = 0.54 + p * 0.42;
            innerRingMat.opacity = 0.3 + p * 0.32;
            ticksMat.opacity = 0.58 + p * 0.36;
            ticks.rotation.y = -t * 0.22;
            pin.scale.setScalar(0.92 + p * 0.16 + Math.sin(t * 2.8) * 0.04);

            for (let i = 0; i < pulseItems.length; i++) {
                const item = pulseItems[i];
                const raw = (t * item.speed + item.offset) % 1;
                const u = THREE.MathUtils.lerp(pulseStartU, pulseEndU, raw);
                const pos = strandCurves[item.strandIndex].getPointAt(u);
                item.mesh.position.copy(pos);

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
