import { automatedValidatedSlugSet } from "@/features/toolbox/nebula/toolboxTypeDesignAutomatedValidation";
import { TOOLBOX_TYPE_DESIGN_FLAT_ORDER } from "./toolboxTypeDesignCatalog";
import {
  matterPilotFamilyForSlug,
  type MatterPilotFamilyId,
} from "@/features/toolbox/nebula/toolboxMatterPilotFamilies";

let validatedCache: Set<string> | null = null;

/** Slugs passing scripts/validate-toolbox-type-design.ts (automated sign-off). */
export function designValidatedSlugs(): Set<string> {
  if (!validatedCache) validatedCache = automatedValidatedSlugSet();
  return validatedCache;
}

export function isPilotRoutedSlug(slug: string): boolean {
  return matterPilotFamilyForSlug(slug) !== "unknown";
}

export function isDesignValidatedSlug(slug: string): boolean {
  return designValidatedSlugs().has(slug);
}

export function validatedCount(): number {
  return designValidatedSlugs().size;
}

export function pilotRoutedCount(): number {
  return TOOLBOX_TYPE_DESIGN_FLAT_ORDER.filter((s) => isPilotRoutedSlug(s)).length;
}

export function slugsByPilotFamily(): Map<MatterPilotFamilyId, string[]> {
  const map = new Map<MatterPilotFamilyId, string[]>();
  for (const slug of TOOLBOX_TYPE_DESIGN_FLAT_ORDER) {
    const family = matterPilotFamilyForSlug(slug);
    const list = map.get(family) ?? [];
    list.push(slug);
    map.set(family, list);
  }
  return map;
}

export function validationSummaryForFamily(family: MatterPilotFamilyId): {
  total: number;
  validated: number;
} {
  const slugs = slugsByPilotFamily().get(family) ?? [];
  const validated = designValidatedSlugs();
  return {
    total: slugs.length,
    validated: slugs.filter((s) => validated.has(s)).length,
  };
}