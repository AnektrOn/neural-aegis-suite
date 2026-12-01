import { BookOpen } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SeoHelmet } from "@/seo/SeoHelmet";
import { BLOG_HUB_SEO_COPY } from "@/seo/seoPages";
import { seoCanonical } from "@/seo/site";
import { blogKicker, blogLead, blogTitle } from "./blogDesign";
import { BlogLayout } from "./components/BlogLayout";
import { BlogPostCard } from "./components/BlogPostCard";
import { listBlogArticles } from "./blogRegistry";
import type { BlogLocale } from "./types";

const hubCopy = {
  fr: {
    title: "Blog",
    lead: "Articles courts sur la décision, le design des outils et ce que nous apprenons en construisant AEGIS.",
  },
  en: {
    title: "Blog",
    lead: "Short reads on decision-making, tool design, and what we learn building AEGIS.",
  },
} as const;

function localeFromApp(locale: string): BlogLocale {
  return locale === "en" ? "en" : "fr";
}

export default function BlogHubPage() {
  const { locale: appLocale } = useLanguage();
  const locale = localeFromApp(appLocale);
  const copy = hubCopy[locale];
  const posts = listBlogArticles();
  const canonical = seoCanonical("/blog");

  return (
    <BlogLayout>
      <SeoHelmet
        variant="page"
        title={BLOG_HUB_SEO_COPY.title}
        description={BLOG_HUB_SEO_COPY.description}
        canonical={canonical}
        ogTitle={BLOG_HUB_SEO_COPY.ogTitle}
        pageName={BLOG_HUB_SEO_COPY.h1}
      />

      <main className="relative mx-auto max-w-5xl px-4 py-12 pb-20 md:px-6">
        <div className="flex items-center gap-3">
          <BookOpen className="h-7 w-7 text-[#BC9746]" aria-hidden />
          <p className={blogKicker}>AEGIS</p>
        </div>
        <h1 className={`${blogTitle} mt-4`}>{copy.title}</h1>
        <p className={`${blogLead} mt-4 max-w-2xl`}>{copy.lead}</p>

        {posts.length === 0 ? (
          <p className="mt-12 text-sm text-[#9CA3AF]">
            {locale === "fr"
              ? "Aucun article pour l'instant."
              : "No articles yet."}
          </p>
        ) : (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2" aria-label={locale === "fr" ? "Articles" : "Articles"}>
            {posts.map((article) => (
              <li key={article.id}>
                <BlogPostCard article={article} locale={locale} />
              </li>
            ))}
          </ul>
        )}
      </main>
    </BlogLayout>
  );
}