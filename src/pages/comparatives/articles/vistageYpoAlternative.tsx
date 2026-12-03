import { Link } from "react-router-dom";
import { blogBodyMuted, blogProse, blogSectionHeading } from "@/pages/blog/blogDesign";
import { ArticleCallout } from "@/pages/blog/components/ArticleCallout";
import { VISTAGE_YPO_ROWS } from "../comparativeArticleRows";
import { CompareOutcomeTable } from "../components/CompareOutcomeTable";
import { t } from "../comparativeLocaleCopy";
import type { ComparativeLocale } from "../types";

const ROWS = VISTAGE_YPO_ROWS;

export default function Body({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>{t(locale, "En bref :", "TL;DR:")}</strong>{" "}
          {t(
            locale,
            "Vistage et YPO excellent pour la confrontation entre pairs et le réseau — mais le coût complet dépasse souvent 55–120 k€/an et le secret stratégique ne peut pas transiter par 15 associés en salle. AEGIS couvre l'arbitrage confidentiel et continu entre deux réunions de pairs.",
            "Vistage and YPO excel at peer confrontation and network — but all-in cost often hits €55–120k/yr and strategic secrets cannot cross a room of 15 CEOs. AEGIS covers confidential, continuous arbitration between peer days.",
          )}
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        {t(locale, "Vérification : décembre 2026", "Last verified: December 2026")} ·{" "}
        <Link to="/blog/cout-coaching-dirigeant-2026-roi">
          {t(locale, "benchmark coaching & pairs 2026", "2026 coaching & peers benchmark")}
        </Link>
      </p>

      <h2 id="accroche">
        {t(
          locale,
          "Alternative à Vistage & YPO : au-delà du cercle de pairs",
          "Vistage & YPO alternative: beyond the peer circle",
        )}
      </h2>
      <p>
        {t(
          locale,
          "Vous cherchez une alternative Vistage ou un équivalent YPO en Europe — mais le calendrier (une journée / mois), le coût global et la confidentialité limitent votre usage sur les dossiers sensibles (litige d'associés, levée, recadrage C-Level).",
          "You are looking for a Vistage or YPO alternative — but monthly full-day cadence, all-in cost, and confidentiality limit use on sensitive files (co-founder dispute, fundraise, C-level reshuffle).",
        )}
      </p>
      <p>
        {t(
          locale,
          "Ce comparatif sépare appartenance sociale et confrontation collective vs registre d'arbitrage souverain disponible à chaud.",
          "This comparison separates social belonging and collective confrontation vs sovereign arbitration registry available hot.",
        )}
      </p>

      <h2 id="paysage" className={blogSectionHeading}>
        {t(locale, "Ce que vendent Vistage et YPO (structure 2026)", "What Vistage & YPO sell (2026 structure)")}
      </h2>
      <h3>Vistage — Chief Executive Programme</h3>
      <p>
        {t(
          locale,
          "Groupe de 12–18 dirigeants non concurrents, 12 réunions plénières / an, 12 séances 1:1 Chair, ateliers, communauté ~45k membres. Chatham House entre pairs.",
          "12–18 non-competing CEOs, 12 plenary days/year, 12 Chair 1:1s, workshops, ~45k member community. Chatham House among peers.",
        )}
      </p>
      <p>
        {t(
          locale,
          "Pays-Bas (2026, HT) : ~1 352–1 394 €/mois + 995 € inscription (~17–18 k€/an). US souvent ~16,5 k$/an (devis requis).",
          "Netherlands (2026, ex VAT): ~€1,352–1,394/mo + €995 enrollment (~€17–18k/yr). US often ~$16.5k/yr (written quote).",
        )}
      </p>
      <h3>YPO</h3>
      <p>
        {t(
          locale,
          "Cotisation annuelle (souvent 10–20 k$/an) + 8–12 jours événements CEO / voyages. Fort réseau, coût d'opportunité CEO élevé.",
          "Annual dues (often $10–20k/yr) + 8–12 CEO event days / travel. Strong network, high CEO opportunity cost.",
        )}
      </p>

      <ArticleCallout label={t(locale, "Coût réel pairs", "True peer cost")}>
        <Link to="/tools/peer-network-roi-calculator/run">
          {t(locale, "Calculateur ROI cercles de pairs", "Peer network ROI calculator")}
        </Link>{" "}
        —{" "}
        {t(locale, "cotisation, trajets, préparation, valeur horaire CEO.", "dues, travel, prep, CEO hourly value.")}
      </ArticleCallout>

      <h2 id="limites">{t(locale, "Pourquoi les pairs ne couvrent pas tous vos arbitrages", "Why peers do not cover every arbitration")}</h2>
      <ul>
        <li>
          <strong>{t(locale, "Latence mensuelle", "Monthly latency")}</strong> —{" "}
          {t(locale, "dossier critique mardi soir → réunion du mois suivant.", "Tuesday-night crisis → next month's meeting.")}
        </li>
        <li>
          <strong>{t(locale, "Audience élargie", "Wide audience")}</strong> —{" "}
          {t(locale, "même avec Chatham House, filtre devant 15 pairs.", "even with Chatham House, filter before 15 peers.")}
        </li>
        <li>
          <strong>{t(locale, "Conformité sociale", "Social conformity")}</strong> —{" "}
          {t(locale, "posture « leader aligné », pas aveu d'angle mort.", "'aligned leader' posture, not blunt blind-spot admission.")}
        </li>
        <li>
          <strong>{t(locale, "Pas de registre t0→t1", "No t0→t1 registry")}</strong> —{" "}
          {t(locale, "insights oraux ou notes Chair, pas cockpit gouvernance.", "oral insights or Chair notes, not governance cockpit.")}
        </li>
      </ul>

      <CompareOutcomeTable rows={ROWS} locale={locale} />

      <h2 id="complement">{t(locale, "Modèle recommandé : pairs + trace AEGIS", "Recommended model: peers + AEGIS trace")}</h2>
      <ol>
        <li>
          {t(
            locale,
            "Conserver Vistage/YPO si le réseau vous manque — croissance internationale ou isolement fondateur.",
            "Keep Vistage/YPO if you need the network — international growth or founder isolation.",
          )}
        </li>
        <li>
          {t(
            locale,
            "Isoler dans AEGIS tout arbitrage qui ne doit jamais quitter votre périmètre (cap table, litige, RH).",
            "Isolate in AEGIS any arbitration that must never leave your scope (cap table, dispute, HR).",
          )}
        </li>
        <li>
          {t(
            locale,
            "Arriver en pairs avec 3 lignes écrites (hypothèse, option rejetée, seuil d'échec).",
            "Arrive at peer day with three written lines (hypothesis, rejected option, failure threshold).",
          )}
        </li>
        <li>
          <Link to="/vs/executive-coaching">LOGOS</Link> —{" "}
          {t(locale, "entre deux sessions, comparer coaching vs LOGOS.", "between sessions; compare coaching vs LOGOS.")}
        </li>
      </ol>

      <h2 id="cas">{t(locale, "Trois profils de dirigeants", "Three executive profiles")}</h2>
      <p>
        <strong>{t(locale, "CEO industriel (~17 k€/an Vistage) :", "Industrial CEO (~€17k/yr Vistage):")}</strong>{" "}
        {t(
          locale,
          "garde le groupe pour benchmarking ; bascule M&A et succession dans le Vault AEGIS.",
          "keeps group for benchmarking; moves M&A and succession into AEGIS Vault.",
        )}
      </p>
      <p>
        <strong>{t(locale, "Fondatrice tech (YPO + coaching) :", "Tech founder (YPO + coaching):")}</strong>{" "}
        {t(
          locale,
          "run-rate > 90 k€/an ; réduit YPO aux événements denses, LOGOS au quotidien.",
          "run-rate > €90k/yr; trims YPO to high-density events, LOGOS daily.",
        )}
      </p>
      <p>
        <strong>{t(locale, "Président famille (CJD/APM) :", "Family president (CJD/APM):")}</strong>{" "}
        {t(locale, "même latence ; registre P1–P5 pour arbitrages familiaux.", "same latency; P1–P5 for family arbitrations.")}
      </p>

      <h2 id="migration">{t(locale, "Checklist avant de rejoindre ou renouveler", "Checklist before joining or renewing")}</h2>
      <ol>
        <li>{t(locale, "Devis écrit année 1 (inscription + cotisation + événements).", "Written year-1 quote (enrollment + dues + events).")}</li>
        <li>{t(locale, "Chiffrer heures CEO sur le calculateur pairs.", "Quantify CEO hours on peer calculator.")}</li>
        <li>
          {t(
            locale,
            "Lister 3 sujets jamais montrés au groupe — autre périmètre requis.",
            "List 3 topics never shown to the group — they need another scope.",
          )}
        </li>
        <li>
          <Link to="/quiz">{t(locale, "Diagnostic 30 questions", "30-question audit")}</Link>
        </li>
      </ol>

      <p className={blogBodyMuted}>
        {t(
          locale,
          "Quitter Vistage/YPO pour économiser sans remplacer la fonction « pairs » crée un autre vide. AEGIS cible l'arbitrage confidentiel 24/7, pas le besoin relationnel du réseau.",
          "Quitting Vistage/YPO to save money without replacing the peer function creates another gap. AEGIS targets confidential 24/7 arbitration, not the network relationship need.",
        )}
      </p>
    </div>
  );
}

