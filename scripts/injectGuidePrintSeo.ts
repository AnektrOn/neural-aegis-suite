import { SEO_OG_IMAGE } from "../src/seo/site";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export type GuidePrintSeo = {
  title: string;
  description: string;
  canonicalRoute: string;
};

/** Print-friendly .html in /public/guides — noindex, canonical points at the SPA route. */
export function injectGuidePrintSeo(fullHtml: string, seo: GuidePrintSeo): string {
  const canonical = `https://aegis.humancatalystbeacon.com${seo.canonicalRoute}`;
  const block = `
  <meta name="description" content="${esc(seo.description)}" />
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="AEGIS" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${esc(seo.title)}" />
  <meta property="og:description" content="${esc(seo.description)}" />
  <meta property="og:image" content="${SEO_OG_IMAGE}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(seo.title)}" />
  <meta name="twitter:description" content="${esc(seo.description)}" />
  <meta name="twitter:image" content="${SEO_OG_IMAGE}" />
`;
  return fullHtml.replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>${block}`);
}