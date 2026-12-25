"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { disposeScene } from "@/lib/webgl";

interface HeroAutomationSceneProps {
    scrollRef?: React.RefObject<number>;
    onContextLost?: () => void;
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x050608);

    const addSoftbox = (
        color: number,
        intensity: number,
        w: number,
        h: number,
        pos: [number, number, number],
        lookAt: [number, number, number] = [0, 0, 0]
    ) => {
        const mat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(color).multiplyScalar(intensity),
            side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        mesh.position.set(...pos);
        mesh.lookAt(...lookAt);
        envScene.add(mesh);
    };

    addSoftbox(0xffffff, 2.8, 10, 2.2, [0, 6.5, 2.5]);
    addSoftbox(0xe4e4e7, 2.1, 2.4, 9, [-7, 1.5, 4]);
    addSoftbox(0xd4d4d8, 1.8, 2.2, 8, [7, -1, 3.5]);
    addSoftbox(0xa1a1aa, 1.4, 9, 1.6, [0, -6, 2]);
    addSoftbox(0x76fd0f, 2.5, 8.5, 1.35, [2.5, 2.2, -6.5]);
    addSoftbox(0x76fd0f, 1.35, 6.0, 0.9, [-4, -3.2, -5.5]);

    const envTarget = pmrem.fromScene(envScene, 0.04);
    disposeScene(envScene);
    pmrem.dispose();
    return envTarget;
}

function createKnotPoint(t: number, out: THREE.Vector3, radialOffset = 0, twistOffset = 0): THREE.Vector3 {
    const p = 2;
    const q = 3;
    const phi = t * Math.PI * 2;
    const baseR = 1.55 + 0.58 * Math.cos(q * phi);
    const x = baseR * Math.cos(p * phi);
    const y = baseR * Math.sin(p * phi);
    const z = 0.68 * Math.sin(q * phi);

    out.set(x, y, z);

    if (radialOffset !== 0) {
        const nextPhi = phi + 0.008;
        const nR = 1.55 + 0.58 * Math.cos(q * nextPhi);
        const tangent = new THREE.Vector3(
            nR * Math.cos(p * nextPhi) - x,
            nR * Math.sin(p * nextPhi) - y,
            0.68 * Math.sin(q * nextPhi) - z
        ).normalize();

        const up = Math.abs(tangent.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
        const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();
        const binormal = new THREE.Vector3().crossVectors(tangent, normal).normalize();

        const braidAngle = phi * 5 + twistOffset;
        out.addScaledVector(normal, Math.cos(braidAngle) * radialOffset);
        out.addScaledVector(binormal, Math.sin(braidAngle) * radialOffset);
    }

    return out;
}

const FIBER_VERTEX = /* glsl */ `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const FIBER_FRAGMENT = /* glsl */ `
    uniform float uTime;
    uniform float uSpeed;
    uniform float uOffset;
    uniform float uEnergy;
    uniform vec3 uColorBase;
    uniform vec3 uColorGlow;
    uniform vec3 uColorHead;
    varying vec2 vUv;

    void main() {
        float flow = fract(vUv.x * 2.0 - uTime * uSpeed + uOffset);
        float tail = smoothstep(0.32, 0.94, flow) * smoothstep(1.0, 0.96, flow);
        float head = pow(smoothstep(0.82, 0.975, flow), 4.0) * smoothstep(1.0, 0.975, flow);

        float flow2 = fract(vUv.x * 3.0 - uTime * (uSpeed * 0.65) + uOffset + 0.5);
        float trail2 = smoothstep(0.55, 0.95, flow2) * smoothstep(1.0, 0.97, flow2) * 0.45;

        float brightness = tail + trail2 + head * (1.2 + uEnergy * 0.9);
        vec3 col = mix(uColorBase, uColorGlow, clamp(tail * 1.15 + trail2, 0.0, 1.0));
        col = mix(col, uColorHead, clamp(head * (1.0 + uEnergy * 0.45), 0.0, 1.0));

        float alpha = clamp(0.14 + brightness * (0.78 + uEnergy * 0.25), 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
    }
`;

const RIBBON_RIB_VERTEX = /* glsl */ `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const RIBBON_RIB_FRAGMENT = /* glsl */ `
    uniform float uTime;
    uniform float uEnergy;
    varying vec2 vUv;

    void main() {
        float scan = fract(vUv.x * 6.0 - uTime * 0.18);
        float gleam = smoothstep(0.76, 0.95, scan) * smoothstep(1.0, 0.96, scan);
        vec3 base = vec3(0.16, 0.18, 0.21);
        vec3 accent = vec3(0.463, 0.992, 0.059);
        vec3 col = mix(base, accent, gleam * (0.55 + uEnergy * 0.4));
        float alpha = 0.24 + gleam * 0.58;
        gl_FragColor = vec4(col, alpha);
    }
`;

/**
 * Full-viewport unbounded Kinetic Optical Flow Ribbon.
 * Lives across the full screen so scrolling zooms the sculpture dramatically toward
 * the viewer and glides it to center without any rectangular canvas crop edge.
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
                // Desktop: anchored cleanly in the right hero column, zooms toward screen center
                return { baseZ: 9.2, baseX: Math.min(2.35, aspect * 1.38), baseY: -0.05, baseScale: 1.0, zoomZ: 2.85, zoomScaleAdd: 0.42 };
            }
            if (aspect >= 0.85) {
                // Tablet: centered in the lower half below CTAs
                return { baseZ: 10.6, baseX: 0, baseY: -1.4, baseScale: 0.95, zoomZ: 2.85, zoomScaleAdd: 0.42 };
            }
            // Mobile portrait: compact initial state, bigger dramatic zoom on scroll
            return { baseZ: 13.8, baseX: 0, baseY: -2.4, baseScale: 0.62, zoomZ: 5.2, zoomScaleAdd: 1.05 };
        };

        const initW = container.clientWidth || window.innerWidth;
        const initH = container.clientHeight || window.innerHeight;
        let layout = getLayoutMetrics(initW, initH);

        const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 100);
        camera.position.set(0, 0.25, layout.baseZ);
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
        renderer.toneMappingExposure = 1.18;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.style.pointerEvents = "none";
        container.appendChild(renderer.domElement);

        const envTarget = buildStudioEnvironment(renderer);
        scene.environment = envTarget.texture;

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
        keyLight.position.set(4, 6, 5);
        scene.add(keyLight);

        const rimLight = new THREE.PointLight(0x76fd0f, 3.2, 10, 1.5);
        rimLight.position.set(layout.baseX, layout.baseY + 0.6, 2.2);
        scene.add(rimLight);

        const world = new THREE.Group();
        const baseRotX = 0.42;
        const baseRotY = -0.3;
        world.rotation.set(baseRotX, baseRotY, 0.18);
        world.position.set(layout.baseX, layout.baseY, 0);
        world.scale.setScalar(layout.baseScale);
        scene.add(world);

        // Spine & core
        const spineSamples = 180;
        const spinePoints: THREE.Vector3[] = [];
        for (let i = 0; i < spineSamples; i++) {
            spinePoints.push(createKnotPoint(i / spineSamples, new THREE.Vector3()));
        }
        const spineCurve = new THREE.CatmullRomCurve3(spinePoints, true, "centripetal");

        const coreGeo = new THREE.TubeGeometry(spineCurve, 220, 0.21, 20, true);
        const coreMat = new THREE.MeshPhysicalMaterial({
            color: 0x0e1015,
            metalness: 0.94,
            roughness: 0.15,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1,
            reflectivity: 1.0,
        });
        world.add(new THREE.Mesh(coreGeo, coreMat));

        const ribGeo = new THREE.TubeGeometry(spineCurve, 200, 0.275, 16, true);
        const ribMat = new THREE.ShaderMaterial({
            vertexShader: RIBBON_RIB_VERTEX,
            fragmentShader: RIBBON_RIB_FRAGMENT,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            uniforms: {
                uTime: { value: 0 },
                uEnergy: { value: 0 },
            },
        });
        world.add(new THREE.Mesh(ribGeo, ribMat));

        const fiberConfigs = [
            { radius: 0.305, twist: 0, tubeR: 0.022, speed: 0.22, offset: 0.0, glow: 0x76fd0f, head: 0xf4ffe8 },
            { radius: 0.305, twist: (Math.PI * 2) / 5, tubeR: 0.014, speed: 0.19, offset: 0.38, glow: 0xd4d4d8, head: 0xffffff },
            { radius: 0.315, twist: (Math.PI * 4) / 5, tubeR: 0.02, speed: 0.27, offset: 0.72, glow: 0x76fd0f, head: 0xeaffd0 },
            { radius: 0.305, twist: (Math.PI * 6) / 5, tubeR: 0.013, speed: 0.17, offset: 0.19, glow: 0xa1a1aa, head: 0xf4f4f5 },
            { radius: 0.32, twist: (Math.PI * 8) / 5, tubeR: 0.018, speed: 0.25, offset: 0.56, glow: 0x76fd0f, head: 0xffffff },
        ];

        const fiberMats: THREE.ShaderMaterial[] = [];
        fiberConfigs.forEach((cfg) => {
            const pts: THREE.Vector3[] = [];
            for (let i = 0; i < 200; i++) {
                pts.push(createKnotPoint(i / 200, new THREE.Vector3(), cfg.radius, cfg.twist));
            }
            const curve = new THREE.CatmullRomCurve3(pts, true, "centripetal");
            const geo = new THREE.TubeGeometry(curve, 220, cfg.tubeR, 8, true);
            const mat = new THREE.ShaderMaterial({
                vertexShader: FIBER_VERTEX,
                fragmentShader: FIBER_FRAGMENT,
                transparent: true,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                uniforms: {
                    uTime: { value: 0 },
                    uSpeed: { value: cfg.speed },
                    uOffset: { value: cfg.offset },
                    uEnergy: { value: 0 },
                    uColorBase: { value: new THREE.Color(0x16191f) },
                    uColorGlow: { value: new THREE.Color(cfg.glow) },
                    uColorHead: { value: new THREE.Color(cfg.head) },
                },
            });
            fiberMats.push(mat);
            world.add(new THREE.Mesh(geo, mat));
        });

        const moteCount = 86;
        const motePos = new Float32Array(moteCount * 3);
        const moteBase = new Float32Array(moteCount * 3);
        const motePhase = new Float32Array(moteCount);
        const tempMote = new THREE.Vector3();

        for (let i = 0; i < moteCount; i++) {
            createKnotPoint(i / moteCount, tempMote, 0.45 + Math.random() * 0.72, Math.random() * Math.PI * 2);
            motePos[i * 3] = tempMote.x;
            motePos[i * 3 + 1] = tempMote.y;
            motePos[i * 3 + 2] = tempMote.z;
            moteBase[i * 3] = tempMote.x;
            moteBase[i * 3 + 1] = tempMote.y;
            moteBase[i * 3 + 2] = tempMote.z;
            motePhase[i] = Math.random() * Math.PI * 2;
        }
        const moteGeo = new THREE.BufferGeometry();
        moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
        const moteMat = new THREE.PointsMaterial({
            color: 0x76fd0f,
            size: 0.04,
            transparent: true,
            opacity: 0.55,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
        world.add(new THREE.Points(moteGeo, moteMat));

        const haloRing = new THREE.Mesh(
            new THREE.TorusGeometry(2.58, 0.008, 8, 128),
            new THREE.MeshBasicMaterial({
                color: 0x525866,
                transparent: true,
                opacity: 0.35,
            })
        );
        haloRing.rotation.x = Math.PI / 2.2;
        haloRing.rotation.y = 0.25;
        world.add(haloRing);

        // Pointer reactivity attached to window so canvas stays pointer-events: none
        let isDragging = false;
        let dragMoved = false;
        let dragLastX = 0;
        let dragLastY = 0;
        const dragVel = { x: 0, y: 0 };
        const dragOffset = { x: 0, y: 0 };
        const pointerTilt = { x: 0, y: 0 };
        let lastMoveX = 0;
        let lastMoveY = 0;
        let energy = 0;
        let flowTime = 0;

        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

        const isInteractiveTarget = (target: EventTarget | null) =>
            target instanceof Element && Boolean(target.closest("a, button, input, select, textarea"));

        const handlePointerMove = (e: PointerEvent) => {
            if (canHover) {
                const nx = e.clientX / window.innerWidth - 0.5;
                const ny = e.clientY / window.innerHeight - 0.5;
                pointerTilt.y = nx * 0.42;
                pointerTilt.x = ny * 0.3;

                const speed = Math.hypot(e.clientX - lastMoveX, e.clientY - lastMoveY);
                lastMoveX = e.clientX;
                lastMoveY = e.clientY;
                if (speed > 2) {
                    energy = Math.min(energy + speed * 0.0028, 0.85);
                }
            }

            if (isDragging) {
                const dx = e.clientX - dragLastX;
                const dy = e.clientY - dragLastY;
                if (Math.hypot(dx, dy) > 2) dragMoved = true;
                dragLastX = e.clientX;
                dragLastY = e.clientY;
                dragVel.y = dx * 0.008;
                dragVel.x = dy * 0.006;
                dragOffset.y += dragVel.y;
                dragOffset.x = Math.max(-1.0, Math.min(1.0, dragOffset.x + dragVel.x));
                energy = Math.min(energy + Math.hypot(dx, dy) * 0.01, 1.0);
            }
        };

        const handlePointerDown = (e: PointerEvent) => {
            const scrollP = scrollRef?.current ?? 0;
            if (scrollP > 0.6 || isInteractiveTarget(e.target)) return;
            isDragging = true;
            dragMoved = false;
            dragLastX = e.clientX;
            dragLastY = e.clientY;
            dragVel.x = 0;
            dragVel.y = 0;
        };

        const handlePointerUp = () => {
            if (!isDragging) return;
            isDragging = false;
            if (!dragMoved) {
                energy = 1.0;
                dragVel.y += 0.045;
            }
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        window.addEventListener("pointerdown", handlePointerDown, { passive: true });
        window.addEventListener("pointerup", handlePointerUp, { passive: true });

        const handleResize = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            layout = getLayoutMetrics(w, h);
            camera.aspect = w / Math.max(h, 1);
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        };
        window.addEventListener("resize", handleResize);

        const handleContextLost = (event: Event) => {
            event.preventDefault();
            stopLoop();
            onContextLost?.();
        };
        renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

        let rafId = 0;
        let isPageVisible = !document.hidden;
        let lastTime = performance.now();
        let elapsed = 0;

        const renderFrame = (now: number) => {
            const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
            lastTime = now;
            elapsed += dt;

            const scrollP = Math.max(0, Math.min(1, scrollRef?.current ?? 0));

            // Skip heavy GPU work once Hero has faded past viewport
            if (scrollP >= 0.995) {
                rafId = requestAnimationFrame(renderFrame);
                return;
            }

            energy *= Math.pow(0.18, dt);
            const combinedEnergy = Math.min(1.35, energy + scrollP * 1.1);

            flowTime += dt * (1.0 + combinedEnergy * 2.3);
            ribMat.uniforms.uTime.value = flowTime;
            ribMat.uniforms.uEnergy.value = combinedEnergy;
            for (const mat of fiberMats) {
                mat.uniforms.uTime.value = flowTime;
                mat.uniforms.uEnergy.value = combinedEnergy;
            }

            if (!isDragging) {
                dragOffset.y += dragVel.y;
                dragOffset.x = Math.max(-1.0, Math.min(1.0, dragOffset.x + dragVel.x));
                dragVel.y *= Math.pow(0.12, dt);
                dragVel.x *= Math.pow(0.12, dt);
                dragOffset.x *= Math.pow(0.45, dt);
            }

            // Smoothly glide from Hero column into screen center as it zooms toward viewer
            const easedScroll = 1 - Math.pow(1 - scrollP, 2);
            const currentX = layout.baseX * (1 - easedScroll * 0.95);
            const currentY = layout.baseY * (1 - easedScroll * 0.95) + Math.sin(elapsed * 0.9) * 0.12;
            world.position.set(currentX, currentY, 0);
            rimLight.position.set(currentX, currentY + 0.6, 2.2);

            const spin = elapsed * 0.22;
            const targetY = baseRotY + pointerTilt.y + dragOffset.y + spin + scrollP * 2.1;
            const targetX = baseRotX + pointerTilt.x + dragOffset.x + Math.sin(elapsed * 0.38) * 0.12 + scrollP * 0.62;
            world.rotation.y += (targetY - world.rotation.y) * Math.min(dt * 6, 1);
            world.rotation.x += (targetX - world.rotation.x) * Math.min(dt * 6, 1);

            // Dramatic unbounded scroll zoom straight across full screen
            camera.position.z = layout.baseZ - scrollP * layout.zoomZ;
            camera.position.y = 0.25 - scrollP * 0.15;
            camera.lookAt(0, 0, 0);

            const zoomScale = layout.baseScale * (1.0 + Math.sin(elapsed * 1.4) * 0.022 + energy * 0.04 + scrollP * layout.zoomScaleAdd);
            world.scale.setScalar(zoomScale);
            haloRing.rotation.z += dt * (0.14 + combinedEnergy * 0.55);
            rimLight.intensity = 2.6 + Math.sin(elapsed * 2.1) * 0.6 + combinedEnergy * 3.8;

            const posAttr = moteGeo.getAttribute("position") as THREE.BufferAttribute;
            for (let i = 0; i < moteCount; i++) {
                const ph = motePhase[i];
                posAttr.setXYZ(
                    i,
                    moteBase[i * 3] + Math.sin(elapsed * 0.6 + ph) * 0.08,
                    moteBase[i * 3 + 1] + Math.cos(elapsed * 0.72 + ph) * 0.1,
                    moteBase[i * 3 + 2] + Math.sin(elapsed * 0.5 + ph * 1.3) * 0.08
                );
            }
            posAttr.needsUpdate = true;

            renderer.render(scene, camera);
            rafId = requestAnimationFrame(renderFrame);
        };

        const startLoop = () => {
            if (rafId !== 0 || !isPageVisible) return;
            lastTime = performance.now();
            rafId = requestAnimationFrame(renderFrame);
        };

        const stopLoop = () => {
            if (rafId === 0) return;
            cancelAnimationFrame(rafId);
            rafId = 0;
        };

        const handleVisibilityChange = () => {
            isPageVisible = !document.hidden;
            if (isPageVisible) startLoop();
            else stopLoop();
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);

        startLoop();

        return () => {
            stopLoop();
            window.removeEventListener("resize", handleResize);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("pointerup", handlePointerUp);
            renderer.domElement.removeEventListener("webglcontextlost", handleContextLost, false);
            disposeScene(scene);
            envTarget.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [scrollRef, onContextLost]);

    return <div ref={containerRef} className="w-full h-full pointer-events-none" aria-hidden="true" />;
}
