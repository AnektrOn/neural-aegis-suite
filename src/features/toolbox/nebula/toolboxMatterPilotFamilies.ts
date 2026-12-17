import { BODY_MOVE_NEBULA_SLUGS, BODY_SCAN_NEBULA_SLUGS } from "./toolboxBodyNebula";
import { BESPOKE_NEBULA_SLUGS } from "./toolboxBespokeNebula";
import { JOURNAL_NEBULA_SLUGS } from "./toolboxJournalNebula";
import { MICRO_PRACTICE_MATTER_SLUGS } from "./toolboxMicroNebula";
import { SEQUENCE_NEBULA_SLUGS } from "./toolboxSequenceNebula";
import { isAudioVisualSlug, isMatterVisualSlug, visualLanguageForSlug } from "./toolboxNebulaVisuals";

export type MatterPilotFamilyId =
  | "breath"
  | "body_scan"
  | "movement"
  | "visualization"
  | "attend"
  | "journal"
  | "gratitude"
  | "affirmations"
  | "intention"
  | "bespoke"
  | "shell"
  | "audio"
  | "widget"
  | "unknown";

const BREATH = new Set([
  "breathwork",
  "breath_box",
  "breath_coherence",
  "physiological_sigh",
  "vagal_hum",
]);
const VIZ = new Set(["visualization", "safe_place", "open_monitoring"]);
const ATTEND = new Set(["focus_introspectif"]);
const GRATITUDE = new Set(["gratitude", "gratitude_triple"]);
const AFFIRM = new Set(["affirmations", "affirmations_cycle"]);
const INTENTION = new Set(["intention", "intention_morning"]);
const SHELL = new Set(["course", "external_link"]);
const INTERRUPT = new Set(["stop_protocol", "stop_rumination"]);

/** Dev / lab: which matter (or special) pilot renders this slug. */
export function matterPilotFamilyForSlug(slug: string): MatterPilotFamilyId {
  if (INTERRUPT.has(slug)) return "widget";
  if (isAudioVisualSlug(slug)) return "audio";
  if (SHELL.has(slug)) return "shell";
  if (!isMatterVisualSlug(slug)) return "unknown";

  if (BREATH.has(slug)) return "breath";
  if (BODY_SCAN_NEBULA_SLUGS.has(slug)) return "body_scan";
  if (VIZ.has(slug)) return "visualization";
  if (ATTEND.has(slug)) return "attend";
  if (GRATITUDE.has(slug)) return "gratitude";
  if (AFFIRM.has(slug)) return "affirmations";
  if (INTENTION.has(slug)) return "intention";
  if (JOURNAL_NEBULA_SLUGS.has(slug)) return "journal";
  if (BESPOKE_NEBULA_SLUGS.has(slug)) return "bespoke";
  if (
    BODY_MOVE_NEBULA_SLUGS.has(slug) ||
    SEQUENCE_NEBULA_SLUGS.has(slug) ||
    MICRO_PRACTICE_MATTER_SLUGS.has(slug)
  ) {
    return "movement";
  }

  return "bespoke";
}

export function visualLanguageLabelKey(slug: string): string {
  const visual = visualLanguageForSlug(slug);
  return `toolbox.typeDesign.visual.${visual}`;
}

export function matterPilotFamilyLabelKey(family: MatterPilotFamilyId): string {
  return `toolbox.typeDesign.pilot.${family}`;
}