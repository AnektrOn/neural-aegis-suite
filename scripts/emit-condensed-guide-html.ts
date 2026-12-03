import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildMdPdfHtml } from "../src/features/md-pdf/exportMarkdownPdf.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/guides");

const CONDENSED_GUIDES = [
  {
    md: "ceo-decision-fatigue-7-day-reset-condensed.md",
    html: "ceo-decision-fatigue-7-day-reset-condensed.html",
  },
  {
    md: "cout-un-mois-decision-reportee-condensed.md",
    html: "cout-un-mois-decision-reportee-condensed.html",
  },
  {
    md: "matrice-dire-non-fondateur-condensed.md",
    html: "matrice-dire-non-fondateur-condensed.html",
  },
  {
    md: "cout-reel-coaching-dirigeant-annuel-condensed.md",
    html: "cout-reel-coaching-dirigeant-annuel-condensed.html",
  },
] as const;

fs.mkdirSync(outDir, { recursive: true });

for (const { md, html } of CONDENSED_GUIDES) {
  const mdPath = path.join(root, "content/guides", md);
  const markdown = fs.readFileSync(mdPath, "utf8");
  const { html: body } = buildMdPdfHtml({
    sources: [{ filename: md, markdown }],
    theme: "ivoire",
    showCover: true,
    locale: "fr",
    contentLang: "fr",
    brand: "Protocole Nomos · AEGIS",
  });
  const outFile = path.join(outDir, html);
  fs.writeFileSync(outFile, body, "utf8");
  console.log("Wrote", outFile);
}