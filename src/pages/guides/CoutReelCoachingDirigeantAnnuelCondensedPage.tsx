import { useCallback, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, FileText } from "lucide-react";
import { Helmet } from "react-helmet-async";
import guideMarkdown from "../../../content/guides/cout-reel-coaching-dirigeant-annuel-condensed.md?raw";
import { openMdPdfPrintWindow } from "@/features/md-pdf/exportMarkdownPdf";
import { AEGIS_TOOLS_SITE_URL } from "@/lib/toolsSite";

const ROUTE = "/guides/cout-reel-coaching-dirigeant-annuel-condensed";
const PUBLIC_HTML = "/guides/cout-reel-coaching-dirigeant-annuel-condensed.html";

const SEO = {
  title: "Coût réel coaching dirigeant — Audit 7 jours (PDF condensé)",
  description:
    "Lead magnet 8–12 pages : audit 10 points, run-rate 24–72 k€, comparatif trace AEGIS. Par Léo Conesa · AEGIS.",
};

function exportPdf() {
  openMdPdfPrintWindow({
    sources: [{ filename: "cout-reel-coaching-dirigeant-annuel-condensed.md", markdown: guideMarkdown }],
    theme: "ivoire",
    showCover: true,
    locale: "fr",
    contentLang: "fr",
    brand: "Protocole Nomos · AEGIS",
  });
}

export default function CoutReelCoachingDirigeantAnnuelCondensedPage() {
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
          🦅 Lead magnet condensé · Coût réel coaching
        </p>
        <h1 className="mt-3 max-w-3xl text-2xl font-semibold leading-snug sm:text-3xl">
          Coût réel du coaching dirigeant — Audit 7 jours (condensed)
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
            to="/blog/cout-reel-coaching-dirigeant-annuel"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm text-[#BC9746] transition hover:bg-white/5"
          >
            Lire l&apos;article complet
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-8">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 text-sm leading-relaxed text-[#d1d5db]">
          <p className="font-medium text-[#BC9746]">Ce que contient le PDF</p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Pages 1–3 : verdict 60 s, audit 10 points, 3 coûts invisibles</li>
            <li>Page 4 : comparatif mensuel / ComEx / trace AEGIS</li>
            <li>Pages 5–7 : 3 cas chiffrés, renouvellement, 7 règles d&apos;or</li>
            <li>Pages 8–9 : FAQ, 3 CTA, disclaimer</li>
          </ul>
        </div>
      </main>
    </div>
  );
}