import { describe, expect, it } from "vitest";
import { TOOLBOX_TYPE_DESIGN_FLAT_ORDER } from "@/pages/dev/toolbox-type-design/toolboxTypeDesignCatalog";
import { matterPilotFamilyForSlug } from "./toolboxMatterPilotFamilies";

describe("matter pilot routing (type design catalog)", () => {
  it("every catalog slug maps to a pilot family", () => {
    const unmapped = TOOLBOX_TYPE_DESIGN_FLAT_ORDER.filter(
      (slug) => matterPilotFamilyForSlug(slug) === "unknown",
    );
    expect(unmapped).toEqual([]);
  });
});