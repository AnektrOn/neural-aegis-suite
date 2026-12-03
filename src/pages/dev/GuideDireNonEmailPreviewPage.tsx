import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import AegisLogo from "@/components/AegisLogo";

const GUIDE_URL =
  "https://aegis.humancatalystbeacon.com/blog/matrice-dire-non-fondateur?utm_source=email&utm_medium=transactional&utm_campaign=guide_dire_non_7j";
const PDF_URL =
  "https://aegis.humancatalystbeacon.com/guides/matrice-dire-non-fondateur-condensed?download=1&utm_source=email&utm_medium=transactional&utm_campaign=guide_dire_non_7j";
const MATRIX_URL =
  "https://aegis.humancatalystbeacon.com/tools/founder-prioritization-matrix/run?utm_source=email&utm_medium=transactional&utm_campaign=guide_dire_non_7j";

const SUBJECT = "Protégez 78 % de votre bande passante : votre quota de 3 « oui » par trimestre";
const PREHEADER =
  "Checklist 10 points, 3 scripts de refus (podcast, partenariat, café) et cas chiffrés.";

export default function GuideDireNonEmailPreviewPage() {
  const firstName = "Alexandre";

  return (
    <div className="min-h-screen bg-[#0e0f0c] px-4 py-10 text-foreground">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 rounded-xl border border-[#BC9746]/30 bg-[#16150f] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
            Aperçu avant envoi · template guide-dire-non-7j
          </p>
          <h1 className="mt-2 text-lg font-semibold text-white">Email transactionnel — dire non</h1>
          <dl className="mt-4 grid gap-2 text-sm text-[#9CA3AF]">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#BC9746]">Sujet</dt>
              <dd className="mt-1 text-white">{SUBJECT}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#BC9746]">Preheader</dt>
              <dd className="mt-1">{PREHEADER}</dd>
            </div>
          </dl>
        </header>

        <InboxChrome>
          <div className="overflow-hidden rounded-b-2xl border border-t-0 border-[#BC9746]/35">
            <div className="border-b border-[#BC9746]/25 bg-[#16150f] px-6 py-2.5 text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
                Protocole Nomos · AEGIS
              </span>
            </div>
            <EmailCardBody firstName={firstName} />
          </div>
          <p className="mt-4 px-2 text-center text-[11px] leading-relaxed text-[#6b7280]">
            AEGIS est une suite cognitive d&apos;aide à la décision pour CEO et fondateurs. Ce contenu ne constitue pas un
            avis médical, juridique ou financier.
          </p>
        </InboxChrome>

        <footer className="mt-8 text-center text-xs text-[#6b7280]">
          <Link to="/tools/founder-prioritization-matrix/run" className="text-[#BC9746] hover:underline">
            ← Retour à la Founder Prioritization Matrix
          </Link>
        </footer>
      </div>
    </div>
  );
}

function InboxChrome({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl">
      <div className="rounded-t-xl border border-b-0 border-[#BC9746]/35 bg-[#1a1914] px-4 py-3">
        <p className="truncate text-sm font-medium text-white">{SUBJECT}</p>
        <p className="mt-1 truncate text-xs text-[#9CA3AF]">{PREHEADER}</p>
        <p className="mt-2 text-[11px] text-[#6b7280]">De : Protocol Nomos &lt;contact@protocolenomos.com&gt;</p>
      </div>
      {children}
    </div>
  );
}

function EmailCardBody({ firstName }: { firstName: string }) {
  return (
    <article className="bg-[#f8f6f1] px-7 py-8 text-[hsl(42,8%,28%)]">
      <AegisLogo className="mb-4 h-[72px] w-[72px]" variant="black" />
      <h2 className="text-[22px] font-bold leading-snug text-[hsl(60,5%,7%)]">
        La matrice pour dire non sans fermer de portes
      </h2>
      <p className="mt-2 text-sm">
        <span className="font-semibold text-[#9a7b3c]">Protégez 78 % de votre bande passante</span>
        <span className="text-[hsl(42,8%,32%)]"> — quota de 3 « oui » par trimestre</span>
      </p>

      <p className="mt-6 text-[15px] leading-relaxed">Bonjour {firstName},</p>
      <p className="mt-4 text-[15px] leading-relaxed">
        Au-delà de <strong>6 engagements externes</strong> hors-roadmap par trimestre, un fondateur perd en moyenne{" "}
        <strong>18 à 25 heures par mois</strong> en préparation, relances et dispersion invisible.
      </p>
      <p className="mt-4 text-[15px] leading-relaxed">
        Voici notre guide opérationnel pour installer un pare-feu en 7 jours :
      </p>
      <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed">
        <li>Checklist <strong>10 points</strong> et quota de <strong>3 « oui »</strong> par trimestre ;</li>
        <li>
          <strong>3 scripts</strong> de refus (podcast, partenariat, appel exploratoire) ;
        </li>
        <li>
          Cas chiffrés (jusqu&apos;à <strong>38 000 €</strong> économisés) et cadence hebdomadaire.
        </li>
      </ul>

      <div className="mt-8 text-center">
        <a
          href={GUIDE_URL}
          className="inline-block rounded-xl border border-[#8a6b2e] bg-[hsl(41,60%,39%)] px-7 py-3.5 text-[15px] font-semibold text-white no-underline shadow-md transition hover:brightness-110"
        >
          La matrice pour dire non sans fermer de portes
        </a>
        <p className="mt-3 text-[15px]">
          <a href={PDF_URL} className="font-semibold text-[hsl(41,60%,32%)] underline">
            Télécharger la version condensée (8–12 pages, PDF)
          </a>
        </p>
      </div>

      <hr className="my-6 border-[#BC9746]/25" />

      <p className="text-[15px] leading-relaxed">
        Vous avez une invitation ou un partenariat en attente cette semaine ? Scorez-le en 2 minutes :
      </p>
      <p className="mt-2 text-[15px]">
        <a href={MATRIX_URL} className="font-semibold text-[hsl(41,60%,32%)] underline">
          → Founder Prioritization Matrix AEGIS
        </a>
      </p>

      <p className="mt-6 text-sm leading-relaxed">
        À votre lucidité,
        <br />
        <strong>Léo Conesa</strong>
        <br />
        Fondateur, AEGIS
        <br />
        <a href="https://aegis.humancatalystbeacon.com" className="text-[hsl(41,60%,32%)] no-underline">
          aegis.humancatalystbeacon.com
        </a>
      </p>
    </article>
  );
}