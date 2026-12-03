import { comparativeSideNav } from "../comparativeDesign";
import type { ComparativeLocale } from "../types";

export type ComparativeTocItem = {
  id: string;
  label: string;
};

export function ComparativeSideNav({
  items,
  locale,
}: {
  items: ComparativeTocItem[];
  locale: ComparativeLocale;
}) {
  return (
    <nav className={comparativeSideNav} aria-labelledby="comparative-toc-title">
      <p
        id="comparative-toc-title"
        className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#BC9746]"
      >
        {locale === "fr" ? "Dans ce comparatif" : "On this page"}
      </p>
      <ol className="mt-4 space-y-2 border-l border-white/10 pl-3">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="group flex gap-2 text-sm text-[#9CA3AF] transition hover:text-white"
            >
              <span className="font-mono text-[10px] text-[#6b7280] group-hover:text-[#BC9746]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="leading-snug">{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}