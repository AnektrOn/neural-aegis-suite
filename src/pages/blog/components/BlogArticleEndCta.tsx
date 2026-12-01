import { Link } from "react-router-dom";
import { ArrowRight, Calculator, ClipboardList } from "lucide-react";
import { blogKicker, blogReadLink } from "../blogDesign";
import type { BlogLocale } from "../types";

type Props = {
  locale: BlogLocale;
};

export function BlogArticleEndCta({ locale }: Props) {
  const isFR = locale === "fr";
  return (
    <aside
      className="blog-article-cta not-prose mt-16 rounded-2xl border border-[#BC9746]/25 bg-gradient-to-br from-[#BC9746]/10 via-white/[0.03] to-transparent p-6 md:p-8"
      aria-label={isFR ? "Continuer" : "Continue"}
    >
      <p className={blogKicker}>{isFR ? "Passer à l'action" : "Next step"}</p>
      <p className="mt-2 font-cormorant-display text-xl leading-snug text-white md:text-2xl">
        {isFR
          ? "Mesurez vos coûts et vos réflexes avant le prochain arbitrage."
          : "Measure your costs and reflexes before the next call."}
      </p>
      <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <li>
          <Link
            to="/quiz"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#BC9746]/40 bg-[#BC9746]/15 px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#BC9746] transition-colors hover:bg-[#BC9746]/25 sm:w-auto"
          >
            <ClipboardList className="h-4 w-4" aria-hidden />
            {isFR ? "Audit 30 questions" : "30-question audit"}
          </Link>
        </li>
        <li>
          <Link
            to="/tools"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D1D5DB] transition-colors hover:border-[#BC9746]/35 hover:text-white sm:w-auto"
          >
            <Calculator className="h-4 w-4 text-[#BC9746]" aria-hidden />
            {isFR ? "Outils dirigeant" : "Executive tools"}
          </Link>
        </li>
        <li>
          <Link to="/pricing" className={`${blogReadLink} min-h-11 px-2`}>
            {isFR ? "Tarifs LOGOS" : "LOGOS pricing"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </li>
      </ul>
    </aside>
  );
}