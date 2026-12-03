/**
 * Regenerate sitemap.xml from registries (tools, blog, comparatifs) without a full Vite build.
 * Deploy still runs `npm run build`, which overwrites dist/sitemap.xml the same way.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemap, collectAllIndexableSeoPages } from "./seoPrerender";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function main() {
  const pages = await collectAllIndexableSeoPages(root);
  const xml = buildSitemap(pages);
  const targets = [path.join(root, "public", "sitemap.xml"), path.join(root, "dist", "sitemap.xml")];

  for (const file of targets) {
    const dir = path.dirname(file);
    if (file.includes(`${path.sep}dist${path.sep}`) && !fs.existsSync(dir)) continue;
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, xml, "utf8");
    console.log(`Wrote ${file} (${pages.filter((p) => p.indexable).length} URLs)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});