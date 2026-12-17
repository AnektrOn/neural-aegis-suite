import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { MATTER_CAMERA_DISTANCE_FACTOR, MATTER_MOTION_FACTOR } from "./toolboxMatterTuning";
import { fitMatterPerspectiveCamera } from "./toolboxMatterCamera";

describe("toolboxMatterTuning", () => {
  it("uses pull-back factor > 1 for smaller on-screen mesh (lab Dec 2025)", () => {
    expect(MATTER_CAMERA_DISTANCE_FACTOR).toBeGreaterThan(1);
    expect(MATTER_MOTION_FACTOR).toBeGreaterThan(0);
    expect(MATTER_MOTION_FACTOR).toBeLessThan(1);
  });
});

describe("fitMatterPerspectiveCamera", () => {
  it("frames mesh for a phone-sized visual band", () => {
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    fitMatterPerspectiveCamera(camera, 1, 0.2, 390, 520);
    expect(camera.position.z).toBeGreaterThan(1);
    expect(camera.aspect).toBeCloseTo(390 / 520, 3);
    camera.lookAt(0, 0, 0);
  });
});