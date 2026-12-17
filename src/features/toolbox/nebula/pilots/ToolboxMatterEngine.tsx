import { useEffect, useRef, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";
import { MATTER_FRAGMENT, MATTER_VERTEX } from "./toolboxMatterShaders";
import { fitMatterPerspectiveCamera } from "./toolboxMatterCamera";
import { MATTER_MOTION_FACTOR } from "./toolboxMatterTuning";

/**
 * Anomalous Matter — standalone visual language (user GenerativeArtScene).
 * Not composited with the V3 particle cloud.
 */
export interface ToolboxMatterDrive {
  /** Normal displacement amplitude. */
  displace?: number;
  /** Spatial frequency of simplex. */
  noiseScale?: number;
  /** Rim glow. */
  fresnel?: number;
  /** Time multiplier (user scene used ~0.3 / sec). */
  timeScale?: number;
  /** Uniform mesh scale. */
  meshScale?: number;
  opacity?: number;
  hue?: number;
  rotation?: number;
  /** 1 = stop living (hold, edge lock). */
  freeze?: number;
}

const DEFAULT_DRIVE: Required<ToolboxMatterDrive> = {
  displace: 0.2,
  noiseScale: 2,
  fresnel: 0.5,
  timeScale: 0.3,
  meshScale: 1,
  opacity: 0.85,
  hue: 200,
  rotation: 1,
  freeze: 0,
};

function geometryDetailForSize(width: number, height: number): number {
  const minDim = Math.min(width, height);
  if (minDim < 240) return 32;
  if (minDim < 400) return 36;
  return 40;
}

interface ToolboxMatterEngineProps {
  driveRef?: MutableRefObject<ToolboxMatterDrive>;
  className?: string;
  children?: ReactNode;
}

export function ToolboxMatterEngine({
  driveRef,
  className,
  children,
}: ToolboxMatterEngineProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const driveRefStable = useRef(driveRef);
  driveRefStable.current = driveRef;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.IcosahedronGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let mesh: THREE.Mesh | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    const mouse = new THREE.Vector2(0, 0);
    const smoothDrive = { ...DEFAULT_DRIVE };
    const color = new THREE.Color();
    const clock = new THREE.Clock();

    const teardown = () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      if (renderer?.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
    };

    const boot = () => {
      if (disposed || renderer) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w < 16 || h < 16) return;

      const scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(58, w / h, 0.1, 1000);
      fitMatterPerspectiveCamera(camera, DEFAULT_DRIVE.meshScale, DEFAULT_DRIVE.displace, w, h);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setClearColor(0x000000, 0);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      const canvasEl = renderer.domElement;
      canvasEl.style.display = "block";
      canvasEl.style.width = "100%";
      canvasEl.style.height = "100%";
      mount.appendChild(canvasEl);

      const detail = geometryDetailForSize(w, h);
      geometry = new THREE.IcosahedronGeometry(0.92, detail);
      color.setHSL(DEFAULT_DRIVE.hue / 360, 0.58, 0.64);
      material = new THREE.ShaderMaterial({
        uniforms: {
          u_time: { value: 0 },
          u_displace: { value: 0.2 },
          u_noiseScale: { value: 2 },
          u_color: { value: color },
          u_lightPos: { value: new THREE.Vector3(0, 0, 5) },
          u_fresnel: { value: 0.5 },
          u_opacity: { value: 0.85 },
        },
        vertexShader: MATTER_VERTEX,
        fragmentShader: MATTER_FRAGMENT,
        transparent: true,
        wireframe: true,
        depthWrite: false,
      });
      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const ndc = new THREE.Vector3();
      const dir = new THREE.Vector3();
      const lightPos = new THREE.Vector3(0, 0, 5);

      const animate = () => {
        if (disposed || !renderer || !camera || !material || !mesh) return;
        frameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();
        const dt = 0.016;
        const incoming = driveRefStable.current?.current ?? {};
        const freeze = Math.min(1, Math.max(0, incoming.freeze ?? 0));
        const lerp = 1 - Math.exp(-dt * (freeze > 0.7 ? 18 : 10));
        const scaleLerp = 1 - Math.exp(-dt * 14);
        smoothDrive.displace += ((incoming.displace ?? 0.2) - smoothDrive.displace) * lerp;
        smoothDrive.noiseScale += ((incoming.noiseScale ?? 2) - smoothDrive.noiseScale) * lerp;
        smoothDrive.fresnel += ((incoming.fresnel ?? 0.5) - smoothDrive.fresnel) * lerp;
        smoothDrive.timeScale += ((incoming.timeScale ?? 0.3) - smoothDrive.timeScale) * lerp;
        smoothDrive.meshScale += ((incoming.meshScale ?? 1) - smoothDrive.meshScale) * scaleLerp;
        smoothDrive.opacity += ((incoming.opacity ?? 0.85) - smoothDrive.opacity) * lerp;
        smoothDrive.hue += ((incoming.hue ?? 200) - smoothDrive.hue) * lerp;
        smoothDrive.rotation += ((incoming.rotation ?? 1) - smoothDrive.rotation) * lerp;
        smoothDrive.freeze += (freeze - smoothDrive.freeze) * lerp;

        const liveTime = 1 - smoothDrive.freeze;
        material.uniforms.u_time.value =
          elapsed * smoothDrive.timeScale * liveTime * MATTER_MOTION_FACTOR;
        material.uniforms.u_displace.value = smoothDrive.displace * (0.15 + 0.85 * liveTime);
        material.uniforms.u_noiseScale.value = smoothDrive.noiseScale;
        material.uniforms.u_fresnel.value = smoothDrive.fresnel;
        material.uniforms.u_opacity.value = smoothDrive.opacity;
        color.setHSL(smoothDrive.hue / 360, 0.58, 0.64);
        material.uniforms.u_color.value.copy(color);

        mesh.scale.setScalar(smoothDrive.meshScale);
        mesh.rotation.y += 0.0005 * smoothDrive.rotation * liveTime * MATTER_MOTION_FACTOR;
        mesh.rotation.x += 0.0002 * smoothDrive.rotation * liveTime * MATTER_MOTION_FACTOR;

        const mw = mount.clientWidth;
        const mh = mount.clientHeight;
        fitMatterPerspectiveCamera(
          camera,
          smoothDrive.meshScale,
          smoothDrive.displace,
          mw,
          mh,
        );
        mesh.position.set(0, 0, 0);

        ndc.set(mouse.x, mouse.y, 0.5).unproject(camera);
        dir.copy(ndc).sub(camera.position).normalize();
        const dist = -camera.position.z / Math.max(0.08, dir.z);
        lightPos.copy(camera.position).add(dir.multiplyScalar(dist));
        material.uniforms.u_lightPos.value.copy(lightPos);

        renderer.render(scene, camera);
      };
      animate();
    };

    const onResize = () => {
      if (!renderer || !camera) {
        boot();
        return;
      }
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w <= 0 || h <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      fitMatterPerspectiveCamera(camera, smoothDrive.meshScale, smoothDrive.displace, w, h);
      if (mesh) mesh.position.set(0, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(mount);
    window.addEventListener("mousemove", onMouseMove);
    onResize();

    return () => {
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      teardown();
    };
  }, []);

  return (
    <div className={cn("absolute inset-0 h-full w-full", className)}>
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />
      {children ? (
        <div className="pointer-events-none absolute inset-0 z-10">{children}</div>
      ) : null}
    </div>
  );
}