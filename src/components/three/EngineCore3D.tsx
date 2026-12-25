"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { disposeScene } from "@/lib/webgl";

interface EngineCore3DProps {
    progressRef: React.RefObject<number>;
    onContextLost?: () => void;
}

/**
 * Scroll-synced procedural 3D automation core.
 * Reads scroll progress from a mutable ref inside requestAnimationFrame
 * so scroll scrubbing causes zero React re-renders.
 */
export default function EngineCore3D({ progressRef, onContextLost }: EngineCore3DProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const maxDpr = Math.min(window.devicePixelRatio || 1, 2);

        const scene = new THREE.Scene();

        const width = container.clientWidth || 180;
        const height = container.clientHeight || 180;

        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
        camera.position.set(0, 0, 5.2);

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
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.appendChild(renderer.domElement);

        // Lighting
        const hemi = new THREE.HemisphereLight(0xe4e4e7, 0x0a0b0e, 0.85);
        scene.add(hemi);

        const key = new THREE.DirectionalLight(0xffffff, 2.0);
        key.position.set(3, 4, 4);
        scene.add(key);

        const fill = new THREE.PointLight(0x76fd0f, 2.4, 5, 2);
        fill.position.set(0, 0, 1.5);
        scene.add(fill);

        const root = new THREE.Group();
        scene.add(root);

        // Outer metallic ring
        const outerRingGeo = new THREE.TorusGeometry(1.52, 0.032, 12, 64);
        const outerRingMat = new THREE.MeshStandardMaterial({
            color: 0x3f444d,
            metalness: 0.8,
            roughness: 0.3,
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        root.add(outerRing);

        // Mid glowing accent ring
        const midRingGeo = new THREE.TorusGeometry(1.18, 0.022, 12, 64);
        const midRingMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.55,
        });
        const midRing = new THREE.Mesh(midRingGeo, midRingMat);
        root.add(midRing);

        // Wireframe cage octahedron
        const cageGeo = new THREE.OctahedronGeometry(0.95, 0);
        const cageEdges = new THREE.LineSegments(
            new THREE.EdgesGeometry(cageGeo),
            new THREE.LineBasicMaterial({ color: 0x76fd0f, transparent: true, opacity: 0.65 })
        );
        root.add(cageEdges);

        // Solid inner matte graphite core
        const solidCore = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.62, 0),
            new THREE.MeshStandardMaterial({
                color: 0x16181d,
                metalness: 0.82,
                roughness: 0.28,
            })
        );
        root.add(solidCore);

        // Emissive center seed
        const seedMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.85,
        });
        const seed = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), seedMat);
        root.add(seed);

        const resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;
            const w = Math.max(entry.contentRect.width, 1);
            const h = Math.max(entry.contentRect.height, 1);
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
        let spin = 0;

        const renderFrame = (now: number) => {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            const p = Math.max(0, Math.min(1, progressRef.current ?? 0));
            spin += dt * (0.45 + p * 1.45);

            // Dramatic scroll-driven camera dolly pushing closer as the pipeline locks in
            camera.position.z = 6.8 - p * 2.15;
            camera.position.y = 0.25 - p * 0.25;
            camera.lookAt(0, 0, 0);

            // Outer & mid rings sweep dramatically with scroll progress
            outerRing.rotation.x = 0.5 + p * Math.PI * 1.65 + spin * 0.22;
            outerRing.rotation.y = spin * 0.35 + p * 0.9;
            outerRing.scale.setScalar(0.92 + p * 0.24);

            midRing.rotation.x = -0.65 - p * Math.PI * 1.35;
            midRing.rotation.y = -spin * 0.72;
            midRingMat.opacity = 0.32 + p * 0.68;

            // Inner wireframe expands boldly as pipeline activates
            const cageScale = 0.88 + p * 0.34;
            cageEdges.scale.setScalar(cageScale);
            cageEdges.rotation.y = spin * 0.85 + p * Math.PI * 1.4;
            cageEdges.rotation.z = spin * 0.32;

            solidCore.rotation.y = -spin * 0.65 - p * Math.PI * 1.25;
            solidCore.rotation.x = spin * 0.45;

            seed.scale.setScalar(0.82 + p * 0.62 + Math.sin(spin * 2.6) * 0.08);
            fill.intensity = 1.6 + p * 3.6;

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
