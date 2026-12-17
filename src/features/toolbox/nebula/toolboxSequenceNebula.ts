/** Ritual / checklist / weekly intention — same step UX as matter movement. */
export const SEQUENCE_NEBULA_SLUGS = new Set([
  "intention_week",
  "ritual_sequence",
  "habit_checkbox",
]);

export function isSequenceNebulaSlug(slug: string): boolean {
  return SEQUENCE_NEBULA_SLUGS.has(slug);
}