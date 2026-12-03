import type { ReactNode } from "react";

export type ComparativeLocale = "fr" | "en";

export type ComparativeFormat = "alternative" | "vs" | "roundup" | "solution";

export interface ComparativeFaqItem {
  question: string;
  answer: string;
}

export type ComparativeLocalizedText = { fr: string; en: string };

export interface CompareRow {
  criterion: ComparativeLocalizedText;
  incumbent: ComparativeLocalizedText;
  aegis: ComparativeLocalizedText;
}

export function pickComparativeText(
  value: ComparativeLocalizedText | string,
  locale: ComparativeLocale,
): string {
  if (typeof value === "string") return value;
  return value[locale] ?? value.fr;
}

export interface ComparativeVendorScore {
  name: string | ComparativeLocalizedText;
  shortLabel: string;
  score: number;
  highlight?: boolean;
  iconBg?: string;
}

export interface ComparativeScoreBoard {
  axisLabel: { fr: string; en: string };
  vendors: ComparativeVendorScore[];
  methodologyNote: { fr: string; en: string };
}

export interface ComparativePageMeta {
  id: string;
  path:
    | `/alternatives/${string}`
    | `/vs/${string}`
    | `/comparatif/${string}`
    | `/solutions/${string}`;
  format: ComparativeFormat;
  priority: "P0" | "P1" | "P2";
  publishedAt: string;
  lastVerified: string;
  primaryKeyword: { fr: string; en: string };
  title: { fr: string; en: string };
  excerpt: { fr: string; en: string };
  takeaways: { fr: string[]; en: string[] };
  seo: {
    fr: { title: string; description: string };
    en: { title: string; description: string };
  };
  comparisonRows: CompareRow[];
  scoreBoard: ComparativeScoreBoard;
  faq: { fr: ComparativeFaqItem[]; en: ComparativeFaqItem[] };
  relatedTool?: {
    path: string;
    label: { fr: string; en: string };
  };
  toc?: {
    fr: { id: string; label: string }[];
    en: { id: string; label: string }[];
  };
  renderBody: (locale: ComparativeLocale) => ReactNode;
}