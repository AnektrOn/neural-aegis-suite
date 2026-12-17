import { describe, expect, it } from "vitest";
import { BUILTIN_TOOLBOX_CONTENT_TYPES } from "@/lib/toolbox-content-type-definitions";
import { EXTRA_TOOLBOX_DEMO_TYPES } from "@/features/toolbox/nebula/buildDemoToolboxItem";
import { TOOLBOX_NEBULA_GROUPS } from "@/features/toolbox/nebula/toolboxNebulaGroups";
import {
  TOOLBOX_TYPE_DESIGN_FLAT_ORDER,
  getTypeDesignEntry,
  resolveTypeDesignDemoItem,
  typeDesignMeta,
} from "./toolboxTypeDesignCatalog";

describe("toolboxTypeDesignCatalog", () => {
  const allSlugs = [
    ...BUILTIN_TOOLBOX_CONTENT_TYPES.map((d) => d.slug),
    ...EXTRA_TOOLBOX_DEMO_TYPES.map((e) => e.slug),
  ];

  it("matches nebula group order and covers every slug", () => {
    const expected = TOOLBOX_NEBULA_GROUPS.flatMap((g) => g.slugs);
    expect(TOOLBOX_TYPE_DESIGN_FLAT_ORDER).toEqual(expected);
    expect(new Set(TOOLBOX_TYPE_DESIGN_FLAT_ORDER).size).toBe(allSlugs.length);
  });

  it("resolves a demo item for every catalog slug", () => {
    for (const slug of TOOLBOX_TYPE_DESIGN_FLAT_ORDER) {
      expect(getTypeDesignEntry(slug)?.slug).toBe(slug);
      expect(resolveTypeDesignDemoItem(slug)).not.toBeNull();
    }
  });

  it("exposes pilot family for every slug (dev routing map)", () => {
    for (const slug of TOOLBOX_TYPE_DESIGN_FLAT_ORDER) {
      const meta = typeDesignMeta(slug);
      expect(meta.pilotFamily).not.toBe("unknown");
    }
  });
});