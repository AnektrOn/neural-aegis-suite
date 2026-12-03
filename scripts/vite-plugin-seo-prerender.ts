import path from "node:path";
import type { Plugin } from "vite";

/** Dev-safe wrapper: heavy seoPrerender logic loads only on `vite build` closeBundle. */
export function seoPrerender(): Plugin {
  let root = process.cwd();
  let outDir = path.resolve(root, "dist");
  return {
    name: "aegis-seo-prerender",
    apply: "build",
    configResolved(c) {
      root = c.root;
      outDir = path.resolve(c.root, c.build.outDir);
    },
    async closeBundle() {
      const { runSeoPrerenderCloseBundle } = await import("./seoPrerender");
      await runSeoPrerenderCloseBundle({ root, outDir });
    },
  };
}