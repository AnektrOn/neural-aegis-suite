import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { CO_FOUNDER_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { FounderProtocolTable } from "../comparativeInlineTables";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = CO_FOUNDER_ROWS;

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "La requête co-founder dispute resolution arrive souvent après l'email du dimanche soir. Les avocats protègent une position ; ils ne dépersonnalisent pas le conflit. AEGIS force carte relationnelle, faits bruts et verdict avant que les honoraires ne brûlent la valeur.",
            "The co-founder dispute resolution query often follows the Sunday-night email. Lawyers defend a position; they do not depersonalize conflict. AEGIS forces relational map, raw facts, and verdict before fees burn value.",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Vérification : décembre 2026", "Last verified: December 2026")} ·{" "}
        <Link to="/blog/conflit-associes-startup-non-dits">
          {t(locale, "guide conflit associés", "co-founder conflict guide")}
        </Link>
      </p>

      <h2 id="accroche">
        {t(
          locale,
          "Résolution conflit associés : avant l'avocat, après le non-dit",
          "Co-founder dispute resolution: after unspoken fractures, before lawyers",
        )}
      </h2>
      <p>
        {t(
          locale,
          "Veto bloqué, recrutement gelé, clause menacée : la voie légale est légitime mais tardive si vous n'avez pas séparé mandat fondateur, fait observable et angle mort émotionnel.",
          "Blocked veto, frozen hiring, threatened clause: legal route is legitimate but late if you have not separated founder mandate, observable fact, and emotional blind spot.",
        )}
      </p>
      <p>
        {t(
          locale,
          "Périmètre pré-avocat : environ 65 % des fractures associés auraient pu être arbitrées plus tôt avec mandat, faits et registre daté.",
          "Pre-lawyer scope: roughly 65% of founder fractures could have been arbitrated earlier with mandate, facts, and a dated registry.",
        )}
      </p>

      <h2 id="echec" className={blogSectionHeading}>
        {t(locale, "Pourquoi les sorties classiques aggravent le cas", "Why classic exits make it worse")}
      </h2>
      <ul>
        <li>
          <strong>{t(locale, "Dîner « on en parle »", 'Dinner “let’s talk”')}</strong> —{" "}
          {t(locale, "apaise l'ego, zéro décision formalisée.", "soothes ego, zero formal decision.")}
        </li>
        <li>
          <strong>{t(locale, "Coach exécutif", "Executive coach")}</strong> —{" "}
          <Link to="/vs/executive-coaching">LOGOS vs coaching</Link>
        </li>
        <li>
          <strong>{t(locale, "Cercle de pairs", "Peer circle")}</strong> —{" "}
          <Link to="/alternatives/vistage-ypo">Vistage/YPO</Link>
        </li>
        <li>
          <strong>{t(locale, "Chatbot cloud", "Cloud chatbot")}</strong> —{" "}
          {t(locale, "pas de People Board, risque fuite.", "no People Board, leak risk.")}
        </li>
        <li>
          <strong>{t(locale, "Avocat", "Lawyer")}</strong> —{" "}
          {t(locale, "15–80 k€+, valeur qui fond.", "€15–80k+, value melts.")}
        </li>
      </ul>

      <ArticleCallout label={t(locale, "Méthode 72 h", "72 h method")}>
        {t(
          locale,
          "Cartographier → faits → trancher P1 → revue t+30 avant courrier formalisé.",
          "Map → facts → P1 verdict → t+30 review before formal mail.",
        )}
      </ArticleCallout>

      <h2 id="protocole">{t(locale, "Protocole AEGIS (pré-avocat)", "AEGIS protocol (pre-lawyer)")}</h2>
      <ol>
        <li>
          <strong>People Board</strong> —{" "}
          {t(locale, "mandat, dette perçue, dernier fait déclencheur.", "mandate, perceived debt, last trigger fact.")}
        </li>
        <li>
          <strong>P1–P5</strong> —{" "}
          {t(locale, "un seul P1 ouvert sur le conflit.", "one open P1 on the conflict.")}
        </li>
        <li>
          <strong>LOGOS</strong> —{" "}
          {t(locale, "quel angle mort je protège en refusant la conversation ?", "which blind spot am I protecting by refusing the conversation?")}
        </li>
        <li>
          {t(locale, "Verdict écrit : hypothèse, option rejetée, seuil, date.", "Written verdict: hypothesis, rejected option, threshold, date.")}
        </li>
        <li>
          {t(locale, "Ensuite seulement : avocat, médiateur, pacte.", "Only then: lawyer, mediator, pact.")}
        </li>
      </ol>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <h2 id="cas">{t(locale, "Trois scénarios fondateurs (2026)", "Three founder scenarios (2026)")}</h2>
      <p>
        <strong>CEO / CTO — VP Sales veto:</strong>{" "}
        {t(
          locale,
          "8 semaines de gel ; P1 = seuil CAC ; recrutement conditionnel 90 jours.",
          "8 weeks frozen; P1 = CAC threshold; conditional 90-day hire.",
        )}
      </p>
      <p>
        <strong>Co-CEO pivot:</strong>{" "}
        {t(
          locale,
          "People Board révèle dette asymétrique ; LOGOS sur réflexe Victime.",
          "People Board reveals asymmetric debt; LOGOS on Victim reflex.",
        )}
      </p>
      <p>
        <strong>{t(locale, "Trois associés — clause sortie", "Three partners — exit clause")}:</strong>{" "}
        {t(
          locale,
          "arrêt email 23 h ; conversation avec faits le lendemain.",
          "stop the 11 p.m. email; fact-based talk next morning.",
        )}
      </p>

      <FounderProtocolTable locale={locale} />

      <h2 id="checklist">{t(locale, "Checklist dimanche soir (sans envoyer le mail)", "Sunday-night checklist (do not send the email)")}</h2>
      <ol>
        <li>{t(locale, "Victime, Marchandage ou Sabotage ? (voir blog)", "Victim, Bargaining, or Sabotage? (see blog)")}</li>
        <li>{t(locale, "3 faits bruts vérifiables.", "3 verifiable raw facts.")}</li>
        <li>{t(locale, "LOGOS 10 min — angle mort, pas réplique.", "LOGOS 10 min — blind spot, not reply.")}</li>
        <li>
          <Link to="/tools/founder-prioritization-matrix/run">P1–P5</Link>
        </li>
        <li>{t(locale, "Pas d'envoi avant 8 h (sauf urgence réglementaire).", "No send before 8 a.m. (unless regulatory emergency).")}</li>
      </ol>

      <h2 id="liens">{t(locale, "Continuer la lecture", "Further reading")}</h2>
      <p>
        <Link to="/blog/conflit-associes-startup-non-dits">{t(locale, "Article long — 65 % fractures", "Long article — 65% fractures")}</Link> ·{" "}
        <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">{t(locale, "Arbitrages du soir", "Evening arbitrations")}</Link> ·{" "}
        <Link to="/quiz">{t(locale, "Diagnostic", "Audit")}</Link>
      </p>

      <p className={blogBodyMuted}>
        {t(
          locale,
          "AEGIS n'est pas un cabinet d'avocats ni un médiateur agréé.",
          "AEGIS is not a law firm or certified mediator.",
        )}
      </p>
    </div>
  );
}

