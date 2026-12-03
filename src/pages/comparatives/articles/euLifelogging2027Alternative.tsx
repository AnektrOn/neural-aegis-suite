import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { EU_LIFELOGGING_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { EuRegionTable } from "../comparativeInlineTables";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = EU_LIFELOGGING_ROWS;

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "Après le rachat Limitless par Meta (déc. 2025), Rewind / Limitless n'est plus disponible en UE et au Royaume-Uni. Migrer : export transcripts, arrêt bots sensibles, registre d'arbitrage souverain — pas un nouvel enregistreur omniscient.",
            "After Meta's Dec 2025 Limitless acquisition, Rewind/Limitless is unavailable in the EU and UK. Migrate: export transcripts, stop sensitive bots, sovereign arbitration registry — not another omniscient recorder.",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Sources : FAQ Limitless déc. 2025", "Sources: Limitless FAQ Dec 2025")} ·{" "}
        <Link to="/alternatives/rewind-limitless">Rewind/Limitless</Link> ·{" "}
        {t(locale, "vérification déc. 2026", "verified Dec 2026")}
      </p>

      <h2 id="accroche">
        {t(locale, "Alternatives lifelogging UE 2027 : après Meta, que faire ?", "EU lifelogging alternatives 2027: after Meta, what now?")}
      </h2>
      <p>
        {t(
          locale,
          "Limitless Europe alternative explose depuis la coupure. Vous n'avez peut-être plus besoin d'archiver chaque pixel — vous devez reconstruire une mémoire décisionnelle, pas un dossier FBI de vos journées.",
          "Limitless Europe alternative spiked after the shutdown. You may not need every pixel archived — rebuild decision memory, not an FBI file of your days.",
        )}
      </p>

      <h2 id="timeline" className={blogSectionHeading}>
        {t(locale, "Chronologie officielle (synthèse)", "Official timeline (summary)")}
      </h2>
      <ul>
        <li>
          <strong>Meta</strong> — {t(locale, "Limitless rejoint wearables / IA personnelle.", "Limitless joins wearables / personal AI.")}
        </li>
        <li>
          <strong>5 Dec 2025</strong> —{" "}
          {t(locale, "fin UE, UK, Brésil, Chine, Israël, Corée, Turquie.", "end EU, UK, Brazil, China, Israel, Korea, Turkey.")}
        </li>
        <li>
          <strong>19 Dec 2025</strong> —{" "}
          {t(locale, "dernier export puis suppression comptes ; Rewind sunset capture.", "last export then account deletion; Rewind capture sunset.")}
        </li>
        <li>
          <strong>2026</strong> —{" "}
          {t(locale, "Pendant supporté hors zones coupées ; plus de ventes neuves.", "Pendant supported outside cut regions; no new sales.")}
        </li>
      </ul>

      <EuRegionTable locale={locale} />

      <ArticleCallout label={t(locale, "Si vous étiez en UE", "If you were in the EU")}>
        {t(
          locale,
          "Fenêtre d'export passée : reconstituer les arbitrages ouverts (cap table, board, RH), pas un lifelog.",
          "Export window closed: rebuild open arbitrations (cap table, board, HR), not a lifelog.",
        )}
      </ArticleCallout>

      <h2 id="risques">
        {t(locale, "Risques GDPR & ComEx si vous remplacez par un autre bot", "GDPR & ComEx risks if you swap in another bot")}
      </h2>
      <ol>
        <li>
          <strong>{t(locale, "Bots meeting", "Meeting bots")}</strong> (Otter, Fireflies) —{" "}
          {t(locale, "consentement, données US, secret ComEx.", "consent, US data, ComEx secrecy.")}
        </li>
        <li>
          <strong>{t(locale, "Nouveau lifelogger", "New lifelogger")}</strong> —{" "}
          {t(locale, "même risque rachat / régions.", "same acquisition / region risk.")}
        </li>
        <li>
          <strong>Shadow LLM</strong> —{" "}
          {t(locale, "transcripts perdus dans ChatGPT = double fuite.", "lost transcripts in ChatGPT = double leak.")}
        </li>
      </ol>
      <p>
        <Link to="/tools/cloud-ai-privacy-risk-checker/run">
          {t(locale, "Diagnostic confidentialité IA cloud", "Cloud AI privacy checker")}
        </Link>
      </p>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <h2 id="migration">{t(locale, "Plan migration 7 jours (dirigeant UE)", "7-day migration (EU executive)")}</h2>
      <ol>
        <li>{t(locale, "Exporter le reste ; classer décisions ouvertes uniquement.", "Export what remains; classify open decisions only.")}</li>
        <li>{t(locale, "3 P1 sans date butoir — matrice fondateur.", "3 P1s with no deadline — founder matrix.")}</li>
        <li>{t(locale, "Couper bots sur board / associés.", "Cut bots on board / partner calls.")}</li>
        <li>{t(locale, "People Board : mandats post-crise.", "People Board: post-crisis mandates.")}</li>
        <li>{t(locale, "LOGOS : un débrief par arbitrage critique.", "LOGOS: one debrief per critical arbitration.")}</li>
        <li>{t(locale, "Revue t+30 sur chaque verdict migré.", "t+30 review on each migrated verdict.")}</li>
      </ol>

      <h2 id="alternatives">{t(locale, "Panorama alternatives par intention", "Alternatives by intent")}</h2>
      <p>
        <strong>{t(locale, "Retrouver des paroles", "Find words")}:</strong>{" "}
        {t(locale, "archives exportées — pas nouvelle capture totale.", "exported archives — not new total capture.")}
      </p>
      <p>
        <strong>{t(locale, "Réunions équipe", "Team meetings")}:</strong>{" "}
        <Link to="/comparatif/best-pkm-second-brain">PKM 2026</Link>
      </p>
      <p>
        <strong>{t(locale, "Arbitrage CEO", "CEO arbitration")}:</strong>{" "}
        <Link to="/alternatives/rewind-limitless">Rewind alternative</Link>
      </p>
      <p>
        <strong>{t(locale, "Assistants IA", "AI assistants")}:</strong>{" "}
        <Link to="/comparatif/best-executive-ai-assistants">{t(locale, "classement assistants", "executive ranking")}</Link>
      </p>

      <h2 id="2027">{t(locale, "Feuille de route 2027 (prudence)", "2027 outlook (caution)")}</h2>
      <p>
        {t(
          locale,
          "Séparer mémoire d'entreprise (ops) et arbitrage personnel (Vault) plutôt qu'un outil « qui voit tout ».",
          "Separate company memory (ops) and personal arbitration (Vault) rather than one tool that sees everything.",
        )}
      </p>

      <p className={blogBodyMuted}>
        {t(
          locale,
          "Page révisée si réouverture UE ou successeur européen certifié. Dernière vérification : décembre 2026.",
          "Page updated if EU reopening or certified European successor. Last verified: December 2026.",
        )}
      </p>
    </div>
  );
}