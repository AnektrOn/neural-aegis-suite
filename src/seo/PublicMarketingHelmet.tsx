import { Helmet } from "react-helmet-async";
import { useSyncPrerenderMetaDescription } from "@/seo/syncPrerenderDescription";
import { SEO_DEFAULT_LOCALE, SEO_OG_IMAGE, SEO_OG_IMAGE_HEIGHT, SEO_OG_IMAGE_WIDTH } from "@/seo/site";

type Props = {
  title: string;
  description: string;
  canonical: string;
  ogType?: "website" | "article";
  /** ISO 8601 — machine-readable dates for articles */
  datePublished?: string;
  dateModified?: string;
};

export function PublicMarketingHelmet({
  title,
  description,
  canonical,
  ogType = "website",
  datePublished,
  dateModified,
}: Props) {
  const hasPrerenderDescription = useSyncPrerenderMetaDescription(description);
  const pageTitle = `${title} | AEGIS`;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      {hasPrerenderDescription ? null : <meta name="description" content={description} />}
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="AEGIS" />
      <meta property="og:locale" content={SEO_DEFAULT_LOCALE} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={SEO_OG_IMAGE} />
      <meta property="og:image:width" content={String(SEO_OG_IMAGE_WIDTH)} />
      <meta property="og:image:height" content={String(SEO_OG_IMAGE_HEIGHT)} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SEO_OG_IMAGE} />
      {datePublished ? <meta property="article:published_time" content={datePublished} /> : null}
      {dateModified ? <meta property="article:modified_time" content={dateModified} /> : null}
    </Helmet>
  );
}