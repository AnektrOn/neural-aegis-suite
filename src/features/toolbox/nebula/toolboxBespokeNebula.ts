/** Multi-field bespoke widgets — matter tray + scrollable widget body. */

export const BESPOKE_NEBULA_SLUGS = new Set([
  "dialogue_parts",
  "decision_matrix",
  "empathy_perspective",
  "shadow_checkin",
]);

export function isBespokeNebulaSlug(slug: string): boolean {
  return BESPOKE_NEBULA_SLUGS.has(slug);
}