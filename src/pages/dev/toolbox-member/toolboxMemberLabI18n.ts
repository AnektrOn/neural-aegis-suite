import type { Locale, TranslationKey } from "@/i18n/translations";
import { translations } from "@/i18n/translations";

/** Translate with an explicit locale (lab subviews pass `fr` | `en` from LanguageContext). */
export function labT(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  let str: string = translations[key]?.[locale] ?? translations[key]?.fr ?? String(key);
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
  }
  return str;
}

export function labLocale(locale: string): Locale {
  return locale === "en" ? "en" : "fr";
}