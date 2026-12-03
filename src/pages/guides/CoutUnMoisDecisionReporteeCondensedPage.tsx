import { useCallback, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, FileText } from "lucide-react";
import { Helmet } from "react-helmet-async";
import guideMarkdown from "../../../content/guides/cout-un-mois-decision-reportee-condensed.md?raw";
import { openMdPdfPrintWindow } from "@/features/md-pdf/exportMarkdownPdf";
import { AEGIS_TOOLS_SITE_URL } from "@/lib/toolsSite";

const ROUTE = "/guides/cout-un-mois-decision-reportee-condensed";
const PUBLIC_HTML = "/guides/cout-un-mois-decision-reportee-condensed.html";

const SEO = {
  title: "Coût décision reportée — Protocole Date Butoir (PDF condensé)",
  description:
    "Lead magnet 8–12 pages : verdict d'abord, checklist date butoir, 4 composantes du coût, scénarios 1–3 mois. Par Léo Conesa · AEGIS.",
};

function exportPdf() {
  openMdPdfPrintWindow({
    sources: [{ filename: "cout-un-mois-decision-reportee-condensed.md", markdown: guideMarkdown }],
    theme: "ivoire",
    showCover: true,
    locale: "fr",
    contentLang: "fr",
    brand: "Protocole Nomos · AEGIS",
  });
}

export default function CoutUnMoisDecisionReporteeCondensedPage() {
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
          🦅 Lead magnet condensé · Protocole Date Butoir
        </p>
        <h1 className="mt-3 max-w-3xl text-2xl font-semibold leading-snug sm:text-3xl">
          Coût d&apos;un mois de décision reportée — condensed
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
            to="/blog/cout-un-mois-decision-reportee"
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
            <li>Verdict en 60 secondes + tableau coût 1er / 3e mois</li>
            <li>Checklist 10 points date butoir (7 jours)</li>
            <li>4 composantes, comparatif clarté vs AEGIS</li>
            <li>3 scénarios chiffrés, gouvernance hebdo, FAQ</li>
          </ul>
          <p className="mt-6 text-xs text-[#6b7280]">
            Le bouton ouvre une fenêtre d&apos;impression au format AEGIS (thème ivoire). Choisissez « Enregistrer au format
            PDF » dans la boîte de dialogue système.
          </p>
        </div>
      </main>
    </div>
  );
}