import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogArticleHeroTitle, blogKicker, blogLead } from "@/pages/blog/blogDesign";
import type { ComparativePageMeta } from "../types";
import type { ComparativeLocale } from "../types";
import { comparativeFormatLabel } from "../comparativeFormatLabel";
import { comparativeHeroGrid } from "../comparativeDesign";
import { ComparativeWeightedScoreCard } from "./ComparativeWeightedScoreCard";

type Props = {
  page: ComparativePageMeta;
  locale: ComparativeLocale;
  toolHref?: string;
  toolLabel?: string;
};

export function ComparativeHero({ page, locale, toolHref, toolLabel }: Props) {
  const isFR = locale === "fr";

  return (
    <header className={comparativeHeroGrid}>
      <div className="max-w-3xl lg:max-w-none">
        <p className={blogKicker}>
          {comparativeFormatLabel(page.format, locale)}
          {" · "}
          {isFR ? "Mis à jour le" : "Updated"} {page.lastVerified}
        </p>
        <h1 className={`${blogArticleHeroTitle} mt-4 text-3xl md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]`}>
          {page.title[locale]}
        </h1>
        <p className={`${blogLead} mt-5 max-w-2xl text-base md:text-lg lg:max-w-none`}>{page.excerpt[locale]}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/quiz"
            className="btn-solaire inline-flex min-h-11 items-center gap-2 px-6 py-2.5 text-sm font-semibold"
          >
            {isFR ? "Audit 30 questions — gratuit" : "Free 30-question audit"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          {toolHref && toolLabel ? (
            <Link
              to={toolHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm text-[#D1D5DB] transition hover:border-[#BC9746]/40 hover:text-white"
            >
              {toolLabel}
            </Link>
          ) : null}
        </div>
      </div>

      <ComparativeWeightedScoreCard board={page.scoreBoard} locale={locale} />
    </header>
  );
}