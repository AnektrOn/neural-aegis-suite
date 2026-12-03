import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { COMPARATIVES_HUB_SEO, COMPARATIVES_HUB_UI } from "./comparativeHubCopy";
import { listComparativeCatalogPages } from "./comparativePageCatalog";
import { ComparativeLayout } from "./components/ComparativeLayout";
import { comparativeFormatLabel } from "./comparativeFormatLabel";
import { comparativePageMain } from "./comparativeDesign";
import { toolsBento, toolsTitle } from "@/components/tools/toolsDesign";
import { AEGIS_TOOLS_SITE_URL } from "@/lib/toolsSite";
import type { ComparativeLocale } from "./types";

function localeFromApp(locale: string): ComparativeLocale {
  return locale === "en" ? "en" : "fr";
}

export default function ComparativesHubPage() {
  const { locale: appLocale } = useLanguage();
  const locale = localeFromApp(appLocale);
  const seo = COMPARATIVES_HUB_SEO[locale];
  const ui = COMPARATIVES_HUB_UI[locale];
  const pages = listComparativeCatalogPages();
  const canonical = `${AEGIS_TOOLS_SITE_URL}/comparatifs`;

  return (
    <ComparativeLayout>
      <Helmet>
        <title>{`${seo.title} | AEGIS`}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <main className={comparativePageMain}>
        <header className="max-w-3xl">
          <h1 className={toolsTitle}>{seo.h1}</h1>
          <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">{seo.description}</p>
          <Link
            to="/quiz"
            className="btn-solaire mt-8 inline-flex min-h-11 items-center gap-2 px-6 text-sm font-semibold"
          >
            {ui.ctaAudit}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </header>

        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {pages.map((p) => (
            <li key={p.id} className="h-full">
              <Link
                to={p.path}
                className={`${toolsBento} flex h-full flex-col p-6 transition hover:border-[#BC9746]/40`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#BC9746]">
                  {comparativeFormatLabel(p.format, locale)}
                </p>
                <h2 className="mt-2 text-lg font-semibold text-white">{p.title[locale]}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#9CA3AF]">{p.excerpt[locale]}</p>
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {p.takeaways[locale].slice(0, 2).map((t) => (
                    <li key={t} className="text-xs text-[#D1D5DB]">
                      · {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#BC9746]">
                  {ui.readCard}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </ComparativeLayout>
  );
}