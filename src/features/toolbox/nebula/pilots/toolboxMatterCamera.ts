import type { PerspectiveCamera } from "three";
import { MATTER_CAMERA_DISTANCE_FACTOR } from "./toolboxMatterTuning";

const BASE_RADIUS = 0.92;
/** Pull camera back so mesh reads smaller in the visual band (not cropped). */
const FRAME_SCALE = 0.62;
const FOV_PADDING = 1.42;

/** Fit icosa inside the visual-region box (mesh centered at origin only). */
export function fitMatterPerspectiveCamera(
  camera: PerspectiveCamera,
  meshScale: number,
  displace: number,
  width: number,
  height: number,
): void {
  if (width <= 0 || height <= 0) return;
  const aspect = width / height;
  camera.aspect = aspect;
  const radius =
    BASE_RADIUS * FRAME_SCALE * Math.max(0.35, meshScale) * (1 + displace * 1.25);
  const fovRad = (camera.fov * Math.PI) / 180;
  const halfTan = Math.tan(fovRad / 2);
  const distVertical = radius / halfTan;
  const distHorizontal = radius / (halfTan * aspect);
  const fitDist = Math.max(distVertical, distHorizontal) * FOV_PADDING;
  const pullBack = Math.max(0.5, MATTER_CAMERA_DISTANCE_FACTOR);
  camera.position.set(0, 0, fitDist * pullBack);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
}