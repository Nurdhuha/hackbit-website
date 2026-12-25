"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { disposeScene } from "@/lib/webgl";

export type HeroFlowMode = "manual" | "automated";

interface HeroAutomationSceneProps {
    modeRef?: React.RefObject<HeroFlowMode>;
    onContextLost?: () => void;
}

interface PacketState {
    curveIndex: number;
    t: number;
    speed: number;
}

/**
 * Procedural obsidian & #76fd0f automation node topology:
 * 3 input nodes -> curved spline pipelines -> central routing hub -> 3 output nodes
 * with instanced data packets, damped pointer parallax, offscreen pausing,
 * and smooth Manual vs Automated mode transitions via modeRef.
 */
export default function HeroAutomationScene({ modeRef, onContextLost }: HeroAutomationSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const isMobile = window.innerWidth < 768;
        const maxDpr = isMobile ? 1 : 1.5;

        const scene = new THREE.Scene();

        const width = container.clientWidth || 480;
        const height = container.clientHeight || 360;

        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
        camera.position.set(0, 1.35, 9.6);
        camera.lookAt(0, 0, 0);

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: !isMobile,
                powerPreference: "high-performance",
            });
        } catch {
            onContextLost?.();
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        renderer.setSize(width, height, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.appendChild(renderer.domElement);

        // Lighting: disciplined monochrome studio + single green hub fill
        const hemiLight = new THREE.HemisphereLight(0xd4d4d8, 0x090a0d, 0.9);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
        keyLight.position.set(4.5, 6, 5);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xa1a1aa, 1.2);
        rimLight.position.set(-5, 2.5, -4);
        scene.add(rimLight);

        const hubGlowLight = new THREE.PointLight(0x76fd0f, 3.2, 6.5, 2);
        hubGlowLight.position.set(0, 0.15, 0.4);
        scene.add(hubGlowLight);

        // World group tilted slightly for architectural depth
        const world = new THREE.Group();
        world.rotation.x = 0.08;
        world.rotation.y = -0.14;
        scene.add(world);

        // Shared materials
        const graphiteMat = new THREE.MeshStandardMaterial({
            color: 0x181a1f,
            metalness: 0.72,
            roughness: 0.34,
        });

        const darkCoreMat = new THREE.MeshStandardMaterial({
            color: 0x0f1115,
            metalness: 0.85,
            roughness: 0.25,
        });

        const greenAccentMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
        });

        const greenWireMat = new THREE.LineBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.45,
        });

        const subtleWireMat = new THREE.LineBasicMaterial({
            color: 0x3f444d,
            transparent: true,
            opacity: 0.55,
        });

        const pipeShellMat = new THREE.MeshStandardMaterial({
            color: 0x252830,
            metalness: 0.65,
            roughness: 0.42,
            transparent: true,
            opacity: 0.88,
        });

        const pipeInnerMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
            transparent: true,
            opacity: 0.28,
        });

        // Grounding telemetry rings beneath central hub
        const ringOuterGeo = new THREE.RingGeometry(2.35, 2.38, 64);
        const ringOuterMat = new THREE.MeshBasicMaterial({
            color: 0x272a30,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.65,
        });
        const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
        ringOuter.rotation.x = -Math.PI / 2;
        ringOuter.position.y = -1.65;
        world.add(ringOuter);

        const ringInnerGeo = new THREE.RingGeometry(1.42, 1.445, 64);
        const ringInnerMat = new THREE.MeshBasicMaterial({
            color: 0x76fd0f,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.25,
        });
        const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
        ringInner.rotation.x = -Math.PI / 2;
        ringInner.position.y = -1.64;
        world.add(ringInner);

        // Central Orchestrator Hub
        const hubGroup = new THREE.Group();
        world.add(hubGroup);

        const hubOuterGeo = new RoundedBoxGeometry(1.52, 1.52, 1.52, 4, 0.16);
        const hubOuterMesh = new THREE.Mesh(hubOuterGeo, darkCoreMat);
        hubGroup.add(hubOuterMesh);

        const hubEdges = new THREE.LineSegments(new THREE.EdgesGeometry(hubOuterGeo), subtleWireMat);
        hubEdges.scale.setScalar(1.01);
        hubGroup.add(hubEdges);

        const hubRingGeo = new THREE.TorusGeometry(1.02, 0.022, 12, 64);
        const hubRing = new THREE.Mesh(hubRingGeo, greenAccentMat);
        hubRing.rotation.x = Math.PI / 2.6;
        hubGroup.add(hubRing);

        const hubRing2Geo = new THREE.TorusGeometry(1.22, 0.012, 10, 64);
        const hubRing2Mat = new THREE.MeshBasicMaterial({
            color: 0x52525b,
            transparent: true,
            opacity: 0.7,
        });
        const hubRing2 = new THREE.Mesh(hubRing2Geo, hubRing2Mat);
        hubRing2.rotation.y = Math.PI / 3;
        hubRing2.rotation.x = -Math.PI / 4;
        hubGroup.add(hubRing2);

        const coreGeo = new THREE.OctahedronGeometry(0.46, 0);
        const coreWireMat = new THREE.MeshBasicMaterial({ color: 0x76fd0f, wireframe: true });
        const coreMesh = new THREE.Mesh(coreGeo, coreWireMat);
        hubGroup.add(coreMesh);

        const innerSeed = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.19, 0),
            greenAccentMat
        );
        hubGroup.add(innerSeed);

        // Input and Output Node definitions
        const inputPositions = [
            new THREE.Vector3(-3.25, 1.15, -0.35),
            new THREE.Vector3(-3.45, 0.0, 0.45),
            new THREE.Vector3(-3.25, -1.15, -0.25),
        ];

        const outputPositions = [
            new THREE.Vector3(3.25, 1.15, -0.25),
            new THREE.Vector3(3.45, 0.0, 0.45),
            new THREE.Vector3(3.25, -1.15, -0.35),
        ];

        const nodeBoxGeo = new RoundedBoxGeometry(0.76, 0.76, 0.76, 3, 0.1);
        const nodeEdgeGeo = new THREE.EdgesGeometry(nodeBoxGeo);
        const nodeDotGeo = new THREE.SphereGeometry(0.085, 12, 12);

        const nodeGroups: THREE.Group[] = [];

        const buildSatelliteNode = (pos: THREE.Vector3, isInput: boolean) => {
            const g = new THREE.Group();
            g.position.copy(pos);

            const body = new THREE.Mesh(nodeBoxGeo, graphiteMat);
            g.add(body);

            const edges = new THREE.LineSegments(nodeEdgeGeo, isInput ? subtleWireMat : greenWireMat);
            edges.scale.setScalar(1.015);
            g.add(edges);

            const indicator = new THREE.Mesh(nodeDotGeo, greenAccentMat);
            indicator.position.set(isInput ? 0.39 : -0.39, 0, 0);
            g.add(indicator);

            world.add(g);
            nodeGroups.push(g);
        };

        inputPositions.forEach((p) => buildSatelliteNode(p, true));
        outputPositions.forEach((p) => buildSatelliteNode(p, false));

        // Curved spline pipelines connecting nodes through central hub
        const curves: THREE.CatmullRomCurve3[] = [];

        for (const p of inputPositions) {
            const mid1 = new THREE.Vector3(p.x * 0.55, p.y * 0.85, p.z * 0.65);
            const mid2 = new THREE.Vector3(-1.15, p.y * 0.18, p.z * 0.25);
            const end = new THREE.Vector3(-0.76, 0, 0);
            curves.push(new THREE.CatmullRomCurve3([p.clone().add(new THREE.Vector3(0.38, 0, 0)), mid1, mid2, end]));
        }

        for (const p of outputPositions) {
            const start = new THREE.Vector3(0.76, 0, 0);
            const mid1 = new THREE.Vector3(1.15, p.y * 0.18, p.z * 0.25);
            const mid2 = new THREE.Vector3(p.x * 0.55, p.y * 0.85, p.z * 0.65);
            curves.push(new THREE.CatmullRomCurve3([start, mid1, mid2, p.clone().add(new THREE.Vector3(-0.38, 0, 0))]));
        }

        for (const curve of curves) {
            const outerTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.032, 8, false), pipeShellMat);
            const innerTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.011, 6, false), pipeInnerMat);
            world.add(outerTube);
            world.add(innerTube);
        }

        // Instanced data packets flowing along curves (1 draw call)
        const packetsPerCurve = 3;
        const packetCount = curves.length * packetsPerCurve;
        const packetGeo = new THREE.SphereGeometry(0.068, 10, 10);
        const packetMat = new THREE.MeshBasicMaterial({ color: 0x76fd0f });
        const packetMesh = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
        packetMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        world.add(packetMesh);

        const packetStates: PacketState[] = [];
        for (let ci = 0; ci < curves.length; ci++) {
            for (let pi = 0; pi < packetsPerCurve; pi++) {
                packetStates.push({
                    curveIndex: ci,
                    t: pi / packetsPerCurve + (ci % 2) * 0.12,
                    speed: 0.24 + (ci % 3) * 0.045,
                });
            }
        }

        const dummy = new THREE.Object3D();
        const tempPos = new THREE.Vector3();

        // Reusable color objects for smooth zero-allocation Manual <-> Automated lerping
        const colorAuto = new THREE.Color(0x76fd0f);
        const colorManual = new THREE.Color(0xf59e0b);
        const activeColor = colorAuto.clone();
        let modeBlend = 1; // 1 = automated, 0 = manual

        // Pointer parallax state (fine pointers only)
        const targetRot = { x: 0.08, y: -0.14 };
        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

        const handlePointerMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            targetRot.y = -0.14 + nx * 0.22;
            targetRot.x = 0.08 + ny * 0.16;
        };

        if (canHover) {
            window.addEventListener("pointermove", handlePointerMove, { passive: true });
        }

        // ResizeObserver for container-bound layout stability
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

        // WebGL context loss safety
        const handleContextLost = (event: Event) => {
            event.preventDefault();
            stopLoop();
            onContextLost?.();
        };
        renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

        // Pause loop offscreen or when tab is hidden
        let rafId = 0;
        let isVisible = true;
        let isPageVisible = !document.hidden;
        let lastTime = performance.now();
        let elapsed = 0;

        const renderFrame = (now: number) => {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            elapsed += dt;

            // Smooth mode transition (1 = automated, 0 = manual)
            const targetBlend = modeRef?.current === "manual" ? 0 : 1;
            modeBlend += (targetBlend - modeBlend) * Math.min(dt * 5.0, 1);

            activeColor.copy(colorManual).lerp(colorAuto, modeBlend);
            greenAccentMat.color.copy(activeColor);
            greenWireMat.color.copy(activeColor);
            greenWireMat.opacity = 0.22 + modeBlend * 0.34;
            coreWireMat.color.copy(activeColor);
            pipeInnerMat.color.copy(activeColor);
            pipeInnerMat.opacity = 0.14 + modeBlend * 0.24;
            ringInnerMat.color.copy(activeColor);
            ringInnerMat.opacity = 0.12 + modeBlend * 0.2;
            packetMat.color.copy(activeColor);
            hubGlowLight.color.copy(activeColor);
            hubGlowLight.intensity = 1.4 + modeBlend * 2.2;

            const speedFactor = 0.38 + modeBlend * 0.62;

            // Damped pointer parallax
            world.rotation.y += (targetRot.y - world.rotation.y) * Math.min(dt * 4.5, 1);
            world.rotation.x += (targetRot.x - world.rotation.x) * Math.min(dt * 4.5, 1);
            world.position.y = Math.sin(elapsed * 0.9) * 0.12;

            // Hub rotations accelerate in automated mode
            hubRing.rotation.z += dt * (0.2 + modeBlend * 0.45);
            hubRing2.rotation.z -= dt * (0.14 + modeBlend * 0.25);
            coreMesh.rotation.y += dt * (0.25 + modeBlend * 0.55);
            coreMesh.rotation.x += dt * (0.12 + modeBlend * 0.25);
            innerSeed.rotation.y -= dt * (0.4 + modeBlend * 0.8);

            // Subtle satellite drift (slightly less synchronized in manual mode)
            const driftAmp = 0.12 - modeBlend * 0.05;
            for (let i = 0; i < nodeGroups.length; i++) {
                const g = nodeGroups[i];
                const baseY = i < 3 ? inputPositions[i].y : outputPositions[i - 3].y;
                g.position.y = baseY + Math.sin(elapsed * (1.1 + (1 - modeBlend) * 0.5) + i * 0.9) * driftAmp;
            }

            // Advance instanced packets along curves
            for (let i = 0; i < packetStates.length; i++) {
                const state = packetStates[i];
                state.t = (state.t + dt * state.speed * speedFactor) % 1;
                curves[state.curveIndex].getPointAt(state.t, tempPos);
                const edgeFade = Math.sin(state.t * Math.PI);
                const scale = (0.45 + modeBlend * 0.15) + edgeFade * (0.55 + modeBlend * 0.25);
                dummy.position.copy(tempPos);
                dummy.scale.setScalar(scale);
                dummy.updateMatrix();
                packetMesh.setMatrixAt(i, dummy.matrix);
            }
            packetMesh.instanceMatrix.needsUpdate = true;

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
            if (canHover) {
                window.removeEventListener("pointermove", handlePointerMove);
            }
            renderer.domElement.removeEventListener("webglcontextlost", handleContextLost, false);
            disposeScene(scene);
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [modeRef, onContextLost]);

    return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
}
