import { Helmet } from "react-helmet-async";
import type { SeoFaqItem } from "./seoPages";
import { SEO_OG_IMAGE, SEO_OG_IMAGE_HEIGHT, SEO_OG_IMAGE_WIDTH } from "./site";
import {
  faqPageJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  webPageJsonLd,
  webSiteJsonLd,
} from "./schemas";
import { useSyncPrerenderMetaDescription } from "./syncPrerenderDescription";

export type SeoHelmetProps = {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogLocale?: string;
  ogImage?: string;
  noindex?: boolean;
  robots?: "noindex, follow" | "noindex, nofollow";
  /** Home gets Organization + WebSite; other pages WebPage + optional FAQ */
  variant?: "home" | "page";
  pageName?: string;
  faq?: SeoFaqItem[];
};

export function SeoHelmet({
  title,
  description,
  canonical,
  ogTitle,
  ogLocale = "fr_FR",
  ogImage = SEO_OG_IMAGE,
  noindex,
  robots = "noindex, nofollow",
  variant = "page",
  pageName,
  faq,
}: SeoHelmetProps) {
  const hasPrerenderDescription = useSyncPrerenderMetaDescription(description);
  const ogT = ogTitle ?? title;
  const jsonLd: object[] =
    variant === "home"
      ? [
          organizationJsonLd(),
          webSiteJsonLd(),
          webPageJsonLd({ name: title, description, url: canonical }),
          softwareApplicationJsonLd(),
        ]
      : [webPageJsonLd({ name: pageName ?? title, description, url: canonical })];
  if (faq?.length) {
    jsonLd.push(faqPageJsonLd(faq));
  }

  return (
    <Helmet>
      <title>{title}</title>
      {hasPrerenderDescription ? null : <meta name="description" content={description} />}
      {noindex ? <meta name="robots" content={robots} /> : null}
      <link rel="canonical" href={canonical} />
      {variant === "home" ? (
        <>
          <link rel="alternate" hrefLang="fr" href={canonical} />
          <link rel="alternate" hrefLang="en" href={canonical} />
          <link rel="alternate" hrefLang="x-default" href={canonical} />
        </>
      ) : null}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:locale:alternate" content="en_US" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={ogT} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content={String(SEO_OG_IMAGE_WIDTH)} />
      <meta property="og:image:height" content={String(SEO_OG_IMAGE_HEIGHT)} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogT} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {jsonLd.map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
}