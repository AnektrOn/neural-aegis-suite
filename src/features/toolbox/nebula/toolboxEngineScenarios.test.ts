import { describe, expect, it } from "vitest";
import { ENGINE_SCENARIOS } from "./toolboxEngineScenarios";
import {
  engineIdForSlug,
  isMatterVisualSlug,
  isParticleVisualSlug,
  scenarioForSlug,
} from "./toolboxNebulaVisuals";
import { driveForBreathwork, driveForStopStep } from "./toolboxParticleDrives";
import {
  buildCompassTargets,
  buildLungLobesTargets,
  buildSphereCageTargets,
  buildSpiralFlatTargets,
  buildTorusTargets,
  lungAnatomyColorAtPosition,
  lungInflateWeightAtPosition,
} from "./toolboxParticleShapes";

describe("toolbox engine scenarios", () => {
  it("assigns exactly one visual language per engine", () => {
    const ids = ENGINE_SCENARIOS.map((s) => s.engine);
    expect(new Set(ids).size).toBe(ids.length);
    for (const scenario of ENGINE_SCENARIOS) {
      if (scenario.engine === "listen") {
        expect(scenario.visual).toBe("audio");
      } else if (scenario.engine === "interrupt" || scenario.engine === "link") {
        expect(scenario.visual).toBe("none");
      } else {
        expect(["matter", "particles"]).toContain(scenario.visual);
      }
    }
  });

  it("maps product slugs to matter except STOP (widget) and meditation (audio)", () => {
    expect(engineIdForSlug("breathwork")).toBe("breath");
    expect(isMatterVisualSlug("breathwork")).toBe(true);
    expect(isParticleVisualSlug("breathwork")).toBe(false);
    expect(isParticleVisualSlug("stop_protocol")).toBe(false);
    expect(scenarioForSlug("stop_protocol")?.engine).toBe("interrupt");
    expect(scenarioForSlug("stop_protocol")?.visual).toBe("none");
    expect(isMatterVisualSlug("visualization")).toBe(true);
    expect(isMatterVisualSlug("open_monitoring")).toBe(true);
    expect(isMatterVisualSlug("gratitude")).toBe(true);
    expect(isMatterVisualSlug("body_scan")).toBe(true);
    expect(isMatterVisualSlug("shake_release")).toBe(true);
    expect(isMatterVisualSlug("external_link")).toBe(false);
    expect(isMatterVisualSlug("course")).toBe(false);
    expect(isMatterVisualSlug("ritual_sequence")).toBe(true);
    expect(isParticleVisualSlug("meditation")).toBe(false);
    expect(scenarioForSlug("meditation")?.visual).toBe("audio");
  });

  it("builds wireframe lung lobes with trachea and separated sides", () => {
    const radius = 2.0;
    const particleCount = 10000;
    const targets = buildLungLobesTargets(particleCount, radius);

    let leftLobeCount = 0;
    let rightLobeCount = 0;
    let tracheaCount = 0;

    for (let i = 0; i < targets.length; i += 3) {
      const x = targets[i]!;
      const y = targets[i + 1]!;

      if (y > 0.65 * radius && Math.abs(x) < 0.12 * radius) {
        tracheaCount += 1;
        continue;
      }

      if (x < -0.15 * radius) leftLobeCount += 1;
      if (x > 0.15 * radius) rightLobeCount += 1;
    }

    expect(targets.length).toBe(particleCount * 3);
    expect(leftLobeCount).toBeGreaterThan(2000);
    expect(rightLobeCount).toBeGreaterThan(2000);
    expect(tracheaCount).toBeGreaterThan(400);
    expect(Math.abs(leftLobeCount - rightLobeCount) / particleCount).toBeLessThan(0.08);
  });

  it("keeps trachea fixed and only tags lateral lobe tissue for breath inflation", () => {
    const radius = 2.0;
    const targets = buildLungLobesTargets(4000, radius);
    expect(lungInflateWeightAtPosition(0, 0.9 * radius, 0, radius)).toBe(0);
    expect(lungInflateWeightAtPosition(-0.5 * radius, -0.3 * radius, 0, radius)).toBe(1);
    expect(lungInflateWeightAtPosition(0.45 * radius, 0.1 * radius, 0, radius)).toBe(1);

    let fixedAirway = 0;
    let lobeTissue = 0;
    for (let i = 0; i < targets.length; i += 3) {
      const w = lungInflateWeightAtPosition(targets[i]!, targets[i + 1]!, targets[i + 2]!, radius);
      if (w === 0) fixedAirway += 1;
      else lobeTissue += 1;
    }
    expect(fixedAirway).toBeGreaterThan(200);
    expect(lobeTissue).toBeGreaterThan(2500);
  });

  it("colors wireframe lungs white with dimmer fixed airway", () => {
    const radius = 2.0;
    const [airR, airG, airB] = lungAnatomyColorAtPosition(0, 0.9 * radius, 0, radius);
    const [lobeR, lobeG, lobeB] = lungAnatomyColorAtPosition(-0.5 * radius, -0.3 * radius, 0, radius);

    expect(airR).toBeGreaterThan(0.65);
    expect(lobeR).toBeGreaterThan(0.85);
    expect(lobeG).toBeGreaterThan(0.85);
    expect(lobeB).toBeGreaterThan(0.85);
    expect(lobeR).toBeGreaterThan(airR);
  });

  it("inflates particle lungs on inhale and freezes on hold", () => {
    const inhaleStart = driveForBreathwork("breath_in", 0, true, 0);
    const inhaleEnd = driveForBreathwork("breath_in", 1, true, 0);
    const hold = driveForBreathwork("pause1", 0.5, true, 0);
    expect(inhaleStart.shape).toBe("lungs");
    expect((inhaleEnd.cloudScale ?? 0) > (inhaleStart.cloudScale ?? 0)).toBe(true);
    expect(hold.freeze ?? 0).toBeGreaterThan(0.4);
  });

  it("maps STOP to spiral / compass / cage / torus with O hard freeze", () => {
    const idle = driveForStopStep(-1, 0, false, 0);
    expect(idle.shape).toBe("spiral_flat");
    expect(idle.coherence ?? 0).toBeGreaterThan(0.5);

    const s = driveForStopStep(0, 0.5, true, 1);
    const t = driveForStopStep(1, 0.5, true, 1);
    const o = driveForStopStep(2, 0.5, true, 1);
    const p = driveForStopStep(3, 0.5, true, 1);
    expect(s.shape).toBe("spiral_flat");
    expect(t.shape).toBe("compass");
    expect(o.shape).toBe("sphere_cage");
    expect(p.shape).toBe("torus");
    expect(s.noiseForce ?? 0).toBeGreaterThan(o.noiseForce ?? 0);
    expect(o.freeze ?? 0).toBeGreaterThan(0.9);
  });

  it("builds STOP figurative targets with expected point counts", () => {
    const n = 4000;
    const r = 1.85;
    for (const builder of [
      buildSpiralFlatTargets,
      buildCompassTargets,
      buildSphereCageTargets,
      buildTorusTargets,
    ]) {
      expect(builder(n, r).length).toBe(n * 3);
    }
  });
});
