import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ComparativeLocale } from "../types";

export function ComparativeAuditCta({ locale }: { locale: ComparativeLocale }) {
  const isFR = locale === "fr";
  return (
    <aside
      className="not-prose mt-14 overflow-hidden rounded-2xl border border-[#BC9746]/25 bg-[#0a0b0d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:p-8"
      aria-labelledby="comparative-audit-heading"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,1fr)] lg:items-center">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#BC9746]">
            {isFR ? "Crash-test souverain" : "Sovereign crash-test"}
          </p>
          <h2 id="comparative-audit-heading" className="mt-3 text-xl font-semibold leading-snug text-white md:text-2xl">
            {isFR
              ? "Vous ne pouvez pas corriger un angle mort que vous refusez de mesurer."
              : "You cannot fix a blind spot you refuse to measure."}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
            {isFR
              ? "Avant d'engager des milliers d'euros dans un dispositif partiel, passez l'audit des 30 questions sur la personne qui décide — gratuit, confidentiel, ~5 minutes."
              : "Before spending thousands on a partial fix, take the free 30-question audit on the person who decides — confidential, ~5 minutes."}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 ring-1 ring-[#BC9746]/15">
          <p className="text-xs text-[#6b7280]">
            {isFR ? "Décision sous tension ?" : "Under pressure?"}
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
            <div className="flex min-h-11 flex-1 items-center rounded-lg border border-white/10 bg-black/40 px-4 text-sm text-[#6b7280]">
              {isFR ? "Votre audit en ~5 min…" : "Your audit in ~5 min…"}
            </div>
            <Link
              to="/quiz"
              className="btn-solaire inline-flex min-h-11 shrink-0 items-center justify-center gap-2 px-5 text-sm font-semibold"
            >
              {isFR ? "Commencer" : "Start"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-3 text-[10px] text-[#6b7280]">
            {isFR ? "Sans carte · Résultat immédiat" : "No card · Instant results"}
          </p>
        </div>
      </div>
    </aside>
  );
}