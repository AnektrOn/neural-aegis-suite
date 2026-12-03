import type { ComparativeLocale, ComparativePageMeta } from "./types";

export function comparativeFormatLabel(
  format: ComparativePageMeta["format"],
  locale: ComparativeLocale,
): string {
  const isFR = locale === "fr";
  switch (format) {
    case "vs":
      return isFR ? "Comparatif" : "Head-to-head";
    case "alternative":
      return isFR ? "Alternative" : "Alternative";
    case "solution":
      return isFR ? "Guide pratique" : "Practical guide";
    case "roundup":
      return isFR ? "Panorama" : "Roundup";
    default:
      return isFR ? "Comparatif" : "Comparison";
  }
}