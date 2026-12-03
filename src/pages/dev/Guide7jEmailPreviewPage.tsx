import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import AegisLogo from "@/components/AegisLogo";

const GUIDE_URL =
  "https://aegis.humancatalystbeacon.com/blog/7-jours-reprendre-main-arbitrages-du-soir?utm_source=email&utm_medium=transactional&utm_campaign=guide_7j_arbitrages_soir";
const CALC_URL =
  "https://aegis.humancatalystbeacon.com/tools/ceo-decision-fatigue-index/run?utm_source=email&utm_medium=transactional&utm_campaign=guide_7j_arbitrages_soir";

const SUBJECT =
  "7 jours pour reprendre la main sur vos arbitrages du soir (sans travailler plus)";
const PREHEADER =
  "Index 55–75 = 9 à 14 arbitrages reportés/semaine. Voici la checklist en 12 points et la règle des 17 h 00.";

/**
 * In-browser preview of the transactional guide email (Nomos / AEGIS).
 * Mirrors supabase/functions/_shared/transactional-email-templates/guide-7j-arbitrages-soir.tsx
 */
export default function Guide7jEmailPreviewPage() {
  const firstName = "Alexandre";

  return (
    <div className="min-h-screen bg-[#0e0f0c] px-4 py-10 text-foreground">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 rounded-xl border border-[#BC9746]/30 bg-[#16150f] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
            Aperçu avant envoi · template guide-7j-arbitrages-soir
          </p>
          <h1 className="mt-2 text-lg font-semibold text-white">Email transactionnel — validation</h1>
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
          <p className="mt-4 text-xs text-[#6b7280]">
            Déployer <code className="text-[#BC9746]">send-transactional-guide</code> après validation. Depuis le
            calculateur : « Recevoir ce plan par email ».
          </p>
        </header>

        {/* Client inbox chrome */}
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
          <Link to="/tools/ceo-decision-fatigue-index/run" className="text-[#BC9746] hover:underline">
            ← Retour au calculateur fatigue CEO
          </Link>
        </footer>
      </div>
    </div>
  );
}

function InboxChrome({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl">
      <InboxSubjectBar />
      {children}
    </div>
  );
}

function InboxSubjectBar() {
  return (
    <div className="rounded-t-xl border border-b-0 border-[#BC9746]/35 bg-[#1a1914] px-4 py-3">
      <p className="truncate text-sm font-medium text-white">{SUBJECT}</p>
      <p className="mt-1 truncate text-xs text-[#9CA3AF]">{PREHEADER}</p>
      <p className="mt-2 text-[11px] text-[#6b7280]">
        De : Protocol Nomos &lt;contact@protocolenomos.com&gt;
      </p>
    </div>
  );
}

function EmailCardBody({ firstName }: { firstName: string }) {
  return (
    <article className="bg-[#f8f6f1] px-7 py-8 text-[hsl(42,8%,28%)]">
      <AegisLogo className="mb-4 h-[72px] w-[72px]" variant="black" />
      <h2 className="text-[22px] font-bold leading-snug text-[hsl(60,5%,7%)]">
        7 jours pour reprendre la main sur vos arbitrages du soir
      </h2>
      <p className="mt-2 text-sm">
        <span className="font-semibold text-[#9a7b3c]">Sans travailler plus</span>
        <span className="text-[hsl(42,8%,32%)]"> — protocole dirigeant</span>
      </p>

      <p className="mt-6 text-[15px] leading-relaxed">Bonjour {firstName},</p>
      <p className="mt-4 text-[15px] leading-relaxed">
        Lorsque votre index de fatigue décisionnelle se situe entre <strong>55 et 75</strong>, vous reportez en moyenne{" "}
        <strong>9 à 14 arbitrages critiques</strong> par semaine après 17 heures — pour un coût caché de{" "}
        <strong>11 000 € à 28 000 € par mois</strong> en cycles ralentis et choix pris par défaut.
      </p>
      <p className="mt-4 text-[15px] leading-relaxed">
        Sans travailler une heure de plus, voici le protocole complet pour assainir vos fins de journée en 7 jours :
      </p>
      <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed">
        <li>
          La checklist en <strong>12 points</strong> (audit fin de journée, règle des 17 h 00, batching à 16 h 30,
          registre P1–P5, délégation des micro-décisions) ;
        </li>
        <li>
          Le comparatif <strong>Coaching mensuel vs Registre Exocortex vs Rien</strong> ;
        </li>
        <li>
          Comment piloter votre <strong>trend d&apos;indice sur 4 semaines</strong>, et à quel moment brancher LOGOS ou
          passer le <strong>diagnostic en 30 questions</strong>.
        </li>
      </ul>

      <div className="mt-8 text-center">
        <a
          href={GUIDE_URL}
          className="inline-block rounded-xl border border-[#8a6b2e] bg-[hsl(41,60%,39%)] px-7 py-3.5 text-[15px] font-semibold text-white no-underline shadow-md transition hover:brightness-110"
        >
          Lire le guide complet
        </a>
      </div>

      <hr className="my-6 border-[#BC9746]/25" />

      <p className="text-[15px] leading-relaxed">
        Vous voulez connaître votre index actuel avant de réorganiser votre agenda ?
      </p>
      <p className="mt-2 text-[15px]">
        <a href={CALC_URL} className="font-semibold text-[hsl(41,60%,32%)] underline">
          → Calculateur de charge décisionnelle AEGIS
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