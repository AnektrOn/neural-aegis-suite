import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { BEST_PKM_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { PkmRankingTable } from "../comparativeInlineTables";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = BEST_PKM_ROWS;

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "Aucun best PKM second brain 2026 ne remplace un registre d'arbitrage. Notion = collaboration, Obsidian = local, Mem = capture — AEGIS gagne quand il faut trancher maintenant.",
            "No 2026 PKM second brain replaces an arbitration registry. Notion = collaboration, Obsidian = local, Mem = capture — AEGIS wins when you must decide now.",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Vérification : décembre 2026", "Last verified: December 2026")} ·{" "}
        <Link to="/vs/notion-second-brain">Notion vs AEGIS</Link>
      </p>

      <h2 id="accroche">
        {t(locale, "Best PKM & second brain 2026 : classement honnête pour dirigeants", "Best PKM & second brain 2026: honest executive ranking")}
      </h2>
      <p>
        {t(
          locale,
          "Pour un CEO, la question est : qui réduit le délai entre tension et verdict ? Nous classons capture, retrieval sous stress, gouvernance et coût de maintenance.",
          "For a CEO the question is: who shrinks time from tension to verdict? We score capture, stress retrieval, governance, and maintenance cost.",
        )}
      </p>

      <h2 id="critères" className={blogSectionHeading}>
        {t(locale, "Grille de notation (méthodo déc. 2026)", "Scoring grid (Dec 2026 method)")}
      </h2>
      <p>
        {t(
          locale,
          "Pondération : retrieval < 60 s sous stress 30 %, confidentialité ComEx 25 %, coût cognitif 25 %, revue t+90 20 %. Nous sommes l'un des acteurs notés.",
          "Weights: sub-60s stress retrieval 30%, ComEx confidentiality 25%, cognitive cost 25%, t+90 review 20%. We are one of the vendors scored.",
        )}
      </p>

      <PkmRankingTable locale={locale} />

      <ArticleCallout label={t(locale, "Audit waste", "Waste audit")}>
        <Link to="/tools/second-brain-waste-audit/run">Second Brain Waste Audit</Link> —{" "}
        {t(
          locale,
          "si > 50 % gaspillage : séparer ops (Notion) et arbitrage (AEGIS).",
          "if > 50% waste: split ops (Notion) and arbitration (AEGIS).",
        )}
      </ArticleCallout>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <h2 id="notion">#1 {t(locale, "collaboration — Notion", "collaboration — Notion")}</h2>
      <p>
        {t(locale, "Playbooks, onboarding, specs — pas litige associé 22 h.", "Playbooks, onboarding, specs — not 10 p.m. co-founder fight.")}{" "}
        <Link to="/vs/notion-second-brain">{t(locale, "Détail comparatif", "Full comparison")}</Link>
      </p>

      <h2 id="obsidian">#2 {t(locale, "souveraineté locale — Obsidian", "local sovereignty — Obsidian")}</h2>
      <p>
        {t(
          locale,
          "Excellent hors cloud sensible ; sans verdict daté = second cimetière Markdown.",
          "Great off sensitive cloud; without dated verdicts = second Markdown graveyard.",
        )}
      </p>

      <h2 id="mem-reflect">Mem &amp; Reflect</h2>
      <p>
        {t(
          locale,
          "Capture rapide ; peu adapté au secret ComEx pur et revue t+30.",
          "Fast capture; poor fit for pure ComEx secrecy and t+30 review.",
        )}
      </p>

      <h2 id="stack">{t(locale, "Stack hybride recommandé (CEO 50–500 p.)", "Recommended hybrid stack (CEO 50–500)")}</h2>
      <ol>
        <li>
          <strong>Notion</strong> — {t(locale, "wiki équipe, owner nommé.", "team wiki, named owner.")}
        </li>
        <li>
          <strong>Obsidian / Apple Notes</strong> — {t(locale, "brouillons non stratégiques.", "non-strategic drafts.")}
        </li>
        <li>
          <strong>AEGIS</strong> — {t(locale, "P1, People Board, LOGOS.", "P1, People Board, LOGOS.")}
        </li>
        <li>
          {t(locale, "Audit trimestriel waste + archiver 1 page / 10 créées.", "Quarterly waste audit + archive 1 page per 10 created.")}
        </li>
      </ol>

      <h2 id="anti-patterns">Anti-patterns 2026</h2>
      <ul>
        <li>{t(locale, "Dupliquer chaque décision dans Notion + Slack + email.", "Duplicate every decision in Notion + Slack + email.")}</li>
        <li>{t(locale, "CEO OS 200 pages avant premier verdict.", "200-page CEO OS before first verdict.")}</li>
        <li>{t(locale, "Summarization IA ≠ confrontation angle mort.", "AI summary ≠ blind-spot confrontation.")}</li>
        <li>
          <Link to="/tools/executive-saas-runrate-calculator">{t(locale, "Taxe run-rate SaaS", "SaaS run-rate tax")}</Link>
        </li>
      </ul>

      <h2 id="achat">{t(locale, "Comment choisir en 15 minutes", "How to choose in 15 minutes")}</h2>
      <ol>
        <li>{t(locale, "3 arbitrages ouverts sans date butoir.", "3 open arbitrations with no deadline.")}</li>
        <li>{t(locale, "Mesure waste (audit).", "Measure waste (audit).")}</li>
        <li>
          {t(
            locale,
            "Douleur retrieval → réduire outils ; douleur trancher → AEGIS P1.",
            "Retrieval pain → fewer tools; decide pain → AEGIS P1.",
          )}
        </li>
        <li>
          <Link to="/quiz">{t(locale, "Diagnostic", "Audit")}</Link>
        </li>
      </ol>

      <p className={blogBodyMuted}>
        {t(
          locale,
          "Mise à jour si acteurs PKM enterprise publient revue t+90 native.",
          "Updated when enterprise PKM vendors ship native t+90 review.",
        )}
      </p>
    </div>
  );
}

