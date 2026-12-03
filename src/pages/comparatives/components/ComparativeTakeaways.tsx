import { Check } from "lucide-react";
import { comparativeTakeawayCard, comparativeTakeawayGrid } from "../comparativeDesign";
import type { ComparativeLocale } from "../types";

export function ComparativeTakeaways({
  items,
  locale,
}: {
  items: string[];
  locale: ComparativeLocale;
}) {
  return (
    <section aria-labelledby="comparative-takeaways-heading" className={comparativeTakeawayGrid}>
      <h2 id="comparative-takeaways-heading" className="sr-only">
        {locale === "fr" ? "Synthèse rapide" : "Key takeaways"}
      </h2>
      {items.map((text) => (
        <div key={text} className={comparativeTakeawayCard}>
          <span
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#BC9746]/40 bg-[#BC9746]/10"
            aria-hidden
          >
            <Check className="h-3.5 w-3.5 text-[#BC9746]" />
          </span>
          <p className="text-sm leading-relaxed text-[#E8D5A8]/90">{text}</p>
        </div>
      ))}
    </section>
  );
}