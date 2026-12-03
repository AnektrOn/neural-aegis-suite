import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { REWIND_LIMITLESS_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { MarketSnapshotTable } from "../comparativeInlineTables";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = REWIND_LIMITLESS_ROWS;

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "Rewind et Limitless excellent à retrouver ce qui a été dit ; un dirigeant sous pression doit trancher ce qu'il reporte. Depuis le rachat Meta (déc. 2025), continuité produit et UE ajoutent un risque opérationnel distinct du cloud.",
            "Rewind and Limitless excel at finding what was said; an executive under pressure must decide what they keep deferring. Since Meta's Dec 2025 deal, product continuity and EU add operational risk beyond cloud.",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Dernière vérification : décembre 2026", "Last verified: December 2026")} · Limitless Help Center · Meta
        acquisition · {t(locale, "méthode grille AEGIS", "AEGIS executive grid")}
      </p>

      <h2 id="accroche">{t(locale, "Au-delà de l'enregistrement passif", "Beyond passive recording")}</h2>
      <p>
        {t(
          locale,
          "Rewind (Mac local, recherche sémantique) puis Limitless (réunions + Pendant, résumés IA) attire les fondateurs épuisés par l'amnésie contextuelle. Le besoin est réel : arbitrer un recadrage CTO sans les trois conversations qui ont bloqué.",
          "Rewind (local Mac, semantic search) then Limitless (meetings + Pendant, AI summaries) attracts founders tired of context amnesia. The need is real: arbitrate a CTO reshuffle without the three conversations that caused the block.",
        )}
      </p>
      <p>
        {t(
          locale,
          "Pour le ComEx, deux ruptures rendent le lifelogging cloud incomplet comme infrastructure de gouvernance :",
          "For the exec committee, two breaks make cloud lifelogging incomplete as governance infrastructure:",
        )}
      </p>
      <ul>
        <li>
          <strong>{t(locale, "Risque de données", "Data risk")}</strong> —{" "}
          {t(
            locale,
            "levées, litiges, comités sur cloud + pipelines IA tiers ; consentement requis (Limitless déc. 2025).",
            "fundraises, disputes, board topics on cloud + third-party AI pipelines; consent required (Limitless Dec 2025).",
          )}
        </li>
        <li>
          <strong>{t(locale, "Donnée brute ≠ décision", "Raw data ≠ decision")}</strong> —{" "}
          {t(
            locale,
            "mémoire utile = hypothèse, verdict, t+30 — pas seulement mots prononcés.",
            "useful memory = hypothesis, verdict, t+30 — not just words spoken.",
          )}
        </li>
      </ul>

      <h2 id="paysage" className={blogSectionHeading}>
        {t(locale, "Paysage 2025–2026 : Rewind local → Limitless/Meta", "2025–2026 landscape: local Rewind → Limitless/Meta")}
      </h2>
      <p>
        <strong>Rewind (2022–2025)</strong> —{" "}
        {t(locale, "Apple Silicon local, confidentialité, sans arbitrage structuré.", "local Apple Silicon, privacy, no structured arbitration.")}
      </p>
      <p>
        <strong>2024 Limitless</strong> —{" "}
        {t(
          locale,
          "cloud chiffré, Pendant ~99 $, 19–29 $/mois IA (grilles 2024–2025).",
          "encrypted cloud, ~$99 Pendant, $19–29/mo AI (2024–2025 grids).",
        )}
      </p>
      <p>
        <strong>5 Dec 2025 Meta</strong> —{" "}
        <Link to="/alternatives/eu-lifelogging-2027">{t(locale, "Guide UE", "EU guide")}</Link>.{" "}
        {t(
          locale,
          "Fin ventes Pendant, arrêt capture desktop/web, indisponibilité UE, Rewind Mac inutilisable mi-déc. 2025.",
          "Pendant sales end, desktop/web capture stop, EU unavailable, Rewind Mac disabled mid-Dec 2025.",
        )}
      </p>
      <ArticleCallout label={t(locale, "Pour les dirigeants UE", "For EU executives")}>
        {t(
          locale,
          "Risque continuité fournisseur et portabilité archives — ",
          "Vendor continuity and archive portability — ",
        )}
        <Link to="/alternatives/eu-lifelogging-2027">{t(locale, "migration lifelogging UE", "EU lifelogging migration")}</Link>
      </ArticleCallout>
      <p>
        <Link to="/comparatif/best-executive-ai-assistants">{t(locale, "Assistants IA dirigeant 2026", "Executive AI assistants 2026")}</Link>
      </p>

      <h2 id="marche">{t(locale, "Panorama alternatives « mémoire »", "Memory-tool panorama")}</h2>
      <p>
        {t(
          locale,
          "« rewind ai alternative » regroupe des intentions différentes :",
          "“rewind ai alternative” mixes different intents:",
        )}
      </p>
      <MarketSnapshotTable locale={locale} />
      <p>
        {t(
          locale,
          "Productivité équipe — pas registre P1–P5 ni sparring vocal (",
          "Team productivity — not P1–P5 registry or voice sparring (",
        )}
        <Link to="/blog/coach-ia-dirigeants-sparring-vocal">{t(locale, "voir article", "see article")}</Link>
        ).
      </p>

      <h2 className={blogSectionHeading}>
        {t(locale, "Ce que Rewind et Limitless ont structuralement manqué", "What Rewind & Limitless structurally missed")}
      </h2>
      <ol>
        <li>
          {t(
            locale,
            "Souveraineté contractuelle (DPO, sous-traitants IA, J+365).",
            "Contractual sovereignty (DPO, AI subprocessors, D+365).",
          )}
        </li>
        <li>
          {t(
            locale,
            "Transcription ≠ intelligence décisionnelle.",
            "Transcription ≠ decision intelligence.",
          )}
        </li>
        <li>
          {t(
            locale,
            "Miroir actif, pas magnétophone ni résumé flatteur.",
            "Active mirror, not recorder or flattering summary.",
          )}
        </li>
        <li>
          {t(
            locale,
            "Dépendance plateforme : rachat, sunset régional.",
            "Platform dependency: acquisition, regional sunset.",
          )}
        </li>
      </ol>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <ArticleCallout label={t(locale, "Évaluer le risque cloud", "Assess cloud risk")}>
        <Link to="/tools/cloud-ai-privacy-risk-checker/run">
          {t(locale, "Diagnostic confidentialité IA cloud", "Cloud AI privacy checker")}
        </Link>
      </ArticleCallout>

      <h2 id="angles-morts">{t(locale, "Trois angles morts structurels", "Three structural blind spots")}</h2>
      <h3>1. {t(locale, "Illusion technique", "Technical illusion")}</h3>
      <p>
        {t(
          locale,
          "Archivez sans arbitrer : plus de transcripts, moins de verdicts P1.",
          "Archive without arbitrating: more transcripts, fewer P1 verdicts.",
        )}
      </p>
      <h3>2. {t(locale, "Coût caché", "Hidden cost")}</h3>
      <p>
        {t(
          locale,
          "2–6 h/semaine tri et consentement (",
          "2–6 h/week sort and consent (",
        )}
        <Link to="/blog/cout-reel-coaching-dirigeant-annuel">{t(locale, "comme coaching", "like coaching")}</Link>
        ).
      </p>
      <h3>3. {t(locale, "Architecture AEGIS", "AEGIS architecture")}</h3>
      <p>
        {t(
          locale,
          "Vault, P1–P5, People Board, LOGOS = mémoire + verdicts ; lifelogging = événements + texte.",
          "Vault, P1–P5, People Board, LOGOS = memory + verdicts; lifelogging = events + text.",
        )}
      </p>

      <h2 id="gouvernance">{t(locale, "Gouvernance : consentement, rétention, IA", "Governance: consent, retention, AI")}</h2>
      <p>
        {t(
          locale,
          "Consentement ComEx, stockage cloud, fournisseurs IA — question CEO : le comité accepterait hors périmètre AEGIS ?",
          "ComEx consent, cloud storage, AI vendors — CEO question: would the board accept outside AEGIS scope?",
        )}
      </p>

      <h2 id="quand-utiliser">{t(locale, "Quand garder / basculer", "When to keep / switch")}</h2>
      <ul>
        <li>
          <strong>{t(locale, "Garder", "Keep")}</strong> —{" "}
          {t(locale, "notes perso, podcasts, formation non stratégique.", "personal notes, podcasts, non-strategic training.")}
        </li>
        <li>
          <strong>{t(locale, "Isoler", "Isolate")}</strong> —{" "}
          {t(locale, "board, levée, RH, associés → registre souverain.", "board, fundraise, HR, partners → sovereign registry.")}
        </li>
        <li>
          <strong>{t(locale, "Compléter", "Add")}</strong> —{" "}
          {t(locale, "LOGOS entre comités, pas « quand j'aurai le transcript ».", "LOGOS between committees, not when I have the transcript.")}
        </li>
      </ul>

      <h2 id="migration">{t(locale, "Migration pragmatique", "Pragmatic migration")}</h2>
      <ol>
        <li>{t(locale, "Exporter / purger archives fournisseur (UE : 2025).", "Export / purge vendor archives (EU: 2025).")}</li>
        <li>
          <Link to="/tools/cloud-ai-privacy-risk-checker/run">{t(locale, "Diagnostic stack", "Stack diagnostic")}</Link>
        </li>
        <li>{t(locale, "P1–P5 sur 3 arbitrages ouverts.", "P1–P5 on 3 open arbitrations.")}</li>
        <li>{t(locale, "LOGOS sur un angle mort — timer jusqu'au verdict.", "LOGOS on one blind spot — time to verdict.")}</li>
        <li>{t(locale, "Meeting tool ops ; AEGIS périmètre dirigeant.", "Meeting tool for ops; AEGIS for executive scope.")}</li>
      </ol>

      <h2 id="sources">{t(locale, "Sources & lecture croisée", "Sources & further reading")}</h2>
      <ul>
        <li>{t(locale, "Limitless — Meta & FAQ déc. 2025", "Limitless — Meta & FAQ Dec 2025")}</li>
        <li>{t(locale, "Politique confidentialité Limitless", "Limitless privacy policy")}</li>
        <li>
          <Link to="/vs/executive-coaching">Coaching vs LOGOS</Link> ·{" "}
          <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">
            {t(locale, "Arbitrages du soir", "Evening arbitrations")}
          </Link>
        </li>
      </ul>

      <p className={blogBodyMuted}>
        {t(
          locale,
          "AEGIS n'attaque pas la capture utile au bon périmètre ; il convertit l'intention lifelogging en registre d'arbitrage + sparring souverain.",
          "AEGIS does not attack useful capture in the right scope; it converts lifelogging intent into arbitration registry + sovereign sparring.",
        )}
      </p>
    </div>
  );
}

