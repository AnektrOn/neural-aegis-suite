#!/usr/bin/env node
/**
 * List all local files needed to deploy one Supabase Edge Function (incl. _shared).
 * Usage: node scripts/bundle-edge-function.mjs stripe-webhook
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..", "supabase", "functions");

const name = process.argv[2];
if (!name) {
  console.error("Usage: node scripts/bundle-edge-function.mjs <function-name>");
  process.exit(1);
}

const fnDir = path.join(ROOT, name);
const entry = path.join(fnDir, "index.ts");
if (!fs.existsSync(entry)) {
  console.error(`No index.ts for ${name}`);
  process.exit(1);
}

const seen = new Set();
const files = [];

const importRe =
  /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["'](\.\.?\/[^"']+)["']/g;

function resolveImport(fromFile, spec) {
  let p = path.normalize(path.join(path.dirname(fromFile), spec));
  if (!p.endsWith(".ts") && !p.endsWith(".tsx") && !p.endsWith(".json")) {
    for (const ext of [".ts", ".tsx", "/index.ts", ".json"]) {
      const cand = ext.startsWith("/") ? p + ext : p + ext;
      if (fs.existsSync(cand)) return cand;
    }
  }
  return fs.existsSync(p) ? p : null;
}

function add(absPath) {
  const rel = path.relative(ROOT, absPath).replace(/\\/g, "/");
  if (seen.has(rel)) return;
  seen.add(rel);
  const content = fs.readFileSync(absPath, "utf8");
  files.push({ name: rel, content });
  let m;
  importRe.lastIndex = 0;
  while ((m = importRe.exec(content))) {
    const resolved = resolveImport(absPath, m[1]);
    if (resolved) add(resolved);
  }
}

add(entry);
for (const extra of ["deno.json", "deno.jsonc"]) {
  const p = path.join(fnDir, extra);
  if (fs.existsSync(p)) add(p);
}

const out = { name, entrypoint_path: `${name}/index.ts`, files };
process.stdout.write(JSON.stringify(out));