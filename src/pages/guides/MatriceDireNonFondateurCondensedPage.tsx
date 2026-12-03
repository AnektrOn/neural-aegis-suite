import { useCallback, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, FileText } from "lucide-react";
import { Helmet } from "react-helmet-async";
import guideMarkdown from "../../../content/guides/matrice-dire-non-fondateur-condensed.md?raw";
import { openMdPdfPrintWindow } from "@/features/md-pdf/exportMarkdownPdf";
import { AEGIS_TOOLS_SITE_URL } from "@/lib/toolsSite";

const ROUTE = "/guides/matrice-dire-non-fondateur-condensed";
const PUBLIC_HTML = "/guides/matrice-dire-non-fondateur-condensed.html";

const SEO = {
  title: "Matrice pour dire non — Quota 3 oui/trimestre (PDF condensé)",
  description:
    "Lead magnet 8–12 pages : verdict d'abord, quota trimestriel, 3 scripts de refus, comparatif opportunisme vs AEGIS. Par Léo Conesa · AEGIS.",
};

function exportPdf() {
  openMdPdfPrintWindow({
    sources: [{ filename: "matrice-dire-non-fondateur-condensed.md", markdown: guideMarkdown }],
    theme: "ivoire",
    showCover: true,
    locale: "fr",
    contentLang: "fr",
    brand: "Protocole Nomos · AEGIS",
  });
}

export default function MatriceDireNonFondateurCondensedPage() {
  const [params] = useSearchParams();
  const handleExport = useCallback(() => exportPdf(), []);

  useEffect(() => {
    if (params.get("download") === "1" || params.get("export") === "pdf") {
      const t = window.setTimeout(handleExport, 400);
      return () => window.clearTimeout(t);
    }
  }, [params, handleExport]);

  const canonical = `${AEGIS_TOOLS_SITE_URL}${ROUTE}`;

  return (
    <div className="min-h-screen bg-[#0e0f0c] text-white">
      <Helmet>
        <title>{`${SEO.title} | AEGIS`}</title>
        <meta name="description" content={SEO.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
      </Helmet>

      <header className="border-b border-white/10 px-4 py-6 sm:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
          🦅 Lead magnet condensé · Quota « Oui »
        </p>
        <h1 className="mt-3 max-w-3xl text-2xl font-semibold leading-snug sm:text-3xl">
          Matrice pour dire non — condensed
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#9CA3AF]">
          8–12 pages, verdict d&apos;abord · Par Léo Conesa · Décembre 2026
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-xl border border-[#8a6b2e] bg-[hsl(41,60%,39%)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <FileText className="h-4 w-4" aria-hidden />
            Générer le PDF (impression)
          </button>
          <a
            href={PUBLIC_HTML}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white transition hover:bg-white/10"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Version HTML statique
          </a>
          <Link
            to="/blog/matrice-dire-non-fondateur"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm text-[#BC9746] transition hover:bg-white/5"
          >
            Lire l&apos;article complet
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-8">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 text-sm leading-relaxed text-[#d1d5db]">
          <p className="text-[#BC9746] font-medium">Ce que contient le PDF</p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Verdict 60 s + tableau quota / 78 % bande passante</li>
            <li>Checklist 10 points et 3 scripts copier-coller</li>
            <li>Comparatif opportunisme vs matrice AEGIS</li>
            <li>3 cas chiffrés, gouvernance hebdo, FAQ</li>
          </ul>
          <p className="mt-6 text-xs text-[#6b7280]">
            Le bouton ouvre une fenêtre d&apos;impression (thème ivoire). Choisissez « Enregistrer au format PDF ».
          </p>
        </div>
      </main>
    </div>
  );
}