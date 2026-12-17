import { describe, expect, it } from "vitest";
import { TOOLBOX_TYPE_DESIGN_FLAT_ORDER } from "./toolboxTypeDesignCatalog";
import {
  designValidatedSlugs,
  isPilotRoutedSlug,
  pilotRoutedCount,
} from "./toolboxTypeDesignValidation";

describe("toolboxTypeDesignValidation", () => {
  it("automated validated set covers full catalog when gate passes", () => {
    const validated = designValidatedSlugs();
    for (const slug of TOOLBOX_TYPE_DESIGN_FLAT_ORDER) {
      expect(validated.has(slug), slug).toBe(true);
    }
  });

  it("all catalog slugs have a pilot route", () => {
    expect(pilotRoutedCount()).toBe(TOOLBOX_TYPE_DESIGN_FLAT_ORDER.length);
    expect(TOOLBOX_TYPE_DESIGN_FLAT_ORDER.every((s) => isPilotRoutedSlug(s))).toBe(true);
  });
});