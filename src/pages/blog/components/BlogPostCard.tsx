import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogArticleMeta } from "../types";
import type { BlogLocale } from "../types";
import {
  blogCardTitle,
  blogGlassCard,
  blogKicker,
  blogReadLink,
} from "../blogDesign";

type Props = {
  article: BlogArticleMeta;
  locale: BlogLocale;
};

export function BlogPostCard({ article, locale }: Props) {
  const dateLabel = new Date(article.publishedAt).toLocaleDateString(
    locale === "en" ? "en-US" : "fr-FR",
    { year: "numeric", month: "short", day: "numeric" },
  );
  const readLabel =
    locale === "fr"
      ? `${article.readingMinutes} min`
      : `${article.readingMinutes} min read`;

  return (
    <article className={`flex h-full flex-col ${blogGlassCard}`}>
      <p className={blogKicker}>{article.category[locale]}</p>
      <h2 className={`mt-2 ${blogCardTitle}`}>
        <Link to={article.path} className="text-white hover:text-[#BC9746]">
          {article.title[locale]}
        </Link>
      </h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#9CA3AF]">
        {article.excerpt[locale]}
      </p>
      <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-wide text-[#9CA3AF]">
          <span className="inline-flex min-h-8 items-center gap-1">
            <Calendar className="h-3 w-3 text-[#BC9746]" aria-hidden />
            <time dateTime={article.publishedAt}>{dateLabel}</time>
          </span>
          <span className="inline-flex min-h-8 items-center gap-1">
            <Clock className="h-3 w-3 text-[#BC9746]" aria-hidden />
            {readLabel}
          </span>
        </div>
        <Link to={article.path} className={blogReadLink}>
          {locale === "fr" ? "Lire" : "Read"}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </footer>
    </article>
  );
}