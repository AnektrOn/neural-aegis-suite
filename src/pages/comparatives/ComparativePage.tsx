import { Link, Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronLeft } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useSyncPrerenderMetaDescription } from "@/seo/syncPrerenderDescription";
import { AEGIS_TOOLS_SITE_URL } from "@/lib/toolsSite";
import { blogBackLink } from "@/pages/blog/blogDesign";
import { ComparativeLayout } from "./components/ComparativeLayout";
import { ComparativeAuditCta } from "./components/ComparativeAuditCta";
import { ComparativeFaq } from "./components/ComparativeFaq";
import { ComparativeHero } from "./components/ComparativeHero";
import { ComparativeNextSteps } from "./components/ComparativeNextSteps";
import { ComparativeSideNav } from "./components/ComparativeSideNav";
import { ComparativeTakeaways } from "./components/ComparativeTakeaways";
import { getComparativeByPath } from "./comparativeRegistry";
import {
  comparativeArticleColumn,
  comparativeBottomGrid,
  comparativeContentGrid,
  comparativePageMain,
  comparativeProseWrap,
} from "./comparativeDesign";
import type { ComparativeLocale } from "./types";

function localeFromApp(locale: string): ComparativeLocale {
  return locale === "en" ? "en" : "fr";
}

export default function ComparativePage() {
  const { pathname } = useLocation();
  const { locale: appLocale } = useLanguage();
  const locale = localeFromApp(appLocale);
  const page = getComparativeByPath(pathname);

  if (!page) {
    return <Navigate to="/comparatifs" replace />;
  }

  const seo = page.seo[locale];
  const hasPrerenderDescription = useSyncPrerenderMetaDescription(seo.description);
  const canonical = `${AEGIS_TOOLS_SITE_URL}${page.path}`;
  const takeaways = page.takeaways[locale];
  const faq = page.faq[locale];
  const tool = page.relatedTool;
  const toolHref = tool?.path;
  const toolLabel = tool ? tool.label[locale] : undefined;
  const toc = page.toc?.[locale] ?? [];

  const faqJsonLd = {
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const graphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "AEGIS & LOGOS",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          price: "130.00",
          priceCurrency: "EUR",
          priceValidUntil: "2027-12-31",
        },
        description:
          locale === "fr"
            ? "Exocortex décisionnel souverain et sparring vocal socratique pour dirigeants."
            : "Sovereign decision exocortex and socratic voice sparring for executives.",
      },
      faqJsonLd,
    ],
  };

  return (
    <ComparativeLayout>
      <Helmet>
        <title>{`${seo.title} | AEGIS`}</title>
        {hasPrerenderDescription ? null : <meta name="description" content={seo.description} />}
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonical} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <script type="application/ld+json">{JSON.stringify(graphJsonLd)}</script>
      </Helmet>

      <main className={comparativePageMain}>
        <nav aria-label={locale === "fr" ? "Fil d'Ariane" : "Breadcrumb"}>
          <Link to="/comparatifs" className={blogBackLink}>
            <ChevronLeft className="h-4 w-4 shrink-0 text-[#BC9746]" aria-hidden />
            {locale === "fr" ? "Comparatifs" : "Comparisons"}
          </Link>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
            {locale === "fr" ? "Accueil" : "Home"} › {locale === "fr" ? "Comparatifs" : "Comparisons"} ›{" "}
            <span className="text-[#9CA3AF]">{page.id}</span>
          </p>
        </nav>

        <article className="mt-6">
          <ComparativeHero
            page={page}
            locale={locale}
            toolHref={toolHref}
            toolLabel={toolLabel}
          />

          <ComparativeTakeaways items={takeaways} locale={locale} />

          <div className={comparativeContentGrid}>
            <div className={`${comparativeArticleColumn} ${comparativeProseWrap}`}>
              {page.renderBody(locale)}
            </div>
            {toc.length > 0 ? <ComparativeSideNav items={toc} locale={locale} /> : null}
          </div>

          <div className={comparativeBottomGrid}>
            <ComparativeFaq items={faq} locale={locale} />
            <ComparativeNextSteps locale={locale} toolHref={toolHref} toolLabel={toolLabel} />
          </div>

          <ComparativeAuditCta locale={locale} />
        </article>
      </main>
    </ComparativeLayout>
  );
}