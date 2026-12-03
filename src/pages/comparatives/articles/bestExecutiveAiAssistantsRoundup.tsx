import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { BEST_EXEC_AI_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { ExecAiRankingTable } from "../comparativeInlineTables";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = BEST_EXEC_AI_ROWS;

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "Le best executive AI assistant 2026 n'est pas le plus polyvalent — c'est celui qui vous confronte sans fuiter votre stratégie. ChatGPT, Claude, Copilot = texte ; AEGIS + LOGOS = arbitrage C-Level souverain.",
            "The best 2026 executive AI assistant is not the most versatile — it confronts you without leaking strategy. ChatGPT, Claude, Copilot = text; AEGIS + LOGOS = sovereign C-level arbitration.",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Vérification : décembre 2026", "Last verified: December 2026")} ·{" "}
        <Link to="/alternatives/rewind-limitless">{t(locale, "risque IA cloud", "cloud AI risk")}</Link>
      </p>

      <h2 id="accroche">
        {t(
          locale,
          "Meilleurs assistants IA dirigeant 2026 : classement gouvernance-first",
          "Best executive AI assistants 2026: governance-first ranking",
        )}
      </h2>
      <p>
        {t(
          locale,
          "Un CEO filtre sur confidentialité, posture non complaisante, continuité des arbitrages et coût quand le chatbot remplace une décision formalisée.",
          "A CEO filters on confidentiality, non-flattery, arbitration continuity, and cost when chatbot replaces a formal decision.",
        )}
      </p>

      <h2 id="grille" className={blogSectionHeading}>
        {t(locale, "Tableau 2026 (dirigeant)", "2026 table (executive)")}
      </h2>

      <ExecAiRankingTable locale={locale} />

      <ArticleCallout label={t(locale, "Diagnostic risque", "Risk diagnostic")}>
        <Link to="/tools/cloud-ai-privacy-risk-checker/run">Cloud AI privacy risk checker</Link> —{" "}
        {t(locale, "où vos prompts ComEx transitent.", "where your ComEx prompts flow today.")}
      </ArticleCallout>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <h2 id="quand-chatgpt">{t(locale, "Quand ChatGPT / Claude suffisent", "When ChatGPT / Claude are enough")}</h2>
      <ul>
        <li>{t(locale, "Email non sensible, brainstorm marché public.", "Non-sensitive email, public market brainstorm.")}</li>
        <li>{t(locale, "Brief équipe sans cap table / RH critique.", "Team brief without cap table / critical HR.")}</li>
        <li>
          {t(
            locale,
            "DPA enterprise — toujours pas registre d'arbitrage.",
            "Enterprise DPA — still not an arbitration registry.",
          )}
        </li>
      </ul>

      <h2 id="quand-aegis">{t(locale, "Quand basculer vers LOGOS + AEGIS", "When to switch to LOGOS + AEGIS")}</h2>
      <ul>
        <li>{t(locale, "Dimanche 23 h — conflit, ultimatum, recadrage.", "Sunday 11 p.m. — conflict, ultimatum, reshuffle.")}</li>
        <li>
          {t(
            locale,
            "Vous consultez l'IA pour éviter une décision défendable.",
            "You consult AI to avoid a defensible decision.",
          )}
        </li>
        <li>{t(locale, "People Board + date revue, pas nouveau paragraphe poli.", "People Board + review date, not a polite paragraph.")}</li>
      </ul>
      <p>
        <Link to="/vs/executive-coaching">{t(locale, "Coaching vs LOGOS", "Coaching vs LOGOS")}</Link> ·{" "}
        <Link to="/blog/coach-ia-dirigeants-sparring-vocal">{t(locale, "Sparring vocal", "Voice sparring")}</Link>
      </p>

      <h2 id="stack">{t(locale, "Stack recommandé 2026", "Recommended 2026 stack")}</h2>
      <ol>
        <li>
          <strong>M365 / Google + Copilot/Gemini</strong> — {t(locale, "productivité équipe sous IT.", "team productivity under IT.")}
        </li>
        <li>
          <strong>Claude / ChatGPT</strong> — {t(locale, "hors secret (sinon shadow IT).", "outside secrets (else shadow IT).")}
        </li>
        <li>
          <strong>AEGIS</strong> — {t(locale, "P1, LOGOS vocal, t+30/t+90.", "P1, voice LOGOS, t+30/t+90.")}
        </li>
        <li>
          <Link to="/tools/executive-saas-runrate-calculator">{t(locale, "Audit run-rate SaaS", "SaaS run-rate audit")}</Link>
        </li>
      </ol>

      <h2 id="anti">Anti-patterns</h2>
      <ul>
        <li>{t(locale, "Board pack complet dans chatbot gratuit.", "Full board pack in free chatbot.")}</li>
        <li>{t(locale, "Comité remplacé par « réponse IA » sans seuil.", "Committee replaced by AI answer without threshold.")}</li>
        <li>{t(locale, "4 LLM sans vault.", "4 LLMs without vault.")}</li>
      </ul>

      <p className={blogBodyMuted}>
        {t(
          locale,
          "Mise à jour si assistants enterprise publient confrontation + registre exportable + zéro rétention vérifiable.",
          "Updated when enterprise assistants ship confrontation + exportable registry + verifiable zero retention.",
        )}
      </p>
    </div>
  );
}

