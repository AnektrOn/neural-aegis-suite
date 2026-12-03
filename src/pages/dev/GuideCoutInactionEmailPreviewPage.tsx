import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import AegisLogo from "@/components/AegisLogo";

const GUIDE_URL =
  "https://aegis.humancatalystbeacon.com/blog/cout-un-mois-decision-reportee?utm_source=email&utm_medium=transactional&utm_campaign=guide_cout_inaction_7j";
const PDF_URL =
  "https://aegis.humancatalystbeacon.com/guides/cout-un-mois-decision-reportee-condensed?download=1&utm_source=email&utm_medium=transactional&utm_campaign=guide_cout_inaction_7j";
const CALC_URL =
  "https://aegis.humancatalystbeacon.com/tools/cost-of-delayed-decision-calculator/run?utm_source=email&utm_medium=transactional&utm_campaign=guide_cout_inaction_7j";

const SUBJECT = "Combien vous coûte vraiment 1 mois de décision reportée ?";
const PREHEADER =
  "18 000 € à 34 000 € dès le 1er mois (et ×2 au 3e). Voici la checklist date butoir et les 4 composantes à chiffrer.";

export default function GuideCoutInactionEmailPreviewPage() {
  const firstName = "Alexandre";

  return (
    <div className="min-h-screen bg-[#0e0f0c] px-4 py-10 text-foreground">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 rounded-xl border border-[#BC9746]/30 bg-[#16150f] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
            Aperçu avant envoi · template guide-cout-inaction-7j
          </p>
          <h1 className="mt-2 text-lg font-semibold text-white">Email transactionnel — coût du report</h1>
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
            Stade vault : <strong className="text-[#9CA3AF]">pret_envoi</strong> · Déployer{" "}
            <code className="text-[#BC9746]">send-transactional-guide</code> après publish.
          </p>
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
          <Link to="/tools/cost-of-delayed-decision-calculator/run" className="text-[#BC9746] hover:underline">
            ← Retour au calculateur coût du report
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
        Chiffrez le coût d&apos;un mois de décision reportée
      </h2>
      <p className="mt-2 text-sm">
        <span className="font-semibold text-[#9a7b3c]">Reprenez le contrôle en 7 jours</span>
        <span className="text-[hsl(42,8%,32%)]"> — sans attendre « plus de certitude »</span>
      </p>

      <p className="mt-6 text-[15px] leading-relaxed">Bonjour {firstName},</p>
      <p className="mt-4 text-[15px] leading-relaxed">
        Sur une décision critique de <strong>100 000 €</strong> d&apos;enjeu, un mois d&apos;inaction détruit ou diffère en
        moyenne <strong>18 000 € à 34 000 €</strong> dès les 30 premiers jours — et cette facture double entre le 2e et le
        3e mois par effet composé.
      </p>
      <p className="mt-4 text-[15px] leading-relaxed">
        Nous avons rassemblé dans un guide opérationnel la méthode en 7 jours pour stopper l&apos;attente improductive :
      </p>
      <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed">
        <li>
          La checklist date butoir en <strong>10 points</strong> et la règle des <strong>70 %</strong> d&apos;information
          suffisante ;
        </li>
        <li>
          Les <strong>4 composantes</strong> exactes du coût d&apos;inaction (opportunité, friction, dégradation,
          réversibilité) ;
        </li>
        <li>
          Trois scénarios chiffrés de 1 à 3 mois et le <strong>protocole hebdomadaire</strong> pour trancher chaque mardi
          matin.
        </li>
      </ul>

      <div className="mt-8 text-center">
        <a
          href={GUIDE_URL}
          className="inline-block rounded-xl border border-[#8a6b2e] bg-[hsl(41,60%,39%)] px-7 py-3.5 text-[15px] font-semibold text-white no-underline shadow-md transition hover:brightness-110"
        >
          Chiffrez le coût d&apos;un mois de décision reportée
        </a>
        <p className="mt-3 text-[15px]">
          <a href={PDF_URL} className="font-semibold text-[hsl(41,60%,32%)] underline">
            Télécharger la version condensée (8–12 pages, PDF)
          </a>
        </p>
      </div>

      <hr className="my-6 border-[#BC9746]/25" />

      <p className="text-[15px] leading-relaxed">
        Vous avez un dossier bloqué depuis plus de 14 jours ? Calculez sa facture exacte maintenant :
      </p>
      <p className="mt-2 text-[15px]">
        <a href={CALC_URL} className="font-semibold text-[hsl(41,60%,32%)] underline">
          → Cost of Delayed Decision Calculator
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