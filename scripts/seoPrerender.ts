import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import type { ReactNode } from "react";
import {
  buildHttp404PageRecords,
  buildLoginRequiredNoindexRecords,
  buildNoindexPageRecords,
  BLOG_HUB_SEO_COPY,
  buildToolsHubPageRecord,
  getStaticIndexablePages,
  type SeoPageRecord,
} from "../src/seo/seoPages";
import { buildRobotsTxtBody } from "../src/seo/crawlerPrivatePaths";
import { articleJsonLd, blogPostingJsonLd, faqPageJsonLd, organizationJsonLd } from "../src/seo/schemas";
import { MBTI_ALTERNATIVE_HUB_CARD, MBTI_ALTERNATIVE_ROUTE } from "../src/seo/mbtiAlternativeSeo";
import { SEO_OG_IMAGE } from "../src/seo/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function renderSeoHtml(template: string, page: SeoPageRecord): string {
  const robotsDirective =
    page.noindex || page.indexable === false
      ? page.robots ?? "noindex, nofollow"
      : null;
  const robots = robotsDirective ? `\n    <meta name="robots" content="${robotsDirective}" />` : "";
  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${esc(page.description)}" data-seo-prerender="1" />`,
    )
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(page.canonical)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(page.canonical)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(page.ogTitle)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(page.ogTitle)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${esc(page.ogImage)}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${esc(page.ogImage)}$2`);

  if (robots) {
    out = out.replace("</head>", `${robots}\n  </head>`);
  } else {
    out = out.replace(/\s*<meta name="robots" content="noindex[^"]*" \/>\s*/g, "\n");
  }

  // Remove legacy SoftwareApplication block from template when prerendering
  out = out.replace(
    /<script type="application\/ld\+json">\s*\{[^]*?"@type":"SoftwareApplication"[^]*?\}\s*<\/script>\s*/g,
    "",
  );

  if (page.jsonLd?.length) {
    const ldScripts = page.jsonLd
      .map((ld) => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
      .join("\n    ");
    out = out.replace("</head>", `    ${ldScripts}\n  </head>`);
  }

  return out.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${page.prerenderBody}</div>`,
  );
}

export async function loadDynamicIndexablePages(root: string): Promise<SeoPageRecord[]> {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false },
    resolve: { alias: [{ find: "@", replacement: path.resolve(root, "src") }] },
    esbuild: { jsx: "automatic" },
  });
  try {
    const tools = await server.ssrLoadModule("/src/components/tools/toolsRegistry.ts");
    const blog = await server.ssrLoadModule("/src/pages/blog/blogRegistry.ts");
    const { renderToStaticMarkup } = await import("react-dom/server");
    const { createElement } = await import("react");
    const { StaticRouter } = await import("react-router-dom/server.js");
    const pages: SeoPageRecord[] = [];
    const all = tools.getAllTools() as {
      path: string;
      title: string;
      shortDescription: string;
      hubBlurb: string;
      guide: { plainExplain: string; bestFor: string; outcomes: string[] };
      faq: { question: string; answer: string }[];
      seo: { title: string; description: string };
    }[];

    const toolListHtml = all
      .map(
        (t) =>
          `<li><a href="${t.path}">${esc(t.title)}</a> — ${esc(t.shortDescription)}</li>`,
      )
      .join("");
    pages.push(buildToolsHubPageRecord(toolListHtml));

    const siblingToolLinksHtml = (currentPath: string, take = 4): string => {
      const idx = all.findIndex((x) => x.path === currentPath);
      if (idx === -1) return "";
      const links: string[] = [];
      for (let k = 1; k <= take; k++) {
        const s = all[(idx + k) % all.length]!;
        links.push(`<a href="${s.path}">${esc(s.title)}</a>`);
      }
      return links.join(" · ");
    };

    for (const t of all) {
      pages.push({
        route: t.path,
        indexable: true,
        title: t.seo.title,
        description: t.seo.description,
        ogTitle: t.seo.title,
        h1: t.title,
        canonical: `https://aegis.humancatalystbeacon.com${t.path}`,
        ogLocale: "fr_FR",
        ogImage: SEO_OG_IMAGE,
        faq: t.faq.map((f) => ({ question: f.question, answer: f.answer })),
        prerenderBody: `<main>
<h1>${esc(t.title)}</h1>
<p>${esc(t.shortDescription)}</p>
<p>${esc(t.guide.plainExplain)}</p>
<p>Pour qui : ${esc(t.guide.bestFor)}</p>
<ul>${t.guide.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
<section><h2>Questions fréquentes</h2>
${t.faq.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join("")}
</section>
<p><a href="${t.path}/run">Lancer l'outil</a> · <a href="/tools">Tous les outils</a> · <a href="/quiz">Diagnostic AEGIS</a></p>
<p>Autres outils : ${siblingToolLinksHtml(t.path)}</p>
</main>`,
      });
    }

    const articles = blog.listBlogArticles() as {
      path: string;
      title: { fr: string };
      excerpt: { fr: string };
      seo: { fr: { title: string; description: string } };
      publishedAt?: string;
      renderBody: (locale: "fr") => unknown;
    }[];

    const comparatives = await server.ssrLoadModule("/src/pages/comparatives/comparativeRegistry.ts");
    const comparativePages = comparatives.listComparativePages() as {
      path: string;
      title: { fr: string };
      excerpt: { fr: string };
      seo: { fr: { title: string; description: string } };
      publishedAt?: string;
      lastVerified?: string;
      faq?: { fr: { question: string; answer: string }[] };
      renderBody: (locale: "fr") => unknown;
    }[];

    if (comparativePages.length) {
      const comparativesLastmod =
        comparativePages
          .map((p) => p.lastVerified ?? p.publishedAt?.slice(0, 10))
          .filter(Boolean)
          .sort()
          .reverse()[0] ?? undefined;
      pages.push({
        route: "/comparatifs",
        indexable: true,
        title: comparatives.COMPARATIVES_HUB_SEO.fr.title,
        description: comparatives.COMPARATIVES_HUB_SEO.fr.description,
        ogTitle: comparatives.COMPARATIVES_HUB_SEO.fr.title,
        h1: comparatives.COMPARATIVES_HUB_SEO.fr.h1,
        canonical: "https://aegis.humancatalystbeacon.com/comparatifs",
        ogLocale: "fr_FR",
        ogImage: SEO_OG_IMAGE,
        lastmod: comparativesLastmod,
        jsonLd: [organizationJsonLd()],
        prerenderBody: `<main><h1>${esc(comparatives.COMPARATIVES_HUB_SEO.fr.h1)}</h1><p>${esc(comparatives.COMPARATIVES_HUB_SEO.fr.description)}</p><ul><li><a href="${MBTI_ALTERNATIVE_ROUTE}">${esc(MBTI_ALTERNATIVE_HUB_CARD.fr.title)}</a> — ${esc(MBTI_ALTERNATIVE_HUB_CARD.fr.excerpt)}</li>${comparativePages
          .map(
            (p) =>
              `<li><a href="${p.path}">${esc(p.title.fr)}</a> — ${esc(p.excerpt.fr)}</li>`,
          )
          .join("")}</ul><p><a href="/quiz">Diagnostic AEGIS</a></p></main>`,
      });
      for (const p of comparativePages) {
        const canonical = `https://aegis.humancatalystbeacon.com${p.path}`;
        const published = p.publishedAt ?? `${p.lastVerified ?? "2026-12-03"}T12:00:00.000Z`;
        const modified = p.lastVerified
          ? `${p.lastVerified}T12:00:00.000Z`
          : published;
        const faqFr = p.faq?.fr ?? [];
        pages.push({
          route: p.path,
          indexable: true,
          title: p.seo.fr.title,
          description: p.seo.fr.description,
          ogTitle: p.seo.fr.title,
          h1: p.title.fr,
          canonical,
          ogLocale: "fr_FR",
          ogImage: SEO_OG_IMAGE,
          lastmod: (p.lastVerified ?? p.publishedAt)?.slice(0, 10),
          jsonLd: [
            articleJsonLd({
              headline: p.title.fr,
              description: p.excerpt.fr,
              url: canonical,
              datePublished: published,
              dateModified: modified,
              inLanguage: "fr",
            }),
            ...(faqFr.length ? [faqPageJsonLd(faqFr)] : []),
          ],
          prerenderBody: `<article><h1>${esc(p.title.fr)}</h1><p>${esc(p.excerpt.fr)}</p>${renderToStaticMarkup(
            createElement(StaticRouter, { location: p.path }, p.renderBody("fr") as ReactNode),
          )}</article>`,
        });
      }
    }

    if (articles.length) {
      pages.push({
        route: "/blog",
        indexable: true,
        title: BLOG_HUB_SEO_COPY.title,
        description: BLOG_HUB_SEO_COPY.description,
        ogTitle: BLOG_HUB_SEO_COPY.ogTitle,
        h1: BLOG_HUB_SEO_COPY.h1,
        canonical: "https://aegis.humancatalystbeacon.com/blog",
        ogLocale: "fr_FR",
        ogImage: SEO_OG_IMAGE,
        prerenderBody: `<main><h1>Blog AEGIS</h1><ul>${articles
          .map((a) => `<li><a href="${a.path}">${esc(a.title.fr)}</a> — ${esc(a.excerpt.fr)}</li>`)
          .join("")}</ul></main>`,
      });
      for (const a of articles) {
        const canonical = `https://aegis.humancatalystbeacon.com${a.path}`;
        const published = a.publishedAt ?? "2026-01-01T12:00:00.000Z";
        pages.push({
          route: a.path,
          indexable: true,
          title: a.seo.fr.title,
          description: a.seo.fr.description,
          ogTitle: a.seo.fr.title,
          h1: a.title.fr,
          canonical,
          ogLocale: "fr_FR",
          ogImage: SEO_OG_IMAGE,
          lastmod: a.publishedAt?.slice(0, 10),
          jsonLd: [
            blogPostingJsonLd({
              headline: a.title.fr,
              description: a.excerpt.fr,
              url: canonical,
              datePublished: published,
              dateModified: published,
              inLanguage: "fr",
            }),
          ],
          prerenderBody: `<article><h1>${esc(a.title.fr)}</h1><p>${esc(a.excerpt.fr)}</p>${renderToStaticMarkup(
            createElement(StaticRouter, { location: a.path }, a.renderBody("fr") as ReactNode),
          )}</article>`,
        });
      }
    }

    const runRoutes = all.map((t) => `${t.path}/run`);
    return [...pages, ...buildNoindexPageRecords(runRoutes)];
  } finally {
    await server.close();
  }
}

export function buildSitemap(pages: SeoPageRecord[]): string {
  const indexable = pages.filter((p) => p.indexable);
  const sorted = [...indexable].sort((a, b) => a.canonical.localeCompare(b.canonical));
  const urls = sorted
    .map(
      (p) =>
        `  <url><loc>${p.canonical}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Collect all indexable SEO records (static + registry-driven) for sitemap and prerender. */
export async function collectAllIndexableSeoPages(root: string): Promise<SeoPageRecord[]> {
  const indexableStatic = getStaticIndexablePages();
  const dynamic = await loadDynamicIndexablePages(root);
  const indexableDynamic = dynamic.filter((p) => p.indexable);
  return [...indexableStatic, ...indexableDynamic];
}

/** Build-time static prerender aligned with src/seo/seoPages.ts */
export async function runSeoPrerenderCloseBundle(opts: { root: string; outDir: string }): Promise<void> {
  const { root, outDir } = opts;
  const file = path.join(outDir, "index.html");
  if (!fs.existsSync(file)) return;
  const template = fs.readFileSync(file, "utf8");

  const dynamic = await loadDynamicIndexablePages(root);
  const noindexFromDynamic = dynamic.filter((p) => !p.indexable);
  const http404Pages = buildHttp404PageRecords();
  const loginRequiredNoindex = buildLoginRequiredNoindexRecords();
  const allPages: SeoPageRecord[] = [
    ...(await collectAllIndexableSeoPages(root)),
    ...noindexFromDynamic,
    ...loginRequiredNoindex,
    ...http404Pages,
  ];

  fs.writeFileSync(path.join(outDir, "sitemap.xml"), buildSitemap(allPages));
  fs.writeFileSync(path.join(outDir, "robots.txt"), buildRobotsTxtBody());

  for (const page of allPages) {
    const target =
      page.route === "/" ? file : path.join(outDir, page.route.slice(1), "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, renderSeoHtml(template, page));
  }

  const generic404 = renderSeoHtml(template, http404Pages[0]!);
  fs.writeFileSync(path.join(outDir, "404.html"), generic404);
}