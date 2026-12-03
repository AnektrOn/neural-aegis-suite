import type { ComparativePageMeta } from "./types";
import { comparativePageCatalog } from "./comparativePageCatalog";
import { comparativeRenderBodies } from "./comparativeRenderers";

export { COMPARATIVES_HUB_SEO } from "./comparativeHubCopy";

const pages: ComparativePageMeta[] = comparativePageCatalog.map((entry) => {
  const renderBody = comparativeRenderBodies[entry.id];
  if (!renderBody) {
    throw new Error(`Missing comparative renderer for id: ${entry.id}`);
  }
  return { ...entry, renderBody };
});

const byPath = new Map<string, ComparativePageMeta>(pages.map((p) => [p.path, p]));

export function listComparativePages(): ComparativePageMeta[] {
  return [...pages].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getComparativeByPath(pathname: string): ComparativePageMeta | undefined {
  return byPath.get(pathname);
}