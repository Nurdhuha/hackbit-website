import type * as THREE from "three";

/**
 * Checks whether the current browser can safely run hardware-accelerated WebGL
 * without triggering reduced-motion violations or software-rasterizer lag.
 */
export function canRunHardwareWebGL(): boolean {
    if (typeof window === "undefined" || typeof document === "undefined") {
        return false;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return false;
    }

    try {
        const canvas = document.createElement("canvas");
        const gl =
            (canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) as WebGL2RenderingContext | null) ||
            (canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) as WebGLRenderingContext | null);

        if (!gl) return false;

        const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
        if (debugInfo) {
            const rendererName = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || "");
            if (/swiftshader|llvmpipe|warp/i.test(rendererName)) {
                gl.getExtension("WEBGL_lose_context")?.loseContext();
                return false;
            }
        }

        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return true;
    } catch {
        return false;
    }
}

/**
 * Recursively disposes geometries, materials, and textures attached to a Three.js scene.
 */
export function disposeScene(scene: THREE.Scene): void {
    scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh & {
            geometry?: THREE.BufferGeometry;
            material?: THREE.Material | THREE.Material[];
        };

        if (mesh.geometry) {
            mesh.geometry.dispose();
        }

        if (mesh.material) {
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of materials) {
                for (const value of Object.values(mat)) {
                    if (value && typeof value === "object" && "isTexture" in value && typeof (value as THREE.Texture).dispose === "function") {
                        (value as THREE.Texture).dispose();
                    }
                }
                mat.dispose();
            }
        }
    });
}
