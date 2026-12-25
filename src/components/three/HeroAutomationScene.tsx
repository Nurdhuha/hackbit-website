"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { disposeScene } from "@/lib/webgl";

interface HeroAutomationSceneProps {
    onContextLost?: () => void;
}

interface PacketState {
    curveIndex: number;
    t: number;
    speed: number;
}

/**
 * Interactive frameless Three.js automation cube cluster:
 * - Sculpted larger cubes framed tightly inside responsive camera bounds (zero crop)
 * - Cascading Input -> Hub -> Output living wave
 * - Triple tourbillon orbital rings + drifting ambient micro-particles (1 draw call)
 * - Raycast hover highlights cube edges, flashes indicator, speeds connected lane
 * - Click/tap kinetic spin surge & glow boost + pointer drag-to-orbit with spring damping
 */
export default function HeroAutomationScene({ onContextLost }: HeroAutomationSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const isMobile = window.innerWidth < 768;
        const maxDpr = isMobile ? 1 : 1.5;

        const scene = new THREE.Scene();

        const width = container.clientWidth || 560;
        const height = container.clientHeight || 420;

        // Tuned Z distance keeps larger cubes bold and filling the frame without clipping
        const getResponsiveCameraZ = (aspect: number) =>
            aspect < 1.15 ? 11.6 : aspect < 1.38 ? 10.3 : aspect < 1.6 ? 9.5 : 9.0;

        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
        camera.position.set(0, 0.95, getResponsiveCameraZ(width / height));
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
        renderer.toneMappingExposure = 1.2;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.style.touchAction = "pan-y";
        renderer.domElement.style.userSelect = "none";
        container.appendChild(renderer.domElement);

        // Studio lighting to sculpt graphite bevels
        scene.add(new THREE.HemisphereLight(0xf4f4f5, 0x0a0b0e, 1.1));

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.9);
        keyLight.position.set(5, 6.5, 5.5);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.9);
        rimLight.position.set(-5.5, 2.4, -4);
        scene.add(rimLight);

        const underRim = new THREE.DirectionalLight(0x76fd0f, 0.65);
        underRim.position.set(0, -5, 2);
        scene.add(underRim);

        const hubGlowLight = new THREE.PointLight(0x76fd0f, 3.8, 9, 1.7);
        hubGlowLight.position.set(0, 0.15, 0.6);
        scene.add(hubGlowLight);

        const world = new THREE.Group();
        const baseRotX = 0.12;
        const baseRotY = -0.14;
        world.rotation.set(baseRotX, baseRotY, 0);
        scene.add(world);

        // Shared materials
        const graphiteMat = new THREE.MeshStandardMaterial({
            color: 0x1e2128,
            metalness: 0.78,
            roughness: 0.25,
        });

        const darkCoreMat = new THREE.MeshStandardMaterial({
            color: 0x12141a,
            metalness: 0.88,
            roughness: 0.2,
        });

        const greenAccentMat = new THREE.MeshBasicMaterial({ color: 0x76fd0f });
        const subtleWireColor = new THREE.Color(0x525866);
        const brightWireColor = new THREE.Color(0x76fd0f);
        const whiteFlashColor = new THREE.Color(0xffffff);

        const pipeShellMat = new THREE.MeshStandardMaterial({
            color: 0x2a2e38,
            metalness: 0.72,
            roughness: 0.36,
            transparent: true,
            opacity: 0.9,
        });

        // Subtle drifting ambient micro-particles for spatial depth (1 draw call)
        const particleCount = isMobile ? 28 : 48;
        const particlePositions = new Float32Array(particleCount * 3);
        const particleBaseY = new Float32Array(particleCount);
        const particlePhase = new Float32Array(particleCount);
        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = 1.8 + Math.random() * 2.8;
            particlePositions[i * 3] = Math.cos(angle) * radius;
            const y = (Math.random() - 0.5) * 3.4;
            particlePositions[i * 3 + 1] = y;
            particleBaseY[i] = y;
            particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 2.6;
            particlePhase[i] = Math.random() * Math.PI * 2;
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
        const particleMat = new THREE.PointsMaterial({
            color: 0x76fd0f,
            size: 0.045,
            transparent: true,
            opacity: 0.42,
            depthWrite: false,
        });
        const ambientParticles = new THREE.Points(particleGeo, particleMat);
        world.add(ambientParticles);

        // Grounding halo rings beneath cluster
        const ringOuter = new THREE.Mesh(
            new THREE.RingGeometry(2.35, 2.375, 72),
            new THREE.MeshBasicMaterial({
                color: 0x3f444d,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.42,
            })
        );
        ringOuter.rotation.x = -Math.PI / 2;
        ringOuter.position.y = -1.72;
        world.add(ringOuter);

        const ringInner = new THREE.Mesh(
            new THREE.RingGeometry(1.38, 1.405, 72),
            new THREE.MeshBasicMaterial({
                color: 0x76fd0f,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.34,
            })
        );
        ringInner.rotation.x = -Math.PI / 2;
        ringInner.position.y = -1.71;
        world.add(ringInner);

        // Central Orchestrator Hub (interactive index = -1)
        const hubGroup = new THREE.Group();
        world.add(hubGroup);

        const hubOuterGeo = new RoundedBoxGeometry(1.92, 1.92, 1.92, 4, 0.2);
        const hubOuterMesh = new THREE.Mesh(hubOuterGeo, darkCoreMat);
        hubOuterMesh.userData = { nodeIndex: -1 };
        hubGroup.add(hubOuterMesh);

        const hubEdgeMat = new THREE.LineBasicMaterial({
            color: 0x5f6675,
            transparent: true,
            opacity: 0.8,
        });
        const hubEdges = new THREE.LineSegments(new THREE.EdgesGeometry(hubOuterGeo), hubEdgeMat);
        hubEdges.scale.setScalar(1.012);
        hubGroup.add(hubEdges);

        // Triple tourbillon-style orbital rings around the hub
        const hubRing1 = new THREE.Mesh(
            new THREE.TorusGeometry(1.34, 0.024, 12, 72),
            greenAccentMat
        );
        hubRing1.rotation.x = Math.PI / 2.55;
        hubGroup.add(hubRing1);

        const hubRing2 = new THREE.Mesh(
            new THREE.TorusGeometry(1.56, 0.013, 10, 72),
            new THREE.MeshBasicMaterial({
                color: 0x71717a,
                transparent: true,
                opacity: 0.65,
            })
        );
        hubRing2.rotation.y = Math.PI / 3;
        hubRing2.rotation.x = -Math.PI / 4.2;
        hubGroup.add(hubRing2);

        const hubRing3 = new THREE.Mesh(
            new THREE.TorusGeometry(1.74, 0.01, 8, 72),
            new THREE.MeshBasicMaterial({
                color: 0x76fd0f,
                transparent: true,
                opacity: 0.28,
            })
        );
        hubRing3.rotation.x = Math.PI / 1.85;
        hubRing3.rotation.z = Math.PI / 5;
        hubGroup.add(hubRing3);

        const coreWire = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.58, 0),
            new THREE.MeshBasicMaterial({ color: 0x76fd0f, wireframe: true })
        );
        hubGroup.add(coreWire);

        const innerSeed = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.25, 0),
            greenAccentMat
        );
        hubGroup.add(innerSeed);

        // Larger satellite cubes tucked compactly so whole cluster stays bold and uncropped
        const inputPositions = [
            new THREE.Vector3(-2.68, 1.24, -0.28),
            new THREE.Vector3(-2.85, 0.0, 0.38),
            new THREE.Vector3(-2.68, -1.24, -0.18),
        ];

        const outputPositions = [
            new THREE.Vector3(2.68, 1.24, -0.18),
            new THREE.Vector3(2.85, 0.0, 0.38),
            new THREE.Vector3(2.68, -1.24, -0.28),
        ];

        const allPositions = [...inputPositions, ...outputPositions];
        const nodeBoxGeo = new RoundedBoxGeometry(0.96, 0.96, 0.96, 4, 0.13);
        const nodeEdgeGeo = new THREE.EdgesGeometry(nodeBoxGeo);
        const nodeDotGeo = new THREE.SphereGeometry(0.11, 14, 14);
        const nodeHaloGeo = new THREE.TorusGeometry(0.69, 0.011, 8, 36);

        const nodeGroups: THREE.Group[] = [];
        const nodeEdgeMats: THREE.LineBasicMaterial[] = [];
        const nodeDotMats: THREE.MeshBasicMaterial[] = [];
        const nodeHalos: THREE.Mesh[] = [];
        const nodeHaloMats: THREE.MeshBasicMaterial[] = [];
        const nodeScales = allPositions.map(() => 1);
        const pickMeshes: THREE.Object3D[] = [hubOuterMesh];

        allPositions.forEach((pos, idx) => {
            const isInput = idx < 3;
            const g = new THREE.Group();
            g.position.copy(pos);

            const body = new THREE.Mesh(nodeBoxGeo, graphiteMat);
            body.userData = { nodeIndex: idx };
            g.add(body);
            pickMeshes.push(body);

            const edgeMat = new THREE.LineBasicMaterial({
                color: isInput ? 0x525866 : 0x76fd0f,
                transparent: true,
                opacity: isInput ? 0.65 : 0.48,
            });
            const edges = new THREE.LineSegments(nodeEdgeGeo, edgeMat);
            edges.scale.setScalar(1.016);
            g.add(edges);
            nodeEdgeMats.push(edgeMat);

            const dotMat = new THREE.MeshBasicMaterial({ color: 0x76fd0f });
            const indicator = new THREE.Mesh(nodeDotGeo, dotMat);
            indicator.position.set(isInput ? 0.49 : -0.49, 0, 0);
            g.add(indicator);
            nodeDotMats.push(dotMat);

            // Delicate rotating orbital accent halo around each satellite cube
            const haloMat = new THREE.MeshBasicMaterial({
                color: 0x76fd0f,
                transparent: true,
                opacity: 0.16,
            });
            const halo = new THREE.Mesh(nodeHaloGeo, haloMat);
            halo.rotation.x = Math.PI / 2.2;
            g.add(halo);
            nodeHalos.push(halo);
            nodeHaloMats.push(haloMat);

            world.add(g);
            nodeGroups.push(g);
        });

        // Curved spline pipelines connecting satellites to central hub
        const curves: THREE.CatmullRomCurve3[] = [];
        const pipeInnerMats: THREE.MeshBasicMaterial[] = [];

        allPositions.forEach((p, idx) => {
            const isInput = idx < 3;
            if (isInput) {
                const start = p.clone().add(new THREE.Vector3(0.48, 0, 0));
                const mid1 = new THREE.Vector3(p.x * 0.56, p.y * 0.85, p.z * 0.65);
                const mid2 = new THREE.Vector3(-1.32, p.y * 0.18, p.z * 0.25);
                curves.push(new THREE.CatmullRomCurve3([start, mid1, mid2, new THREE.Vector3(-0.96, 0, 0)]));
            } else {
                const start = new THREE.Vector3(0.96, 0, 0);
                const mid1 = new THREE.Vector3(1.32, p.y * 0.18, p.z * 0.25);
                const mid2 = new THREE.Vector3(p.x * 0.56, p.y * 0.85, p.z * 0.65);
                curves.push(new THREE.CatmullRomCurve3([start, mid1, mid2, p.clone().add(new THREE.Vector3(-0.48, 0, 0))]));
            }
        });

        curves.forEach((curve) => {
            const outerTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 34, 0.033, 8, false), pipeShellMat);
            const innerMat = new THREE.MeshBasicMaterial({
                color: 0x76fd0f,
                transparent: true,
                opacity: 0.28,
            });
            const innerTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 34, 0.012, 6, false), innerMat);
            pipeInnerMats.push(innerMat);
            world.add(outerTube);
            world.add(innerTube);
        });

        // Instanced traveling data packets (1 draw call)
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
                    t: (pi / packetsPerCurve + (ci % 2) * 0.14) % 1,
                    speed: 0.3 + (ci % 3) * 0.055,
                });
            }
        }

        // Interactive Raycaster + Drag-to-Orbit state
        const raycaster = new THREE.Raycaster();
        const pointerNDC = new THREE.Vector2(-10, -10);
        let hoveredNode: number | null = null;
        let isDragging = false;
        let dragMoved = false;
        let dragStartX = 0;
        let dragStartY = 0;
        const dragOffset = { x: 0, y: 0 };
        const hoverParallax = { x: 0, y: 0 };
        let hubScale = 1;
        let spinImpulse = 0;
        let glowImpulse = 0;
        let laneBoost = -1;
        let laneBoostStrength = 0;

        const updatePointerNDC = (clientX: number, clientY: number) => {
            const rect = renderer.domElement.getBoundingClientRect();
            pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
            pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        };

        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

        const handleGlobalPointerMove = (e: PointerEvent) => {
            if (!canHover || isDragging) return;
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            hoverParallax.y = nx * 0.24;
            hoverParallax.x = ny * 0.16;
        };

        const handleCanvasPointerMove = (e: PointerEvent) => {
            updatePointerNDC(e.clientX, e.clientY);
            if (isDragging) {
                const dx = e.clientX - dragStartX;
                const dy = e.clientY - dragStartY;
                if (Math.hypot(dx, dy) > 5) dragMoved = true;
                dragOffset.y = Math.max(-0.95, Math.min(0.95, dx * 0.0065));
                dragOffset.x = Math.max(-0.55, Math.min(0.55, dy * 0.005));
            }
        };

        const handleCanvasPointerDown = (e: PointerEvent) => {
            isDragging = true;
            dragMoved = false;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            updatePointerNDC(e.clientX, e.clientY);
            renderer.domElement.style.cursor = "grabbing";
        };

        const handleCanvasPointerUp = () => {
            if (!isDragging) return;
            isDragging = false;

            if (!dragMoved) {
                raycaster.setFromCamera(pointerNDC, camera);
                const hits = raycaster.intersectObjects(pickMeshes, false);
                if (hits.length > 0) {
                    const idx = hits[0].object.userData.nodeIndex as number;
                    if (idx === -1) {
                        spinImpulse = Math.min(spinImpulse + 5.0, 9.0);
                        glowImpulse = 1;
                        laneBoost = -1;
                        laneBoostStrength = 1;
                    } else {
                        spinImpulse = Math.min(spinImpulse + 2.5, 9.0);
                        glowImpulse = Math.max(glowImpulse, 0.7);
                        laneBoost = idx;
                        laneBoostStrength = 1;
                        nodeScales[idx] = 1.2;
                    }
                } else {
                    spinImpulse = Math.min(spinImpulse + 2.8, 9.0);
                    glowImpulse = Math.max(glowImpulse, 0.65);
                }
            }

            renderer.domElement.style.cursor = hoveredNode !== null ? "pointer" : "grab";
        };

        const handleCanvasPointerLeave = () => {
            hoveredNode = null;
            pointerNDC.set(-10, -10);
            if (!isDragging) {
                renderer.domElement.style.cursor = "grab";
            }
        };

        renderer.domElement.style.cursor = "grab";
        if (canHover) {
            window.addEventListener("pointermove", handleGlobalPointerMove, { passive: true });
        }
        renderer.domElement.addEventListener("pointermove", handleCanvasPointerMove, { passive: true });
        renderer.domElement.addEventListener("pointerdown", handleCanvasPointerDown);
        window.addEventListener("pointerup", handleCanvasPointerUp);
        renderer.domElement.addEventListener("pointerleave", handleCanvasPointerLeave);

        const resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;
            const w = Math.max(entry.contentRect.width, 1);
            const h = Math.max(entry.contentRect.height, 1);
            const aspect = w / h;
            camera.aspect = aspect;
            camera.position.z = getResponsiveCameraZ(aspect);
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

        const dummy = new THREE.Object3D();
        const tempPos = new THREE.Vector3();

        let rafId = 0;
        let isVisible = true;
        let isPageVisible = !document.hidden;
        let lastTime = performance.now();
        let elapsed = 0;

        const renderFrame = (now: number) => {
            const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
            lastTime = now;
            elapsed += dt;

            if (!isDragging) {
                dragOffset.x *= Math.pow(0.08, dt);
                dragOffset.y *= Math.pow(0.08, dt);
            }

            spinImpulse *= Math.pow(0.14, dt);
            glowImpulse *= Math.pow(0.12, dt);
            laneBoostStrength *= Math.pow(0.16, dt);

            if (canHover && !isDragging && pointerNDC.x >= -1 && pointerNDC.x <= 1) {
                raycaster.setFromCamera(pointerNDC, camera);
                const hits = raycaster.intersectObjects(pickMeshes, false);
                const nextHovered = hits.length > 0 ? (hits[0].object.userData.nodeIndex as number) : null;
                if (nextHovered !== hoveredNode) {
                    hoveredNode = nextHovered;
                    renderer.domElement.style.cursor = hoveredNode !== null ? "pointer" : "grab";
                }
            }

            // Combined organic sway + pointer parallax + drag rotation
            const targetRotY = baseRotY + hoverParallax.y + dragOffset.y + Math.sin(elapsed * 0.42) * 0.08;
            const targetRotX = baseRotX + hoverParallax.x + dragOffset.x + Math.cos(elapsed * 0.36) * 0.045;
            world.rotation.y += (targetRotY - world.rotation.y) * Math.min(dt * 5.2, 1);
            world.rotation.x += (targetRotX - world.rotation.x) * Math.min(dt * 5.2, 1);
            world.position.y = Math.sin(elapsed * 0.95) * 0.14;

            // Gentle ambient particle drift
            const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
            for (let i = 0; i < particleCount; i++) {
                posAttr.setY(i, particleBaseY[i] + Math.sin(elapsed * 0.75 + particlePhase[i]) * 0.24);
            }
            posAttr.needsUpdate = true;
            ambientParticles.rotation.y += dt * 0.045;

            // Living grounding halo pulse
            const ringPulse = 1 + Math.sin(elapsed * 1.9) * 0.045;
            ringInner.scale.setScalar(ringPulse);

            // Central hub alive motion + hover scale
            const hubTargetScale = hoveredNode === -1 ? 1.09 : 1.0;
            hubScale += (hubTargetScale - hubScale) * Math.min(dt * 8, 1);
            hubGroup.scale.setScalar(hubScale);
            hubEdgeMat.color.copy(subtleWireColor).lerp(
                brightWireColor,
                hoveredNode === -1 ? 0.95 : Math.max(glowImpulse * 0.85, 0.18 + Math.sin(elapsed * 2.1) * 0.12)
            );

            const spinBoost = 1 + spinImpulse + (hoveredNode === -1 ? 0.75 : 0);
            hubRing1.rotation.z += dt * 0.72 * spinBoost;
            hubRing2.rotation.z -= dt * 0.48 * spinBoost;
            hubRing2.rotation.y += dt * 0.2 * spinBoost;
            hubRing3.rotation.y -= dt * 0.55 * spinBoost;
            hubRing3.rotation.x = Math.PI / 1.85 + Math.sin(elapsed * 0.8) * 0.22;
            coreWire.rotation.y += dt * 0.95 * spinBoost;
            coreWire.rotation.x += dt * 0.46 * spinBoost;
            innerSeed.rotation.y -= dt * 1.45 * spinBoost;

            const breathe = 0.88 + Math.sin(elapsed * 2.6) * 0.22;
            innerSeed.scale.setScalar(breathe + glowImpulse * 0.35 + (hoveredNode === -1 ? 0.15 : 0));
            hubGlowLight.intensity = 3.4 * breathe + glowImpulse * 4.5 + (hoveredNode === -1 ? 1.9 : 0);

            // Cascading left-to-right living wave across satellite cubes
            const wavePhase = (elapsed * 0.55) % 1;
            for (let i = 0; i < nodeGroups.length; i++) {
                const g = nodeGroups[i];
                const isInput = i < 3;
                const isHovered = hoveredNode === i || hoveredNode === -1;
                const isBoosted = laneBoostStrength > 0.05 && (laneBoost === -1 || laneBoost === i);

                // Wave hits inputs around 0.15..0.35, outputs around 0.65..0.85
                const targetWave = isInput ? 0.18 + i * 0.05 : 0.64 + (i - 3) * 0.05;
                const dist = Math.min(Math.abs(wavePhase - targetWave), 1 - Math.abs(wavePhase - targetWave));
                const waveGlow = Math.max(0, 1 - dist / 0.16) * 0.65;

                const baseY = allPositions[i].y;
                const lift = hoveredNode === i ? 0.15 : waveGlow * 0.06;
                g.position.y = baseY + Math.sin(elapsed * 1.35 + i * 0.95) * 0.1 + lift;
                g.rotation.x = Math.sin(elapsed * 0.9 + i * 1.2) * 0.09;
                g.rotation.y = Math.cos(elapsed * 0.75 + i * 1.1) * 0.11;
                g.rotation.z = Math.sin(elapsed * 0.65 + i * 0.8) * 0.05;

                const targetScale = hoveredNode === i ? 1.17 : 1.0 + waveGlow * 0.06;
                nodeScales[i] += (targetScale - nodeScales[i]) * Math.min(dt * 9, 1);
                g.scale.setScalar(nodeScales[i]);

                // Rotate satellite accent halo continuously
                nodeHalos[i].rotation.z += dt * (isHovered ? 2.2 : 0.85 + i * 0.08);
                nodeHalos[i].rotation.y += dt * 0.35;

                const edgeHighlight = Math.min(1, isHovered ? 1 : isBoosted ? laneBoostStrength : waveGlow);
                const baseColor = isInput ? subtleWireColor : brightWireColor;
                nodeEdgeMats[i].color.copy(baseColor).lerp(brightWireColor, edgeHighlight);
                nodeEdgeMats[i].opacity = (isInput ? 0.58 : 0.48) + edgeHighlight * 0.48;
                nodeHaloMats[i].opacity = 0.14 + edgeHighlight * 0.5;
                nodeDotMats[i].color.copy(brightWireColor).lerp(
                    whiteFlashColor,
                    hoveredNode === i ? 0.9 : Math.max(waveGlow * 0.45, isBoosted ? laneBoostStrength * 0.6 : 0)
                );
                pipeInnerMats[i].opacity = 0.25 + edgeHighlight * 0.65;
            }

            // Advance instanced packets
            for (let i = 0; i < packetStates.length; i++) {
                const state = packetStates[i];
                const ci = state.curveIndex;
                const isLaneActive =
                    hoveredNode === -1 ||
                    hoveredNode === ci ||
                    (laneBoostStrength > 0.1 && (laneBoost === -1 || laneBoost === ci));
                const speedMult = isLaneActive ? 1.95 + spinImpulse * 0.22 : 1.08;

                state.t = (((state.t + dt * state.speed * speedMult) % 1) + 1) % 1;
                const safeT = Math.max(0, Math.min(0.9999, state.t));
                curves[ci].getPointAt(safeT, tempPos);
                const edgeFade = Math.sin(safeT * Math.PI);
                const scale = (0.58 + edgeFade * 0.8) * (isLaneActive ? 1.24 : 1.0);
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
                window.removeEventListener("pointermove", handleGlobalPointerMove);
            }
            renderer.domElement.removeEventListener("pointermove", handleCanvasPointerMove);
            renderer.domElement.removeEventListener("pointerdown", handleCanvasPointerDown);
            window.removeEventListener("pointerup", handleCanvasPointerUp);
            renderer.domElement.removeEventListener("pointerleave", handleCanvasPointerLeave);
            renderer.domElement.removeEventListener("webglcontextlost", handleContextLost, false);
            disposeScene(scene);
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [onContextLost]);

    return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
}
