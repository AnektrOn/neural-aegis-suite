import type { RunePrincipleCode } from "@/features/aegis-pulse/domain/types";
import { extractWhyThisForYou } from "@/features/toolbox/ui/ToolboxPrescriptionBanner";
import { labT } from "./toolboxMemberLabI18n";

export type ToolboxMemberLabItem = {
  id: string;
  title: string;
  title_i18n?: { fr?: string; en?: string } | null;
  content_type: string;
  duration: string | null;
  description: string | null;
  description_i18n?: { fr?: string; en?: string } | null;
  external_url: string | null;
  widget_config: Record<string, unknown>;
  assigned_at: string;
  user_delivery_status?: string | null;
};

export type ToolboxMemberLabCompletion = {
  assignment_id: string;
  status: string;
};

const GEOMETRY_ALIASES: Record<string, RunePrincipleCode> = {
  saboteur: "SABOTEUR",
  victim: "VICTIM",
  prostitute: "PROSTITUTE",
  child: "CHILD",
  mystic: "MYSTIC",
  sage: "SAGE",
  healer: "HEALER",
  warrior: "WARRIOR",
  sovereign: "SOVEREIGN",
  creator: "CREATOR",
  explorer: "EXPLORER",
  rebel: "REBEL",
  lover: "LOVER",
  caregiver: "CAREGIVER",
  magician: "MAGICIAN",
  jester: "JESTER",
};

function asStringList(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => String(x).trim().toLowerCase()).filter(Boolean);
}

export function isIndividualLabItem(
  item: ToolboxMemberLabItem,
  locale: "fr" | "en",
): boolean {
  const cfg = item.widget_config || {};
  if (cfg.distribution_mode === "individual") return true;
  const why = extractWhyThisForYou(cfg, locale);
  if (why && why.trim().length > 0) return true;
  if (typeof cfg.parent_template_key === "string" && cfg.parent_template_key.trim()) return true;
  if (asStringList(cfg.archetype_targets).length > 0) return true;
  if (asStringList(cfg.shadow_targets).length > 0) return true;
  return false;
}

export function resolveGeometryCode(item: ToolboxMemberLabItem): RunePrincipleCode {
  const cfg = item.widget_config || {};
  const shadows = asStringList(cfg.shadow_targets);
  const archetypes = asStringList(cfg.archetype_targets);
  for (const key of [...shadows, ...archetypes]) {
    const mapped = GEOMETRY_ALIASES[key];
    if (mapped) return mapped;
  }
  return "AEGIS";
}

/** Short “passage visé” label — only from real fields, never invented. */
export function resolvePassageLabel(
  item: ToolboxMemberLabItem,
  locale: "fr" | "en",
): string | null {
  const cfg = item.widget_config || {};
  const tag = typeof cfg.mechanism_tag === "string" ? cfg.mechanism_tag.trim() : "";
  if (tag) return tag.replace(/_/g, " ");
  const shadows = asStringList(cfg.shadow_targets);
  if (shadows.length) {
    return locale === "en"
      ? `Shadow · ${shadows.map((s) => s[0]?.toUpperCase() + s.slice(1)).join(", ")}`
      : `Ombre · ${shadows.map((s) => s[0]?.toUpperCase() + s.slice(1)).join(", ")}`;
  }
  const archetypes = asStringList(cfg.archetype_targets);
  if (archetypes.length) {
    return locale === "en"
      ? `Archetype · ${archetypes.map((s) => s[0]?.toUpperCase() + s.slice(1)).join(", ")}`
      : `Archétype · ${archetypes.map((s) => s[0]?.toUpperCase() + s.slice(1)).join(", ")}`;
  }
  return null;
}

export function isAssignmentPending(
  item: ToolboxMemberLabItem,
  completions: ToolboxMemberLabCompletion[],
): boolean {
  const status = item.user_delivery_status || "active";
  if (status === "waiting") return true;
  const done = completions.find((c) => c.assignment_id === item.id);
  if (!done) return true;
  return done.status !== "completed";
}

/**
 * Outil du jour : première prescription personnelle non terminée,
 * sinon première personnelle, sinon null.
 */
export function pickToolOfTheDay(
  items: ToolboxMemberLabItem[],
  completions: ToolboxMemberLabCompletion[],
  locale: "fr" | "en",
): ToolboxMemberLabItem | null {
  const personal = items.filter((i) => isIndividualLabItem(i, locale));
  const incomplete = personal.find((i) => isAssignmentPending(i, completions));
  if (incomplete) return incomplete;
  return personal[0] ?? null;
}

export function splitPersonalAndArsenal(
  items: ToolboxMemberLabItem[],
  locale: "fr" | "en",
): { personal: ToolboxMemberLabItem[]; arsenal: ToolboxMemberLabItem[] } {
  const personal: ToolboxMemberLabItem[] = [];
  const arsenal: ToolboxMemberLabItem[] = [];
  for (const item of items) {
    if (isIndividualLabItem(item, locale)) personal.push(item);
    else arsenal.push(item);
  }
  return { personal, arsenal };
}

export function filterVortexItems(items: ToolboxMemberLabItem[]): ToolboxMemberLabItem[] {
  return items.filter((item) => {
    const cfg = item.widget_config || {};
    const organ = cfg.exocortex_organ;
    const vortexSlugs = new Set([
      "stop_protocol",
      "physiological_sigh",
      "breath_physiological_sigh",
      "shake_release",
      "cold_exposure_prep",
      "vagal_hum",
    ]);
    if (organ === "vortex_emergency" || vortexSlugs.has(item.content_type)) return true;
    const sec =
      typeof cfg.duration_sec === "number" && cfg.duration_sec > 0
        ? cfg.duration_sec
        : typeof cfg.step_duration_sec === "number" && Array.isArray(cfg.steps)
          ? cfg.step_duration_sec * cfg.steps.length
          : 120;
    return sec <= 120;
  });
}

export function displayTitle(item: ToolboxMemberLabItem, locale: "fr" | "en"): string {
  const i18n = item.title_i18n;
  if (i18n && typeof i18n === "object") {
    const localized = locale === "en" ? i18n.en : i18n.fr;
    if (localized?.trim()) return localized.trim();
    if (i18n.fr?.trim()) return i18n.fr.trim();
    if (i18n.en?.trim()) return i18n.en.trim();
  }
  return item.title;
}

export type SealReadingKind = "ombre" | "corps" | "hermetisme";

export type SealReading = {
  kind: SealReadingKind;
  titleFr: string;
  titleEn: string;
  body: string;
};

/** Build optional readings from real config only — never invent studies or facts. */
export function resolveSealReadings(
  item: ToolboxMemberLabItem,
  locale: "fr" | "en",
): SealReading[] {
  const cfg = item.widget_config || {};
  const out: SealReading[] = [];
  const shadows = asStringList(cfg.shadow_targets);
  if (shadows.length) {
    const labels = shadows.map((s) => s[0]?.toUpperCase() + s.slice(1)).join(", ");
    out.push({
      kind: "ombre",
      titleFr: "Ombre",
      titleEn: "Shadow",
      body: labT(locale, "toolbox.memberLab.seal.bodyShadow", { labels }),
    });
  }

  const pillar = typeof cfg.pillar === "string" ? cfg.pillar : "";
  const organ = typeof cfg.exocortex_organ === "string" ? cfg.exocortex_organ : "";
  const mechanism = typeof cfg.mechanism_tag === "string" ? cfg.mechanism_tag.trim() : "";
  const isBody =
    pillar === "homeostasie_nerveuse" ||
    organ === "vortex_emergency" ||
    organ === "daily_posture" ||
    /vagal|somatic|breath|sigh/i.test(mechanism);
  if (isBody) {
    const parts: string[] = [];
    if (mechanism) parts.push(mechanism.replace(/_/g, " "));
    if (organ) parts.push(organ.replace(/_/g, " "));
    out.push({
      kind: "corps",
      titleFr: "Corps",
      titleEn: "Body",
      body: labT(locale, "toolbox.memberLab.seal.bodyCorps", {
        detail:
          parts.join(" · ") || labT(locale, "toolbox.memberLab.seal.bodyCorpsFallback"),
      }),
    });
  }

  if (pillar === "alchimie_archetypale" || pillar === "conscience_interface") {
    out.push({
      kind: "hermetisme",
      titleFr: "Hermétisme",
      titleEn: "Hermetic",
      body: labT(locale, "toolbox.memberLab.seal.bodyHermetic", {
        pillar: pillar.replace(/_/g, " "),
      }),
    });
  }

  return out;
}
