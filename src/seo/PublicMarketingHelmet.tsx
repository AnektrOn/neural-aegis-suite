import { Helmet } from "react-helmet-async";
import { useSyncPrerenderMetaDescription } from "@/seo/syncPrerenderDescription";
import { SEO_OG_IMAGE } from "@/seo/site";

type Props = {
  title: string;
  description: string;
  canonical: string;
  ogType?: "website" | "article";
};

export function PublicMarketingHelmet({
  title,
  description,
  canonical,
  ogType = "website",
}: Props) {
  const hasPrerenderDescription = useSyncPrerenderMetaDescription(description);

  return (
    <Helmet>
      <title>{`${title} | AEGIS`}</title>
      {hasPrerenderDescription ? null : <meta name="description" content={description} />}
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={SEO_OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SEO_OG_IMAGE} />
    </Helmet>
  );
}