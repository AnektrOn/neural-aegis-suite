import {
  BUILTIN_TOOLBOX_CONTENT_TYPES,
  type ToolboxContentTypeDefinition,
} from "@/lib/toolbox-content-type-definitions";
import type { ToolboxRenderableItem } from "@/lib/toolbox-renderer-registry";
import { buildDemoToolboxItem, EXTRA_TOOLBOX_DEMO_TYPES } from "@/features/toolbox/nebula/buildDemoToolboxItem";
import { TOOLBOX_NEBULA_GROUPS } from "@/features/toolbox/nebula/toolboxNebulaGroups";
import {
  engineIdForSlug,
  visualLanguageForSlug,
} from "@/features/toolbox/nebula/toolboxNebulaVisuals";
import {
  matterPilotFamilyForSlug,
  type MatterPilotFamilyId,
} from "@/features/toolbox/nebula/toolboxMatterPilotFamilies";
import { getToolboxNebulaPreset } from "@/features/toolbox/nebula/toolboxNebulaPresets";
import { resolveToolboxWidget } from "@/lib/toolbox-widget-resolver";

export type ToolboxTypeDesignEntry = {
  slug: string;
  groupId: string;
  labelFr: string;
  labelEn: string;
  descriptionFr: string;
  isExtra?: boolean;
  def?: ToolboxContentTypeDefinition;
};

const DEF_BY_SLUG = new Map(BUILTIN_TOOLBOX_CONTENT_TYPES.map((d) => [d.slug, d]));

const ENTRY_BY_SLUG = new Map<string, ToolboxTypeDesignEntry>(
  [
    ...BUILTIN_TOOLBOX_CONTENT_TYPES.map(
      (def): [string, ToolboxTypeDesignEntry] => [
        def.slug,
        {
          slug: def.slug,
          groupId: "",
          labelFr: def.label_fr,
          labelEn: def.label_en,
          descriptionFr: def.description_fr,
          def,
        },
      ],
    ),
    ...EXTRA_TOOLBOX_DEMO_TYPES.map(
      (extra): [string, ToolboxTypeDesignEntry] => [
        extra.slug,
        {
          slug: extra.slug,
          groupId: "",
          labelFr: extra.label_fr,
          labelEn: extra.label_en,
          descriptionFr: extra.description_fr,
          isExtra: true,
        },
      ],
    ),
  ],
);

/** One row per slug, grouped order — no mixing in the preview surface. */
export const TOOLBOX_TYPE_DESIGN_SECTIONS = TOOLBOX_NEBULA_GROUPS.map((group) => ({
  id: group.id,
  primary: group.primary,
  entries: group.slugs
    .map((slug) => {
      const base = ENTRY_BY_SLUG.get(slug);
      if (!base) return null;
      return { ...base, groupId: group.id };
    })
    .filter((e): e is ToolboxTypeDesignEntry => Boolean(e)),
})).filter((s) => s.entries.length > 0);

export const TOOLBOX_TYPE_DESIGN_FLAT_ORDER: string[] = TOOLBOX_TYPE_DESIGN_SECTIONS.flatMap(
  (s) => s.entries.map((e) => e.slug),
);

export function getTypeDesignEntry(slug: string): ToolboxTypeDesignEntry | undefined {
  const base = ENTRY_BY_SLUG.get(slug);
  if (!base) return undefined;
  const group = TOOLBOX_NEBULA_GROUPS.find((g) => g.slugs.includes(slug));
  return { ...base, groupId: group?.id ?? "shells" };
}

export function resolveTypeDesignDemoItem(slug: string): ToolboxRenderableItem | null {
  const entry = getTypeDesignEntry(slug);
  if (!entry) return null;
  if (entry.def) return buildDemoToolboxItem(entry.def);
  const extra = EXTRA_TOOLBOX_DEMO_TYPES.find((e) => e.slug === slug);
  return extra?.item ?? null;
}

export function typeDesignMeta(slug: string) {
  const def = DEF_BY_SLUG.get(slug);
  const preset = getToolboxNebulaPreset(
    slug,
    def?.category ?? "custom",
    def ? resolveToolboxWidget(slug, def.sample_config)?.kind ?? null : null,
  );
  return {
    visual: visualLanguageForSlug(slug),
    engine: engineIdForSlug(slug) ?? "—",
    pilotFamily: matterPilotFamilyForSlug(slug) as MatterPilotFamilyId,
    presetState: preset.state,
    implementationNoteFr: preset.implementationNote?.fr,
    implementationNoteEn: preset.implementationNote?.en,
  };
}

export function adjacentTypeDesignSlug(
  slug: string,
  dir: -1 | 1,
): string | null {
  const idx = TOOLBOX_TYPE_DESIGN_FLAT_ORDER.indexOf(slug);
  if (idx < 0) return TOOLBOX_TYPE_DESIGN_FLAT_ORDER[0] ?? null;
  const next = idx + dir;
  if (next < 0 || next >= TOOLBOX_TYPE_DESIGN_FLAT_ORDER.length) return null;
  return TOOLBOX_TYPE_DESIGN_FLAT_ORDER[next] ?? null;
}