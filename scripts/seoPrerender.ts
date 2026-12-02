import fs from "node:fs";
import path from "node:path";
import { createServer, type Plugin } from "vite";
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
import { SEO_OG_IMAGE, SEO_SITE_URL } from "../src/seo/site";
import {
  organizationJsonLd,
  webSiteJsonLd,
  softwareApplicationJsonLd,
  faqPageJsonLd,
} from "../src/seo/schemas";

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

  // Remove all legacy schema blocks from template so we can inject fresh ones
  out = out.replace(
    /<script type="application\/ld\+json">\s*\{[^]*?\}\s*<\/script>\s*/g,
    "",
  );

  // Build structured data for this page
  const structuredData: object[] = [];
  
  if (page.route === "/") {
    // Home page gets Organization, WebSite, WebPage, SoftwareApplication, and FAQ
    structuredData.push(organizationJsonLd());
    structuredData.push(webSiteJsonLd());
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.h1,
      description: page.description,
      url: page.canonical,
      inLanguage: "fr",
      isPartOf: { "@type": "WebSite", url: SEO_SITE_URL, name: "AEGIS" },
      primaryImageOfPage: SEO_OG_IMAGE,
    });
    structuredData.push(softwareApplicationJsonLd());
    if (page.faq?.length) {
      structuredData.push(faqPageJsonLd(page.faq));
    }
  } else if (page.blogPosting) {
    // Blog articles get BlogPosting and WebPage
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: page.blogPosting.headline,
      description: page.blogPosting.description,
      datePublished: page.blogPosting.datePublished,
      author: { "@type": "Organization", name: page.blogPosting.author },
      publisher: { "@type": "Organization", name: "The Human Catalyst", url: SEO_SITE_URL },
      mainEntityOfPage: page.canonical,
      inLanguage: "fr",
    });
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.h1,
      description: page.description,
      url: page.canonical,
      inLanguage: "fr",
      isPartOf: { "@type": "WebSite", url: SEO_SITE_URL, name: "AEGIS" },
      primaryImageOfPage: SEO_OG_IMAGE,
    });
  } else {
    // Other pages get WebPage and optional FAQ
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.h1,
      description: page.description,
      url: page.canonical,
      inLanguage: "fr",
      isPartOf: { "@type": "WebSite", url: SEO_SITE_URL, name: "AEGIS" },
      primaryImageOfPage: SEO_OG_IMAGE,
    });
    if (page.faq?.length) {
      structuredData.push(faqPageJsonLd(page.faq));
    }
  }

  // Inject structured data before </head>
  const structuredDataScripts = structuredData
    .map((ld) => `    <script type="application/ld+json">\n      ${JSON.stringify(ld)}\n    </script>`)
    .join("\n");
  out = out.replace("</head>", `${structuredDataScripts}\n  </head>`);

  return out.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${page.prerenderBody}</div>`,
  );
}

async function loadDynamicIndexablePages(root: string): Promise<SeoPageRecord[]> {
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
        pages.push({
          route: a.path,
          indexable: true,
          title: a.seo.fr.title,
          description: a.seo.fr.description,
          ogTitle: a.seo.fr.title,
          h1: a.title.fr,
          canonical: `https://aegis.humancatalystbeacon.com${a.path}`,
          ogLocale: "fr_FR",
          ogImage: SEO_OG_IMAGE,
          lastmod: a.publishedAt?.slice(0, 10),
          blogPosting: {
            headline: a.title.fr,
            description: a.excerpt.fr,
            datePublished: a.publishedAt,
            author: "The Human Catalyst",
          },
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
  const urls = indexable
    .map(
      (p) =>
        `  <url><loc>${p.canonical}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Build-time static prerender aligned with src/seo/seoPages.ts */
export function seoPrerender(): Plugin {
  let outDir = "dist";
  let root = process.cwd();
  return {
    name: "aegis-seo-prerender",
    apply: "build",
    configResolved(c) {
      root = c.root;
      outDir = path.resolve(c.root, c.build.outDir);
    },
    async closeBundle() {
      const file = path.join(outDir, "index.html");
      if (!fs.existsSync(file)) return;
      const template = fs.readFileSync(file, "utf8");

      const indexableStatic = getStaticIndexablePages();
      const dynamic = await loadDynamicIndexablePages(root);
      const noindexFromDynamic = dynamic.filter((p) => !p.indexable);
      const indexableDynamic = dynamic.filter((p) => p.indexable);
      const http404Pages = buildHttp404PageRecords();
      const loginRequiredNoindex = buildLoginRequiredNoindexRecords();
      const allPages: SeoPageRecord[] = [
        ...indexableStatic,
        ...indexableDynamic,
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
    },
  };
}