import { describe, expect, it } from "vitest";
import { chooseExportPageBreaks } from "./exportDeepDivePagination";

describe("chooseExportPageBreaks", () => {
  it("breaks at the latest complete section that fits on each page", () => {
    expect(chooseExportPageBreaks(4000, 1000, [900, 1800, 2700, 3500])).toEqual([
      0, 900, 1800, 2700, 3500, 4000,
    ]);
  });

  it("still paginates an oversized block when no safe boundary fits", () => {
    expect(chooseExportPageBreaks(2500, 1000, [120, 2400])).toEqual([
      0, 1000, 2000, 2500,
    ]);
  });

  it("keeps a short report on one page and ignores invalid boundaries", () => {
    expect(chooseExportPageBreaks(800, 1000, [-20, 0, 900, Number.NaN])).toEqual([0, 800]);
  });
});
