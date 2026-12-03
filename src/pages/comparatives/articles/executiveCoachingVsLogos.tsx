import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { EXECUTIVE_COACHING_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { CoachingComparisonGrid } from "../comparativeInlineTables";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = EXECUTIVE_COACHING_ROWS;

const caseShell =
  "not-prose my-6 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-[#9CA3AF]";

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "Le coaching exécutif reste pertinent pour certaines transitions ; il échoue comme filet décisionnel 24/7. LOGOS + AEGIS adressent latence, complaisance et absence de registre — fraction du run-rate (130–190 €/mois vs 24–72 k€/an).",
            "Executive coaching stays relevant for some transitions; it fails as a 24/7 decision net. LOGOS + AEGIS address latency, politeness, and missing registry — a fraction of run-rate (€130–190/mo vs €24–72k/yr).",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Données marché : décembre 2026", "Market data: December 2026")} ·{" "}
        <Link to="/blog/cout-coaching-dirigeant-2026-roi">{t(locale, "tarifs 2026", "2026 rates")}</Link> ·{" "}
        <Link to="/blog/cout-reel-coaching-dirigeant-annuel">{t(locale, "audit coût réel", "true-cost audit")}</Link>
      </p>

      <h2 id="accroche">{t(locale, "Ni consultant à 500 €/h, ni chatbot complaisant", "Neither €500/h consultant nor flattering chatbot")}</h2>
      <p>
        {t(
          locale,
          "Coaching exécutif 350–1 500 €/h → 18–45 k€/an facture et 24–72 k€ run-rate réel (",
          "Executive coaching €350–1,500/h → €18–45k fees and €24–72k true run-rate (",
        )}
        <Link to="/tools/executive-coaching-cost-calculator/run">{t(locale, "calculateur", "calculator")}</Link>
        {t(
          locale,
          "). L'investissement se défend s'il sécurise l'arbitrage au moment où il se produit.",
          "). It only pays off if it secures arbitration when it happens.",
        )}
      </p>
      <p>
        {t(
          locale,
          "Dimanche 23 h, clause d'associé : le coach n'est pas joignable. Mardi vous racontez un récit édulcoré. Calendrier humain vs sparring vocal souverain.",
          "Sunday 11 p.m., partner clause: coach unavailable. Tuesday you deliver a polished story. Human calendar vs sovereign voice sparring.",
        )}
      </p>

      <h2 className={blogSectionHeading}>
        {t(locale, "Deux écueils structurels du coaching humain classique", "Two structural limits of classic human coaching")}
      </h2>
      <h3>1. {t(locale, "Latence calendaire", "Calendar latency")}</h3>
      <p>
        {t(
          locale,
          "Gouvernance, associé, C-Level : le coaching couvre souvent < 2 % des ~2 000 h dirigeant/an.",
          "Governance, partner, C-level: coaching often covers < 2% of ~2,000 exec hours/year.",
        )}{" "}
        <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">
          {t(locale, "Arbitrages du soir", "Evening arbitrations")}
        </Link>
      </p>
      <h3>2. {t(locale, "Incitation à la complaisance", "Politeness incentive")}</h3>
      <p>
        {t(
          locale,
          "Renouvellement mandat → familiarité qui adoucit les angles morts.",
          "Renewed mandate → familiarity that softens blind spots.",
        )}
      </p>
      <h3>3. {t(locale, "Taxe de récontextualisation", "Re-context tax")}</h3>
      <p>
        {t(
          locale,
          "20–30 % d'une séance pour remettre le coach à jour.",
          "20–30% of a session to update the coach.",
        )}{" "}
        <Link to="/blog/cout-reel-coaching-dirigeant-annuel">{t(locale, "Coût réel annuel", "Annual true cost")}</Link>
      </p>

      <h2 id="peers">{t(locale, "Coaching 1:1 vs cercles de pairs", "1:1 coaching vs peer circles")}</h2>
      <p>
        {t(
          locale,
          "Vistage/YPO : coût total souvent 55–120 k€/an (",
          "Vistage/YPO: total cost often €55–120k/yr (",
        )}
        <Link to="/tools/peer-network-roi-calculator">{t(locale, "ROI pairs", "peer ROI")}</Link> ·{" "}
        <Link to="/alternatives/vistage-ypo">Vistage/YPO</Link>
        {t(
          locale,
          "). Confrontation entre pairs — pas registre confidentiel ni sparring à chaud.",
          "). Peer confrontation — not confidential registry or hot sparring.",
        )}
      </p>

      <h2 id="logos-paradigme">{t(locale, "LOGOS & AEGIS : renverser le paradigme", "LOGOS & AEGIS: invert the paradigm")}</h2>
      <ul>
        <li>{t(locale, "Sparring vocal socratique 4–10 min.", "Socratic voice sparring in 4–10 min.")}</li>
        <li>{t(locale, "Zéro flagornerie algorithmique.", "Zero algorithmic flattery.")}</li>
        <li>{t(locale, "Vault + registre t0→t1.", "Vault + t0→t1 registry.")}</li>
        <li>{t(locale, "~130 €/mois Solo + LOGOS vs 2 500 €/mois coaching.", "~€130/mo Solo + LOGOS vs €2,500/mo coaching.")}</li>
      </ul>
      <p>
        <Link to="/blog/coach-ia-dirigeants-sparring-vocal">
          {t(locale, "Coach IA vs sparring vocal", "AI coach vs voice sparring")}
        </Link>
      </p>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <ArticleCallout label={t(locale, "Chiffrer votre coaching actuel", "Quantify your coaching")}>
        <Link to="/tools/executive-coaching-cost-calculator/run">{t(locale, "Calculateur", "Calculator")}</Link> ·{" "}
        <Link to="/blog/cout-reel-coaching-dirigeant-annuel">{t(locale, "Audit 7 jours", "7-day audit")}</Link> ·{" "}
        <Link to="/quiz">{t(locale, "Diagnostic 30 questions", "30-question audit")}</Link>
      </ArticleCallout>

      <h2 id="scenarios">{t(locale, "Trois scénarios où le coaching seul échoue", "Three scenarios where coaching alone fails")}</h2>
      <div className={caseShell}>
        <p className="font-semibold text-white">{t(locale, "Scénario A — Board dans 36 h", "Scenario A — Board in 36 h")}</p>
        <p className="mt-2">
          {t(
            locale,
            "Coach à J+12. LOGOS : hypothèse + seuil avant board.",
            "Coach at D+12. LOGOS: hypothesis + threshold before board.",
          )}
        </p>
      </div>
      <div className={caseShell}>
        <p className="font-semibold text-white">
          {t(locale, "Scénario B — Même sujet au 3e trimestre", "Scenario B — Same topic Q3 again")}
        </p>
        <p className="mt-2">
          {t(
            locale,
            "5 séances, zéro verdict daté. Registre + LOGOS force protocole.",
            "Five sessions, zero dated verdict. Registry + LOGOS forces protocol.",
          )}
        </p>
      </div>
      <div className={caseShell}>
        <p className="font-semibold text-white">{t(locale, "Scénario C — Run-rate > 35 k€", "Scenario C — Run-rate > €35k")}</p>
        <p className="mt-2">
          {t(
            locale,
            "4 sessions stratégiques/an + AEGIS quotidien.",
            "4 strategic sessions/year + daily AEGIS.",
          )}
        </p>
      </div>

      <h2 id="hybride">{t(locale, "Modèle hybride honnête : humain + LOGOS", "Honest hybrid: human + LOGOS")}</h2>
      <ol>
        <li>{t(locale, "LOGOS + registre au quotidien.", "LOGOS + registry daily.")}</li>
        <li>{t(locale, "Coach 4–6×/an, dossiers pré-structurés.", "Coach 4–6×/yr, pre-structured files.")}</li>
        <li>{t(locale, "Arrêt du mensuel si répétition > 20 % ou run-rate > 35 k€.", "Stop monthly if > 20% repeat topics or run-rate > €35k.")}</li>
      </ol>

      <h2 id="preuve-roi">{t(locale, "Preuve de remplacement", "Replacement proof")}</h2>
      <p>
        {t(
          locale,
          "ROI = arbitrages tranchés et coût d'inaction évité (",
          "ROI = closed arbitrations and avoided inaction cost (",
        )}
        <Link to="/tools/cost-of-delayed-decision-calculator/run">{t(locale, "coût du report", "cost of delay")}</Link>
        {t(locale, "), pas heures de parole.", "), not talk hours.")}
      </p>
      <p>
        {t(
          locale,
          "À 90 jours : moins de P1 glissants, moins de mêmes sujets, préparation board divisée.",
          "At 90 days: fewer sliding P1s, fewer repeat topics, halved board prep.",
        )}
      </p>

      <h2 id="tableau-coaching">{t(locale, "Grille coaching vs chatbot vs LOGOS", "Coaching vs chatbot vs LOGOS grid")}</h2>
      <CoachingComparisonGrid locale={locale} />

      <p className={blogBodyMuted}>
        {t(
          locale,
          "Le coaching humain reste pertinent pour certains parcours. Cette page cible executive coaching vs ai — pas remplacement médical ou juridique.",
          "Human coaching remains relevant for some journeys. This page targets executive coaching vs ai — not medical or legal replacement.",
        )}
      </p>
    </div>
  );
}

