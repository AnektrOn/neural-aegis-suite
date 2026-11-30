/** Résolution des redirections post-auth / guest (quiz, redeem, etc.). */

const RETIRED_REDIRECT_PREFIXES = ["/newsletter"] as const;

export function normalizeRedirectPath(raw: string | null): string | null {
  if (!raw?.trim()) return null;
  const path = raw.trim();
  if (!path.startsWith("/")) return null;
  if (path.startsWith("//")) return null;
  return path.split("?")[0];
}

function isRetiredRedirectPath(path: string): boolean {
  return RETIRED_REDIRECT_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}

/** Destination par défaut après inscription guest si aucun ?redirect= */
export function defaultGuestRedirect(): string {
  return "/quiz";
}

export function resolveGuestRedirect(raw: string | null): string {
  const path = normalizeRedirectPath(raw);
  if (path && !isRetiredRedirectPath(path)) return path;
  return defaultGuestRedirect();
}