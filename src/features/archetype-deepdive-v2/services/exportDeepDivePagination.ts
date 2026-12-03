/**
 * Choose PDF page breaks at visual block boundaries whenever possible.
 * Heights are expressed in the same unit (CSS pixels or canvas pixels).
 */
export function chooseExportPageBreaks(
  totalHeight: number,
  pageHeight: number,
  candidates: number[],
): number[] {
  if (totalHeight <= 0 || pageHeight <= 0) return [0, Math.max(0, totalHeight)];

  const safe = Array.from(new Set(candidates
    .filter((value) => Number.isFinite(value) && value > 0 && value < totalHeight)
    .map((value) => Math.round(value))))
    .sort((a, b) => a - b);

  const breaks = [0];
  let start = 0;

  while (totalHeight - start > pageHeight) {
    const target = start + pageHeight;
    const minimumUsefulHeight = start + pageHeight * 0.42;
    const boundary = safe
      .filter((value) => value >= minimumUsefulHeight && value <= target)
      .at(-1);
    const next = boundary ?? Math.round(target);
    breaks.push(next);
    start = next;
  }

  breaks.push(Math.round(totalHeight));
  return breaks;
}
