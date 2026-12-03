import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { NOTION_SECOND_BRAIN_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = NOTION_SECOND_BRAIN_ROWS;

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "Notion est un excellent conteneur flexible ; comme « second cerveau » dirigeant, il devient vite un cimetière de notes — capture facile, retrieval difficile, gouvernance faible sur les arbitrages. AEGIS inverse la logique : moins de pages, plus de verdicts datés.",
            "Notion is a flexible container; as an executive second brain it becomes a note graveyard — easy capture, hard retrieval, weak arbitration governance. AEGIS inverts the logic: fewer pages, more dated verdicts.",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Vérification : décembre 2026", "Last verified: December 2026")} ·{" "}
        {t(locale, "Notion enterprise guides", "Notion enterprise guides")} ·{" "}
        <Link to="/tools/second-brain-waste-audit">
          {t(locale, "audit gaspillage second brain", "second brain waste audit")}
        </Link>
      </p>

      <h2 id="accroche">
        {t(
          locale,
          "Notion second brain vs exocortex décisionnel AEGIS",
          "Notion second brain vs AEGIS decision exocortex",
        )}
      </h2>
      <p>
        {t(
          locale,
          "La requête Notion second brain mélange deux besoins : ne rien perdre et ne pas se tromper. Notion excelle sur le premier. Le dirigeant sous pression échoue surtout sur le second : retrouver en 30 secondes le bon contexte pour trancher un recadrage, un pricing ou un conflit d'associés.",
          "The Notion second brain query mixes two needs: never lose anything and never choose wrong. Notion excels at the first. Under pressure, executives fail on the second: retrieving the right context in 30 seconds for a C-level call, pricing move, or co-founder dispute.",
        )}
      </p>

      <h2 id="symptomes" className={blogSectionHeading}>
        {t(
          locale,
          "Symptômes d'un second brain Notion « réussi » mais inutile",
          'Symptoms of a "successful" but useless Notion workspace',
        )}
      </h2>
      <ul>
        <li>
          {t(
            locale,
            "Des centaines de pages, propriétés personnalisées, mais aucun registre d'arbitrage.",
            "Hundreds of pages, custom properties, zero arbitration registry.",
          )}
        </li>
        <li>
          {t(
            locale,
            "Recherche qui ramène 40 résultats obsolètes (auteur parti, politique RH changée).",
            "Search returns 40 stale results (departed owners, changed HR policy).",
          )}
        </li>
        <li>
          {t(
            locale,
            "2–4 h / semaine de maintenance (tags, déplacement, « nettoyage du workspace »).",
            "2–4 h/week maintenance (tags, moves, workspace cleanup).",
          )}
        </li>
        <li>
          {t(
            locale,
            "IA qui résume des notes contradictoires sans confronter votre angle mort.",
            "AI summarizes contradictory notes without confronting your blind spot.",
          )}
        </li>
      </ul>
      <p>
        {t(
          locale,
          "Les équipes à 500–1000 personnes décrivent souvent Notion comme canal de diffusion ponctuel (Slack → Notion → oubli en 2 semaines) plutôt que comme mémoire décisionnelle tenue à jour.",
          "Teams at 500–1000 people often use Notion as a two-week broadcast channel (Slack → Notion → forgotten) rather than durable decision memory.",
        )}
      </p>

      <ArticleCallout label={t(locale, "Quantifier le gaspillage", "Quantify waste")}>
        <Link to="/tools/second-brain-waste-audit/run">Second Brain Waste Audit</Link> —{" "}
        {t(
          locale,
          "estime notes mortes et heures de tri / an.",
          "estimates dead notes and sorting hours per year.",
        )}
      </ArticleCallout>

      <h2 id="limites-enterprise" className={blogSectionHeading}>
        {t(locale, "Limites structurelles à l'échelle (gouvernance dirigeant)", "Structural limits at scale (exec governance)")}
      </h2>
      <ol>
        <li>
          <strong>Permissions</strong> —{" "}
          {t(locale, "page/workspace, rarement adaptées à secret stratégique ComEx pur.", "page/workspace, rarely pure ComEx strategic secrecy.")}
        </li>
        <li>
          <strong>Discoverability</strong> —{" "}
          {t(locale, "la recherche punit les workspaces volumineux sans gouvernance forte.", "search punishes large workspaces without strong governance.")}
        </li>
        <li>
          <strong>Performance</strong> —{" "}
          {t(locale, "bases liées lourdes = friction au moment où vous vouliez arbitrer vite.", "heavy linked databases = friction when you needed fast arbitration.")}
        </li>
        <li>
          <strong>{t(locale, "Discipline", "Discipline")}</strong> —{" "}
          {t(locale, "flexibilité = chacun construit son chaos ; pas de P1–P5 imposé par design.", "flexibility = everyone builds chaos; no P1–P5 by design.")}
        </li>
      </ol>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <h2 id="notion-utile">{t(locale, "Quand Notion reste pertinent", "When Notion still fits")}</h2>
      <ul>
        <li>{t(locale, "Playbooks ops, onboarding équipe, documentation produit partagée.", "Ops playbooks, team onboarding, shared product docs.")}</li>
        <li>
          {t(
            locale,
            "Brouillons collaboratifs avant arbitrage — puis export du verdict vers AEGIS.",
            "Collaborative drafts before arbitration — then export verdict to AEGIS.",
          )}
        </li>
        <li>{t(locale, "Wikis à courte durée de vie (lancement, campagne).", "Short-lived wikis (launch, campaign).")}</li>
      </ul>

      <h2 id="architecture">
        {t(locale, "Architecture AEGIS : capture minimale, arbitrage maximal", "AEGIS architecture: minimal capture, maximal arbitration")}
      </h2>
      <p>
        {t(
          locale,
          "Au lieu de capturer tout, AEGIS capture ce qui engage : hypothèse, parties prenantes (People Board), verdict, date de revue. LOGOS attaque l'angle mort pendant que l'émotion est chaude.",
          "Instead of capturing everything, AEGIS captures what binds you: hypothesis, stakeholders (People Board), verdict, review date. LOGOS hits the blind spot while emotion is hot.",
        )}
      </p>
      <p>
        <Link to="/blog/coach-ia-dirigeants-sparring-vocal">
          {t(locale, "Sparring vocal vs notes", "Voice sparring vs notes")}
        </Link>
        .{" "}
        <Link to="/tools/executive-saas-runrate-calculator">
          {t(locale, "Taxe abonnements productivité", "Productivity SaaS run-rate tax")}
        </Link>
        .
      </p>

      <h2 id="migration">{t(locale, "Migration sans big-bang", "Migration without big-bang")}</h2>
      <ol>
        <li>{t(locale, "Audit waste (30 % de notes relues ? 50 %+ de gaspillage ?).", "Waste audit (< 30% notes reread? > 50% waste?).")}</li>
        <li>
          {t(
            locale,
            "Geler les nouvelles bases « projet vie » ; ouvrir 3 arbitrages P1 dans le registre.",
            "Freeze new life-project databases; open 3 P1 arbitrations in the registry.",
          )}
        </li>
        <li>
          {t(
            locale,
            "Déplacer uniquement People Board + décisions ouvertes — pas l'archive entière.",
            "Move only People Board + open decisions — not the full archive.",
          )}
        </li>
        <li>
          {t(
            locale,
            "Garder Notion en lecture pour l'équipe ; AEGIS en écriture pour le dirigeant.",
            "Keep Notion read-only for the team; AEGIS write for the executive.",
          )}
        </li>
      </ol>

      <h2 id="comparatif-pkm">{t(locale, "Panorama rapide PKM 2026", "Quick PKM panorama 2026")}</h2>
      <p>
        <Link to="/comparatif/best-pkm-second-brain">
          {t(locale, "Best PKM & second brain 2026", "Best PKM & second brain 2026")}
        </Link>
        .
      </p>
      <p>
        <strong>Obsidian</strong> —{" "}
        {t(
          locale,
          "souverain local, puissant — mais même problème de curation sans registre décisionnel.",
          "local sovereignty, powerful — same curation problem without decision registry.",
        )}{" "}
        <strong>Apple Notes</strong> —{" "}
        {t(locale, "friction zéro, retrieval faible.", "zero friction, weak retrieval.")}{" "}
        <strong>Notion AI</strong> —{" "}
        {t(locale, "accélère la saisie, pas la confrontation.", "speeds capture, not confrontation.")}
      </p>

      <p className={blogBodyMuted}>
        {t(
          locale,
          "Honnêteté produit : si votre douleur est « je perds des idées marketing », Notion suffit peut-être. Si votre douleur est « je reporte les mêmes arbitrages C-Level », comparez au registre + LOGOS.",
          'Product honesty: if the pain is "I lose marketing ideas," Notion may be enough. If the pain is "I defer the same C-level calls," compare registry + LOGOS.',
        )}
      </p>
    </div>
  );
}

