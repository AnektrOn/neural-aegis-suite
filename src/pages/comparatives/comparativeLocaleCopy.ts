import type { ComparativeLocale } from "./types";

export function t(locale: ComparativeLocale, fr: string, en: string): string {
  return locale === "en" ? en : fr;
}