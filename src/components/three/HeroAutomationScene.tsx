"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { disposeScene } from "@/lib/webgl";

interface HeroAutomationSceneProps {
    scrollRef?: React.RefObject<number>;
    onContextLost?: () => void;
}

const STRAND_VERTEX = /* glsl */ `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const STRAND_FRAGMENT = /* glsl */ `
    uniform float uTime;
    uniform float uSpeed;
    uniform float uOffset;
    uniform float uEnergy;
    uniform vec3 uChaosColor;
    uniform vec3 uFlowColor;
    uniform vec3 uHeadColor;
    uniform float uBaseAlpha;
    varying vec2 vUv;

    void main() {
        // vUv.x = 0 (top tangled chaos) -> 1 (bottom parallel harmonic flow)
        float order = smoothstep(0.41, 0.56, vUv.x);
        float edgeFade = smoothstep(0.0, 0.11, vUv.x) * smoothstep(1.0, 0.86, vUv.x);

        // Downward traveling photon pulse
        float flow = fract(vUv.x * 1.4 - uTime * uSpeed + uOffset);
        float tail = smoothstep(0.48, 0.94, flow) * smoothstep(1.0, 0.955, flow);
        float head = pow(smoothstep(0.84, 0.975, flow), 4.0) * smoothstep(1.0, 0.975, flow);

        // Secondary subtle shimmer pulse
        float flow2 = fract(vUv.x * 2.2 - uTime * (uSpeed * 0.62) + uOffset + 0.48);
        float tail2 = smoothstep(0.66, 0.96, flow2) * smoothstep(1.0, 0.97, flow2) * 0.4;

        float gateGlow = exp(-pow((vUv.x - 0.49) / 0.055, 2.0)) * (0.45 + uEnergy * 0.35);

        vec3 baseCol = mix(uChaosColor, uFlowColor, order);
        vec3 col = mix(baseCol, uHeadColor, clamp((tail * 0.45 + tail2 * 0.35 + head * 1.25 + gateGlow * 0.5), 0.0, 1.0));

        float pulseBoost = (tail * 0.55 + tail2 + head * (1.2 + uEnergy * 0.65) + gateGlow);
        float alpha = (uBaseAlpha * (0.65 + order * 0.55) + pulseBoost * (0.42 + order * 0.5)) * edgeFade;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
    }
`;

function smoothstepJS(edge0: number, edge1: number, x: number): number {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
}

/**
 * Full-viewport unbounded 3D Vertical Kinetic Signal Filter.
 * Tangled 3D input streams descend from the top, pass through a precision
 * horizontal #76fd0f reticle ring aperture, and exit below as crisp parallel
 * harmonic laser strands matching the SystemPreview Kinetic Signal Band.
 */
export default function HeroAutomationScene({ scrollRef, onContextLost }: HeroAutomationSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const maxDpr = Math.min(window.devicePixelRatio || 1, 2);
        const scene = new THREE.Scene();

        const getLayoutMetrics = (w: number, h: number) => {
            const aspect = w / Math.max(h, 1);
            if (aspect >= 1.2) {
                return {
                    baseZ: 9.6,
                    baseX: Math.min(2.45, aspect * 1.42),
                    baseY: 0.05,
                    baseScale: 1.02,
                    zoomZ: 3.1,
                    zoomScaleAdd: 0.48,
                };
            }
            if (aspect >= 0.85) {
                return {
                    baseZ: 10.8,
                    baseX: 0,
                    baseY: -1.45,
                    baseScale: 0.9,
                    zoomZ: 3.1,
                    zoomScaleAdd: 0.42,
                };
            }
            return {
                baseZ: 14.2,
                baseX: 0,
                baseY: -3.05,
                baseScale: 0.5,
                zoomZ: 5.4,
                zoomScaleAdd: 0.92,
            };
        };

        const initW = container.clientWidth || window.innerWidth;
        const initH = container.clientHeight || window.innerHeight;
        let layout = getLayoutMetrics(initW, initH);

        const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 100);
        camera.position.set(0, 0.55, layout.baseZ);
        camera.lookAt(0, 0, 0);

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
        renderer.setSize(initW, initH, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.style.pointerEvents = "none";
        container.appendChild(renderer.domElement);

        const world = new THREE.Group();
        world.position.set(layout.baseX, layout.baseY, 0);
        world.rotation.set(0.16, -0.24, 0.0);
        world.scale.setScalar(layout.baseScale);
        scene.add(world);

        // --- Horizontal 3D Filter Aperture Reticle (centered at y = 0) ---
        const reticleGroup = new THREE.Group();
        world.add(reticleGroup);

        const outerRingGeo = new THREE.TorusGeometry(2.35, 0.014, 12, 128);
        const outerRingMat = new THREE.MeshBasicMaterial({
            color: 0x3f444d,
            transparent: true,
            opacity: 0.7,
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        outerRing.rotation.x = Math.PI / 2;
        reticleGroup.add(outerRing);

        const mainRingGeo = new THREE.TorusGeometry(1.78, 0.02, 12, 128);
        const mainRingMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.85,
        });
        const mainRing = new THREE.Mesh(mainRingGeo, mainRingMat);
        mainRing.rotation.x = Math.PI / 2;
        reticleGroup.add(mainRing);

        const innerRingGeo = new THREE.TorusGeometry(1.16, 0.012, 10, 96);
        const innerRingMat = new THREE.MeshBasicMaterial({
            color: 0xd9ffba,
            transparent: true,
            opacity: 0.42,
        });
        const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
        innerRing.rotation.x = Math.PI / 2;
        reticleGroup.add(innerRing);

        // Precision Swiss compass tick marks around the outer reticle
        const tickPositions: number[] = [];
        const tickCount = 24;
        for (let i = 0; i < tickCount; i++) {
            const ang = (i / tickCount) * Math.PI * 2;
            const isMajor = i % 6 === 0;
            const r0 = isMajor ? 2.15 : 2.26;
            const r1 = isMajor ? 2.75 : 2.48;
            tickPositions.push(Math.cos(ang) * r0, 0, Math.sin(ang) * r0);
            tickPositions.push(Math.cos(ang) * r1, 0, Math.sin(ang) * r1);
        }
        const ticksGeo = new THREE.BufferGeometry();
        ticksGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPositions, 3));
        const ticks = new THREE.LineSegments(
            ticksGeo,
            new THREE.LineBasicMaterial({ color: 0x76fd0f, transparent: true, opacity: 0.55 })
        );
        reticleGroup.add(ticks);

        // Subtle horizontal translucent aperture plane glow
        const discGeo = new THREE.RingGeometry(0.15, 2.35, 96);
        const discMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.045,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
        const disc = new THREE.Mesh(discGeo, discMat);
        disc.rotation.x = Math.PI / 2;
        reticleGroup.add(disc);

        // --- Vertical 3D Signal Strands (Top Chaos -> Aperture -> Bottom Parallel Flow) ---
        const strandCount = 17;
        const sampleCount = 68;
        const totalHeight = 7.4;
        const fiberMats: THREE.ShaderMaterial[] = [];

        for (let i = 0; i < strandCount; i++) {
            const u = i / (strandCount - 1);
            const norm = u - 0.5; // -0.5 .. +0.5
            const row = Math.floor(i / 5) - 1; // subtle 3D depth stratification
            const isHero = i === 2 || i === 5 || i === 8 || i === 11 || i === 14;
            const chaosTint = i % 5 === 0 ? 0xf87171 : i % 4 === 1 ? 0xfb923c : 0xe4e4e7;

            const pts: THREE.Vector3[] = [];
            for (let s = 0; s <= sampleCount; s++) {
                const v = s / sampleCount; // 0 = top chaos, 1 = bottom parallel precision
                const y = totalHeight * 0.5 - v * totalHeight;
                const order = smoothstepJS(0.32, 0.56, v);
                const chaosDecay = 1 - order;

                // Tangled 3D chaotic upper input waves
                const swirlAngle = (1 - v) * Math.PI * 2.4 + i * 0.92;
                const spreadR = (0.7 + ((i * 7) % 5) * 0.34) * chaosDecay;
                const waveX =
                    Math.sin(v * Math.PI * 3.1 + i * 1.13) * 0.95 * chaosDecay +
                    Math.cos(swirlAngle) * spreadR;
                const waveZ =
                    Math.cos(v * Math.PI * 2.6 + i * 0.87) * 0.85 * chaosDecay +
                    Math.sin(swirlAngle) * spreadR * 0.85;

                // Organized parallel vertical harmonic lanes below the filter ring
                const laneX = norm * 2.18;
                const laneZ = row * 0.28 + Math.sin(i * 0.65) * 0.14;

                pts.push(
                    new THREE.Vector3(
                        THREE.MathUtils.lerp(waveX, laneX, order),
                        y,
                        THREE.MathUtils.lerp(waveZ, laneZ, order)
                    )
                );
            }

            const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
            const tubeR = isHero ? 0.024 : 0.011;
            const tubeGeo = new THREE.TubeGeometry(curve, 110, tubeR, 8, false);

            const mat = new THREE.ShaderMaterial({
                vertexShader: STRAND_VERTEX,
                fragmentShader: STRAND_FRAGMENT,
                transparent: true,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                uniforms: {
                    uTime: { value: 0 },
                    uSpeed: { value: 0.22 + ((i * 3) % 5) * 0.045 },
                    uOffset: { value: (i * 0.31) % 1 },
                    uEnergy: { value: 0 },
                    uChaosColor: { value: new THREE.Color(chaosTint) },
                    uFlowColor: { value: new THREE.Color(0x76fd0f) },
                    uHeadColor: { value: new THREE.Color(isHero ? 0xf4ffe8 : 0xd9ffba) },
                    uBaseAlpha: { value: isHero ? 0.56 : 0.26 },
                },
            });
            fiberMats.push(mat);
            world.add(new THREE.Mesh(tubeGeo, mat));
        }

        // Subtle ambient floating motes concentrating around the upper intake
        const moteCount = 64;
        const motePositions = new Float32Array(moteCount * 3);
        const moteSeeds: { x: number; z: number; baseY: number; speed: number; phase: number }[] = [];
        for (let i = 0; i < moteCount; i++) {
            const ang = (i * 2.39996) % (Math.PI * 2);
            const r = 0.6 + ((i * 19) % 26) * 0.09;
            const x = Math.cos(ang) * r;
            const z = Math.sin(ang) * r;
            const baseY = 3.2 - ((i * 13) % 100) * 0.064;
            motePositions[i * 3] = x;
            motePositions[i * 3 + 1] = baseY;
            motePositions[i * 3 + 2] = z;
            moteSeeds.push({ x, z, baseY, speed: 0.35 + (i % 5) * 0.12, phase: i * 0.6 });
        }
        const motesGeo = new THREE.BufferGeometry();
        motesGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
        const motesMat = new THREE.PointsMaterial({
            color: 0xb6ff7a,
            size: 0.045,
            transparent: true,
            opacity: 0.45,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
        world.add(new THREE.Points(motesGeo, motesMat));

        // --- Pointer steering (subtle tilt, ignores interactive controls) ---
        const pointerTarget = { x: 0, y: 0 };
        const pointerSmooth = { x: 0, y: 0 };

        const handlePointerMove = (e: PointerEvent) => {
            const target = e.target as HTMLElement | null;
            if (target?.closest("a, button, input, select, textarea")) return;
            pointerTarget.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
            pointerTarget.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
        };
        const handlePointerLeave = () => {
            pointerTarget.x = 0;
            pointerTarget.y = 0;
        };
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.addEventListener("mouseleave", handlePointerLeave);

        const resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;
            const w = Math.max(entry.contentRect.width, 1);
            const h = Math.max(entry.contentRect.height, 1);
            layout = getLayoutMetrics(w, h);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        });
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
        let elapsed = 0;
        let prevScrollP = 0;
        let spinMomentum = 0;
        let ringSpinAngle = 0;

        const renderFrame = (now: number) => {
            const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
            lastTime = now;
            elapsed += dt;

            const scrollP = Math.max(0, Math.min(1, scrollRef?.current ?? 0));
            const rawDelta = Math.abs(scrollP - prevScrollP);
            prevScrollP = scrollP;
            const instantVel = dt > 0 ? Math.min(rawDelta / dt, 4.5) : 0;
            spinMomentum = THREE.MathUtils.lerp(spinMomentum, instantVel, 0.16);
            ringSpinAngle += dt * (0.18 + spinMomentum * 4.2);

            pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.055;
            pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.055;

            // Scroll zooms straight into & glides the filter aperture to screen center
            camera.position.z = layout.baseZ - scrollP * layout.zoomZ;
            camera.position.y = 0.55 - scrollP * 0.45;
            camera.lookAt(0, 0, 0);

            world.position.x = THREE.MathUtils.lerp(layout.baseX, 0, scrollP);
            world.position.y = THREE.MathUtils.lerp(layout.baseY, 0, scrollP);
            world.scale.setScalar(layout.baseScale + scrollP * layout.zoomScaleAdd);

            world.rotation.y = -0.24 + elapsed * 0.08 + pointerSmooth.x * 0.28 + scrollP * 0.55;
            world.rotation.x = 0.16 + pointerSmooth.y * 0.16 + scrollP * 0.22;

            reticleGroup.rotation.y = -ringSpinAngle - scrollP * 2.2;
            mainRingMat.opacity = 0.65 + scrollP * 0.3 + Math.sin(elapsed * 2.2) * 0.08;
            mainRing.scale.setScalar(1 + Math.sin(elapsed * 1.8) * 0.015 + scrollP * 0.12);
            discMat.opacity = 0.035 + scrollP * 0.05;

            for (let i = 0; i < fiberMats.length; i++) {
                fiberMats[i].uniforms.uTime.value = elapsed;
                fiberMats[i].uniforms.uEnergy.value = scrollP;
            }

            const posAttr = motesGeo.getAttribute("position") as THREE.BufferAttribute;
            for (let i = 0; i < moteCount; i++) {
                const m = moteSeeds[i];
                const y = 3.2 - (((3.2 - m.baseY) + elapsed * m.speed) % 6.4);
                const tighten = smoothstepJS(0.4, -0.4, y);
                const scaleR = THREE.MathUtils.lerp(1.0, 0.46, tighten);
                posAttr.setXYZ(
                    i,
                    m.x * scaleR + Math.sin(elapsed * 0.7 + m.phase) * 0.08 * (1 - tighten),
                    y,
                    m.z * scaleR
                );
            }
            posAttr.needsUpdate = true;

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
            { threshold: 0.02 }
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
            io.disconnect();
            resizeObserver.disconnect();
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("mouseleave", handlePointerLeave);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            renderer.domElement.removeEventListener("webglcontextlost", handleContextLost, false);
            disposeScene(scene);
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [scrollRef, onContextLost]);

    return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
}
