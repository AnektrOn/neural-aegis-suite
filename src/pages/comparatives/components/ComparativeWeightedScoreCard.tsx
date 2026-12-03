import { Link } from "react-router-dom";
import { pickComparativeText, type ComparativeLocale, type ComparativeScoreBoard } from "../types";
import { comparativeFactSheet } from "../comparativeDesign";

const TICKS = [0, 2, 4, 6, 8, 10] as const;

type Props = {
  board: ComparativeScoreBoard;
  locale: ComparativeLocale;
};

export function ComparativeWeightedScoreCard({ board, locale }: Props) {
  const isFR = locale === "fr";
  const vendors = [...board.vendors].sort((a, b) => b.score - a.score);

  return (
    <div className="relative w-full min-w-0 lg:justify-self-stretch">
      <div
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-[#BC9746]/6 blur-3xl"
        aria-hidden
      />
      <div className={`${comparativeFactSheet} relative`}>
        <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
            {board.axisLabel[locale]}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
            {vendors.length} {isFR ? "solutions" : "providers"}
          </p>
        </div>

        <ul className="mt-5 space-y-3.5" aria-label={isFR ? "Scores pondérés" : "Weighted scores"}>
          {vendors.map((vendor) => {
            const widthPct = Math.min(100, Math.max(0, (vendor.score / 10) * 100));
            return (
              <li
                key={vendor.shortLabel}
                className="grid items-center gap-x-2.5 gap-y-1 sm:grid-cols-[8.5rem_minmax(0,1fr)_2.75rem]"
              >
                <div className="flex min-w-0 items-center gap-2 sm:col-start-1">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[9px] font-bold text-white"
                    style={{ backgroundColor: vendor.iconBg ?? "rgba(255,255,255,0.12)" }}
                    aria-hidden
                  >
                    {vendor.shortLabel}
                  </span>
                  <span className="truncate text-xs font-semibold text-white sm:text-sm">
                    {pickComparativeText(vendor.name, locale)}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/10 sm:col-start-2">
                  <div
                    className={
                      vendor.highlight
                        ? "h-full rounded-full bg-gradient-to-r from-[#7a5f28] via-[#BC9746] to-[#d4ae6a]"
                        : "h-full rounded-full bg-white/28"
                    }
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
                <span
                  className={
                    vendor.highlight
                      ? "text-right font-mono text-sm font-semibold tabular-nums text-[#E8D5A8] sm:col-start-3"
                      : "text-right font-mono text-sm tabular-nums text-[#9CA3AF] sm:col-start-3"
                  }
                >
                  {vendor.score.toFixed(1)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 border-t border-white/10 pt-3 sm:ml-[8.5rem] sm:pl-2.5">
          <div className="flex justify-between font-mono text-[9px] text-[#6b7280]">
            {TICKS.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>

        <p className="mt-4 border-t border-white/8 pt-4 text-xs leading-relaxed text-[#6b7280]">
          {board.methodologyNote[locale]}{" "}
          <Link to="#comparison" className="text-[#BC9746] underline-offset-2 hover:underline">
            {isFR ? "Tableau détaillé" : "Full table"}
          </Link>
        </p>
      </div>
    </div>
  );
}