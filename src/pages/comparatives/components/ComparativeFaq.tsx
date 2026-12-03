import type { ComparativeFaqItem, ComparativeLocale } from "../types";

import { comparativePanel } from "../comparativeDesign";

const shell = `not-prose ${comparativePanel}`;
const dt = "text-sm font-semibold text-white";
const dd = "mt-2 text-sm leading-relaxed text-[#9CA3AF]";

export function ComparativeFaq({
  items,
  locale,
}: {
  items: ComparativeFaqItem[];
  locale: ComparativeLocale;
}) {
  return (
    <section className={shell} aria-labelledby="comparative-faq-heading">
      <h2 id="comparative-faq-heading" className="text-lg font-semibold text-white">
        {locale === "fr" ? "Questions fréquentes" : "FAQ"}
      </h2>
      <dl className="mt-6 space-y-6">
        {items.map((item) => (
          <div key={item.question}>
            <dt className={dt}>{item.question}</dt>
            <dd className={dd}>{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}