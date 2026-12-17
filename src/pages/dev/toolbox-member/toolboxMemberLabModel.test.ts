import { describe, expect, it } from "vitest";
import {
  TOOLBOX_MEMBER_LAB_DEMO_COMPLETIONS,
  TOOLBOX_MEMBER_LAB_DEMO_ITEMS,
} from "./toolboxMemberLabDemoData";
import {
  filterVortexItems,
  isIndividualLabItem,
  pickToolOfTheDay,
  resolveGeometryCode,
  resolvePassageLabel,
  resolveSealReadings,
  splitPersonalAndArsenal,
} from "./toolboxMemberLabModel";

describe("toolboxMemberLabModel", () => {
  it("splits personal prescriptions from arsenal", () => {
    const { personal, arsenal } = splitPersonalAndArsenal(TOOLBOX_MEMBER_LAB_DEMO_ITEMS, "fr");
    expect(personal.every((i) => isIndividualLabItem(i, "fr"))).toBe(true);
    expect(arsenal.every((i) => !isIndividualLabItem(i, "fr"))).toBe(true);
    expect(personal.length).toBeGreaterThanOrEqual(4);
    expect(arsenal.length).toBeGreaterThanOrEqual(1);
  });

  it("picks the first incomplete personal tool as tool of the day", () => {
    const day = pickToolOfTheDay(
      TOOLBOX_MEMBER_LAB_DEMO_ITEMS,
      TOOLBOX_MEMBER_LAB_DEMO_COMPLETIONS,
      "fr",
    );
    expect(day?.id).toBe("demo-achevement");
  });

  it("maps sacred geometry from shadow targets and hides empty passage", () => {
    const stop = TOOLBOX_MEMBER_LAB_DEMO_ITEMS.find((i) => i.id === "demo-achevement")!;
    expect(resolveGeometryCode(stop)).toBe("SABOTEUR");
    expect(resolvePassageLabel(stop, "fr")).toBe("shock freeze");

    const bare = TOOLBOX_MEMBER_LAB_DEMO_ITEMS.find((i) => i.id === "demo-arsenal-viz")!;
    expect(resolveGeometryCode(bare)).toBe("AEGIS");
    expect(resolvePassageLabel(bare, "fr")).toBeNull();
  });

  it("filters vortex without duplicating controls in the model", () => {
    const vortex = filterVortexItems(TOOLBOX_MEMBER_LAB_DEMO_ITEMS);
    expect(vortex.some((i) => i.id === "demo-nuits")).toBe(true);
    expect(vortex.some((i) => i.id === "demo-achevement")).toBe(true);
  });

  it("builds seal readings only from real config fields", () => {
    const stop = TOOLBOX_MEMBER_LAB_DEMO_ITEMS.find((i) => i.id === "demo-achevement")!;
    const stopReadings = resolveSealReadings(stop, "fr");
    expect(stopReadings.some((r) => r.kind === "ombre")).toBe(true);
    expect(stopReadings.some((r) => r.kind === "corps")).toBe(false);

    const nights = TOOLBOX_MEMBER_LAB_DEMO_ITEMS.find((i) => i.id === "demo-nuits")!;
    const nightReadings = resolveSealReadings(nights, "fr");
    expect(nightReadings.map((r) => r.kind).sort()).toEqual(["corps", "ombre"]);

    const bare = TOOLBOX_MEMBER_LAB_DEMO_ITEMS.find((i) => i.id === "demo-arsenal-viz")!;
    expect(resolveSealReadings(bare, "fr")).toEqual([]);
  });

  it("demo stop protocol includes timed steps for Operation", () => {
    const stop = TOOLBOX_MEMBER_LAB_DEMO_ITEMS.find((i) => i.id === "demo-achevement")!;
    const steps = stop.widget_config.steps;
    expect(Array.isArray(steps)).toBe(true);
    expect((steps as unknown[]).length).toBe(4);
  });
});
