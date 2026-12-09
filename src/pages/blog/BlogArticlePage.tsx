import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PublicMarketingHelmet } from "@/seo/PublicMarketingHelmet";
import { blogPostingJsonLd } from "@/seo/schemas";
import { Calendar, ChevronLeft, Clock } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { AEGIS_TOOLS_SITE_URL } from "@/lib/toolsSite";
import {
  blogArticleBody,
  blogArticleHero,
  blogArticleHeroTitle,
  blogArticleLead,
  blogArticlePageMain,
  blogBackLink,
  blogChip,
  blogKicker,
} from "./blogDesign";
import { BlogLayout } from "./components/BlogLayout";
import { BlogArticleEndCta } from "./components/BlogArticleEndCta";
import { BlogArticleRelated } from "./components/BlogArticleRelated";
import { getBlogArticleBySlug, listBlogArticles } from "./blogRegistry";
import type { BlogLocale } from "./types";

function localeFromApp(locale: string): BlogLocale {
  return locale === "en" ? "en" : "fr";
}

export default function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale: appLocale } = useLanguage();
  const locale = localeFromApp(appLocale);

  const article = slug ? getBlogArticleBySlug(slug) : undefined;
  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const seo = article.seo[locale];
  const canonical = `${AEGIS_TOOLS_SITE_URL}${article.path}`;
  const published = article.publishedAt;
  const dateLabel = new Date(article.publishedAt).toLocaleDateString(
    locale === "en" ? "en-US" : "fr-FR",
    { year: "numeric", month: "long", day: "numeric" },
  );
  const allPosts = listBlogArticles();

  return (
    <BlogLayout>
      <PublicMarketingHelmet
        title={seo.title}
        description={seo.description}
        canonical={canonical}
        ogType="article"
        datePublished={published}
        dateModified={published}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(
            blogPostingJsonLd({
              headline: article.title[locale],
              description: article.excerpt[locale],
              url: canonical,
              datePublished: published,
              dateModified: published,
              inLanguage: locale,
            }),
          )}
        </script>
      </Helmet>

      <main className={blogArticlePageMain}>
        <nav aria-label={locale === "fr" ? "Fil d'Ariane" : "Breadcrumb"}>
          <Link to="/blog" className={blogBackLink}>
            <ChevronLeft className="h-4 w-4 shrink-0 text-[#BC9746]" aria-hidden />
            {locale === "fr" ? "Tous les articles" : "All posts"}
          </Link>
        </nav>

        <article className="mt-6">
          <header className={blogArticleHero}>
            <div className="relative z-[1] flex flex-wrap items-center gap-2">
              <span className={blogKicker}>{article.kicker[locale]}</span>
              <span className="hidden text-white/20 sm:inline" aria-hidden>
                ·
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                {article.category[locale]}
              </span>
            </div>

            <h1 className={`${blogArticleHeroTitle} mt-5`}>{article.title[locale]}</h1>
            <p className={blogArticleLead}>{article.excerpt[locale]}</p>

            <div className="relative z-[1] mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <span className={blogChip}>
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#BC9746]" aria-hidden />
                <time dateTime={article.publishedAt}>{dateLabel}</time>
              </span>
              <span className={blogChip}>
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#BC9746]" aria-hidden />
                {locale === "fr"
                  ? `${article.readingMinutes} min de lecture`
                  : `${article.readingMinutes} min read`}
              </span>
            </div>
          </header>

          <div className={blogArticleBody}>{article.renderBody(locale)}</div>

          <BlogArticleEndCta locale={locale} />
          <BlogArticleRelated locale={locale} currentId={article.id} articles={allPosts} />
        </article>
      </main>
    </BlogLayout>
  );
}