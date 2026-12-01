import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { BlogArticleMeta } from "../types";
import type { BlogLocale } from "../types";
import { blogCardTitle, blogKicker, blogReadLink } from "../blogDesign";

type Props = {
  locale: BlogLocale;
  currentId: string;
  articles: BlogArticleMeta[];
};

export function BlogArticleRelated({ locale, currentId, articles }: Props) {
  const related = articles.filter((a) => a.id !== currentId).slice(0, 2);
  if (related.length === 0) return null;

  const isFR = locale === "fr";
  return (
    <section className="not-prose mt-16 border-t border-white/10 pt-12" aria-labelledby="blog-related-heading">
      <h2 id="blog-related-heading" className={blogKicker}>
        {isFR ? "À lire ensuite" : "Read next"}
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {related.map((a) => (
          <li
            key={a.id}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#BC9746]/30"
          >
            <p className={`${blogKicker} text-[10px]`}>{a.category[locale]}</p>
            <h3 className={`mt-2 ${blogCardTitle} text-lg`}>
              <Link to={a.path} className="text-white hover:text-[#BC9746]">
                {a.title[locale]}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-[#9CA3AF]">{a.excerpt[locale]}</p>
            <Link to={a.path} className={`${blogReadLink} mt-4 inline-flex`}>
              {isFR ? "Lire" : "Read"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}