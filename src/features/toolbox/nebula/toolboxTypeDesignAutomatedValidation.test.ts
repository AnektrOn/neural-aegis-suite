import { describe, expect, it } from "vitest";
import { TOOLBOX_TYPE_DESIGN_FLAT_ORDER } from "@/pages/dev/toolbox-type-design/toolboxTypeDesignCatalog";
import { runToolboxTypeDesignAutomatedValidation } from "./toolboxTypeDesignAutomatedValidation";

describe("toolboxTypeDesignAutomatedValidation", () => {
  it("passes every catalog slug (automated sign-off gate)", () => {
    const report = runToolboxTypeDesignAutomatedValidation();
    if (!report.ok) {
      const fails = report.rows.filter((r) => !r.ok);
      expect(fails, fails.map((f) => `${f.slug}: ${f.errors.join(", ")}`).join("\n")).toEqual([]);
    }
    expect(report.passed).toBeGreaterThanOrEqual(TOOLBOX_TYPE_DESIGN_FLAT_ORDER.length);
    expect(report.failed).toBe(0);
  });
});