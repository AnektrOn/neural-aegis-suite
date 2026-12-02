import { MEMBER_APP_PATH_PREFIXES } from "./memberAppPathPrefixes";
import { SEO_SITE_URL } from "./site";

/**
 * Path prefixes that require login (member, admin) or are private funnels.
 * Single source for robots.txt and build-time noindex prerender stubs.
 *
 * Public marketing routes (/, /tools, /blog, /pricing, /quiz, /entreprise) stay out.
 */
export const CRAWLER_DISALLOW_PREFIXES: readonly string[] = [
  "/admin",
  "/dev",
  "/auth",
  "/dashboard",
  "/start",
  "/onboarding",
  "/welcome",
  "/visitor",
  "/redeem",
  "/intro",
  "/reset-password",
  "/create-password",
  "/account-deleted",
  "/checkout/",
  "/invite/",
  "/tools/profile",
  ...MEMBER_APP_PATH_PREFIXES,
];

const SORTED_LONGEST_FIRST = [...CRAWLER_DISALLOW_PREFIXES].sort((a, b) => b.length - a.length);

export function isLoginRequiredPath(pathname: string): boolean {
  if (/^\/tools\/[^/]+\/run(\/|$)/.test(pathname)) return true;
  for (const prefix of SORTED_LONGEST_FIRST) {
    if (prefix.endsWith("/")) {
      if (pathname.startsWith(prefix)) return true;
      continue;
    }
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return true;
  }
  return false;
}

export function buildRobotsTxtBody(): string {
  const disallowLines = [...new Set(CRAWLER_DISALLOW_PREFIXES)].map((p) => `Disallow: ${p}`);
  const disallowBlock = `${disallowLines.join("\n")}\nDisallow: /*/run`;
  
  return `User-agent: Googlebot
Allow: /
${disallowBlock}

User-agent: GPTBot
Allow: /
${disallowBlock}

User-agent: OAI-SearchBot
Allow: /
${disallowBlock}

User-agent: ClaudeBot
Allow: /
${disallowBlock}

User-agent: PerplexityBot
Allow: /
${disallowBlock}

User-agent: *
Allow: /

# Private, member, admin and auth areas (also noindex in prerender where applicable).
# /quiz is public but noindex, follow — not listed here so crawlers may fetch it.
${disallowBlock}

Sitemap: ${SEO_SITE_URL}/sitemap.xml
`;
}