/** Micro-practice slugs routed to ToolboxMatterMovement (step/timer overlay). */

export const MICRO_PRACTICE_MATTER_SLUGS = new Set([
  "micro_practice",
  "belief_reframe",
  "if_then_plan",
  "archetype_mirror",
  "light_quality_practice",
  "symbol_encounter",
  "boundary_practice",
  "sacred_no",
  "energy_ledger",
  "synchronicity_log",
  "relation_repair",
  "social_micro_action",
]);

export function isMicroPracticeMatterSlug(slug: string): boolean {
  return MICRO_PRACTICE_MATTER_SLUGS.has(slug);
}