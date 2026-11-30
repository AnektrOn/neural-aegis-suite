/**
 * Smoke-audit public / marketing routes (no login required).
 *
 * Usage:
 *   npm run dev   # in another terminal
 *   npm run qa:public
 *   AEGIS_BASE_URL=https://aegis.humancatalystbeacon.com npm run qa:public
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.AEGIS_BASE_URL || "http://127.0.0.1:8080";
const OUT = process.argv.includes("--out")
  ? process.argv[process.argv.indexOf("--out") + 1]
  : ".cursor/public-routes-smoke.json";

/** Marketing and funnel routes (guest-accessible). */
const PUBLIC_ROUTES = [
  { slug: "home", path: "/" },
  { slug: "entreprise", path: "/entreprise" },
  { slug: "pricing", path: "/pricing" },
  { slug: "tools-hub", path: "/tools" },
  { slug: "tool-intro", path: "/tools/ceo-decision-fatigue-index" },
  { slug: "blog-hub", path: "/blog" },
  { slug: "blog-article", path: "/blog/coach-ia-dirigeants-sparring-vocal" },
  { slug: "auth", path: "/auth" },
  { slug: "quiz", path: "/quiz" },
  { slug: "privacy", path: "/privacy", checkStaticHtml: true },
  { slug: "terms", path: "/terms", checkStaticHtml: true },
  { slug: "legal-mentions", path: "/legal/mentions", checkStaticHtml: true },
  { slug: "redeem", path: "/redeem" },
];

/** Must redirect to login when hit without session. */
const LOGIN_GATE_ROUTES = [
  { slug: "journal", path: "/journal" },
  { slug: "toolbox", path: "/toolbox" },
  { slug: "dashboard", path: "/dashboard" },
];

const ERROR_BOUNDARY_MARKERS = [
  "Une erreur a bloqué l'affichage",
  "An error prevented rendering",
];

const ISSUE = {
  OK: "ok",
  AUTH: "unexpected-auth",
  ERROR_BOUNDARY: "error-boundary",
  HTTP_ERROR: "http-error",
  NAV_TIMEOUT: "navigation-timeout",
  CONSOLE_ERROR: "console-error",
  CHUNK_LOAD: "chunk-load-failed",
  WRONG_CANONICAL_HOME: "looks-like-home-fallback",
  STATIC_HTML_HOME_FALLBACK: "static-html-home-fallback",
  LOGIN_GATE_OPEN: "login-gate-open",
};

const HOME_TITLE_SNIPPET = "Diagnostic décisionnel pour dirigeants";

async function staticHtmlLooksLikeHome(request, url) {
  try {
    const res = await request.get(url, { timeout: 45000 });
    const html = await res.text();
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch?.[1]?.replace(/&amp;/g, "&") ?? "";
    const canonMatch = html.match(/rel="canonical"\s+href="([^"]+)"/i);
    const canon = canonMatch?.[1] ?? "";
    const homeTitle = title.includes(HOME_TITLE_SNIPPET);
    const homeCanon = /humancatalystbeacon\.com\/?$/.test(canon);
    return homeTitle || homeCanon;
  } catch {
    return false;
  }
}

async function auditPublicRoute(page, request, route) {
  const consoleErrors = [];
  const pageErrors = [];

  const onConsole = (msg) => {
    if (msg.type() === "error") {
      const t = msg.text();
      if (!t.includes("favicon")) consoleErrors.push(t.slice(0, 500));
    }
  };
  const onPageError = (err) => pageErrors.push(String(err).slice(0, 500));

  page.on("console", onConsole);
  page.on("pageerror", onPageError);

  const url = `${BASE}${route.path}`;
  let httpStatus = null;
  let finalUrl = url;
  let issues = [];
  let title = "";
  let h1 = "";

  try {
    const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    httpStatus = res?.status() ?? null;
    await page.waitForTimeout(1200);
    finalUrl = page.url();
    title = await page.title();
    h1 = await page.evaluate(() => {
      const h = document.querySelector("h1");
      return h?.textContent?.trim().slice(0, 200) ?? "";
    });
  } catch {
    issues.push(ISSUE.NAV_TIMEOUT);
    finalUrl = page.url();
  }

  page.off("console", onConsole);
  page.off("pageerror", onPageError);

  if (httpStatus && httpStatus >= 400) issues.push(ISSUE.HTTP_ERROR);
  if (finalUrl.includes("/auth") && route.path !== "/auth" && route.path !== "/quiz") {
    issues.push(ISSUE.AUTH);
  }

  const bodyText = await page.evaluate(() => document.body?.innerText?.slice(0, 6000) ?? "");
  if (ERROR_BOUNDARY_MARKERS.some((m) => bodyText.includes(m))) issues.push(ISSUE.ERROR_BOUNDARY);

  if (route.checkStaticHtml) {
    if (await staticHtmlLooksLikeHome(request, url)) issues.push(ISSUE.STATIC_HTML_HOME_FALLBACK);
  } else if (route.path !== "/" && title.includes(HOME_TITLE_SNIPPET)) {
    issues.push(ISSUE.WRONG_CANONICAL_HOME);
  }

  const chunkErr = [...consoleErrors, ...pageErrors].some((t) =>
    /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module/i.test(t),
  );
  if (chunkErr) issues.push(ISSUE.CHUNK_LOAD);

  const meaningfulConsole = consoleErrors.filter(
    (t) => !/React DevTools|Download the React DevTools|Violation\]|ResizeObserver loop/i.test(t),
  );
  if (meaningfulConsole.length > 0 && !issues.includes(ISSUE.ERROR_BOUNDARY)) {
    issues.push(ISSUE.CONSOLE_ERROR);
  }

  if (issues.length === 0) issues.push(ISSUE.OK);

  const severity =
    issues.includes(ISSUE.ERROR_BOUNDARY) ||
    issues.includes(ISSUE.CHUNK_LOAD) ||
    issues.includes(ISSUE.HTTP_ERROR) ||
    issues.includes(ISSUE.WRONG_CANONICAL_HOME) ||
    issues.includes(ISSUE.STATIC_HTML_HOME_FALLBACK) ||
    issues.includes(ISSUE.AUTH)
      ? "critical"
      : issues.includes(ISSUE.CONSOLE_ERROR)
        ? "warning"
        : "ok";

  return {
    slug: route.slug,
    path: route.path,
    httpStatus,
    finalUrl: finalUrl.replace(BASE, ""),
    title: title.slice(0, 120),
    h1: h1.slice(0, 120),
    issues: [...new Set(issues)],
    severity,
    consoleErrors: meaningfulConsole.slice(0, 5),
  };
}

async function auditLoginGate(page, route) {
  let issues = [];
  let finalUrl = route.path;
  try {
    await page.goto(`${BASE}${route.path}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(800);
    finalUrl = page.url().replace(BASE, "");
    const onAuth = finalUrl.includes("/auth");
    const stillOnPrivate = finalUrl.startsWith(route.path) || finalUrl === route.path;
    if (!onAuth && stillOnPrivate) issues.push(ISSUE.LOGIN_GATE_OPEN);
  } catch {
    issues.push(ISSUE.NAV_TIMEOUT);
  }
  if (issues.length === 0) issues.push(ISSUE.OK);
  return {
    slug: route.slug,
    path: route.path,
    finalUrl,
    issues,
    severity: issues.includes(ISSUE.LOGIN_GATE_OPEN) ? "critical" : "ok",
    kind: "login-gate",
  };
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  const request = page.context().request;

  const publicResults = [];
  for (const route of PUBLIC_ROUTES) {
    const row = await auditPublicRoute(page, request, route);
    publicResults.push(row);
    const flag = row.severity === "ok" ? "✓" : "✗";
    console.log(`${flag} [public] ${row.path} → ${row.issues.join(",")}`);
  }

  const gateResults = [];
  for (const route of LOGIN_GATE_ROUTES) {
    const row = await auditLoginGate(page, route);
    gateResults.push(row);
    const flag = row.severity === "ok" ? "✓" : "✗";
    console.log(`${flag} [gate] ${row.path} → ${row.finalUrl} ${row.issues.join(",")}`);
  }

  await browser.close();

  const results = [...publicResults, ...gateResults];
  const summary = {
    base: BASE,
    auditedAt: new Date().toISOString(),
    totals: {
      routes: results.length,
      ok: results.filter((r) => r.severity === "ok").length,
      warning: results.filter((r) => r.severity === "warning").length,
      critical: results.filter((r) => r.severity === "critical").length,
    },
    public: publicResults,
    loginGates: gateResults,
  };

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(summary, null, 2), "utf8");
  console.log(`\nWrote ${OUT}`);
  console.log(
    `Summary: ${summary.totals.ok} ok, ${summary.totals.warning} warning, ${summary.totals.critical} critical`,
  );
  if (summary.totals.critical > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});