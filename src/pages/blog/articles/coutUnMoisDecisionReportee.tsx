import { Link } from "react-router-dom";
import {
  blogBodyMuted,
  blogProse,
  blogSectionHeading,
  blogTableWrap,
} from "../blogDesign";
import { ArticleCallout } from "../components/ArticleCallout";
import type { BlogLocale } from "../types";

const faqShell =
  "not-prose mt-12 rounded-xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm";
const faqDt = "text-sm font-semibold text-white";
const faqDd = "mt-2 text-sm leading-relaxed text-[#9CA3AF]";

const tocLink =
  "block text-sm text-[#9CA3AF] transition-colors hover:text-[#BC9746]";

function PostureComparatifTable({ locale }: { locale: BlogLocale }) {
  const isFR = locale === "fr";
  return (
    <div className={blogTableWrap}>
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.06]">
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Critère opérationnel" : "Operational criterion"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Attendre « plus de clarté »" : "Wait for “more clarity”"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Date butoir manuelle" : "Manual deadline"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Suite cognitive AEGIS" : "AEGIS cognitive suite"}
            </th>
          </tr>
        </thead>
        <tbody className="text-[#9CA3AF]">
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">
              {isFR ? "Délai moyen dossier P1–P2" : "Avg. P1–P2 delay"}
            </td>
            <td className="px-3 py-3">{isFR ? "45 à 120 jours" : "45–120 days"}</td>
            <td className="px-3 py-3">{isFR ? "14 à 21 jours" : "14–21 days"}</td>
            <td className="px-3 py-3">{isFR ? "7 jours max" : "7 days max"}</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">
              {isFR ? "Visibilité 4 composantes coût" : "4 cost components visible"}
            </td>
            <td className="px-3 py-3">{isFR ? "Nulle" : "None"}</td>
            <td className="px-3 py-3">{isFR ? "Partielle" : "Partial"}</td>
            <td className="px-3 py-3">{isFR ? "Immédiate (1–3 mois)" : "Immediate (1–3 mo)"}</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">
              {isFR ? "Taux de glissement échéances" : "Slip rate"}
            </td>
            <td className="px-3 py-3">{isFR ? "> 65 %" : "> 65%"}</td>
            <td className="px-3 py-3">{isFR ? "25 à 35 %" : "25–35%"}</td>
            <td className="px-3 py-3">{isFR ? "< 10 %" : "< 10%"}</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">
              {isFR ? "Charge émotionnelle" : "Emotional load"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "Évitement déguisé en prudence" : "Avoidance as prudence"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "Dépend de la volonté" : "Depends on willpower"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "Outillée (LOGOS + biais)" : "Tooled (LOGOS + biases)"}
            </td>
          </tr>
          <tr>
            <td className="px-3 py-3">
              {isFR ? "Impact financier à 90 jours" : "90-day financial impact"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "-55 000 € à -150 000 €" : "€-55k to €-150k"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "-15 000 € à -30 000 €" : "€-15k to €-30k"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "Récupération nette dès le 1er mois" : "Net recovery from month 1"}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function TableOfContentsFr() {
  return (
    <nav
      aria-label="Table des matières"
      className="not-prose my-8 rounded-xl border border-white/10 bg-white/[0.03] p-5"
    >
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#BC9746]">Sommaire</p>
      <ol className="space-y-2">
        <li>
          <a className={tocLink} href="#introduction">
            Introduction
          </a>
        </li>
        <li>
          <a className={tocLink} href="#partie-1">
            Partie 1 — Checklist date butoir et 4 composantes
          </a>
        </li>
        <li>
          <a className={tocLink} href="#quatre-composantes">
            Les 4 composantes d&apos;un mois d&apos;inaction
          </a>
        </li>
        <li>
          <a className={tocLink} href="#comparatif">
            Comparatif clarté vs date butoir vs AEGIS
          </a>
        </li>
        <li>
          <a className={tocLink} href="#scenarios">
            Scénarios 1 à 3 mois
          </a>
        </li>
        <li>
          <a className={tocLink} href="#partie-2">
            Partie 2 — Gouvernance et déclencheurs AEGIS
          </a>
        </li>
        <li>
          <a className={tocLink} href="#faq">
            FAQ
          </a>
        </li>
        <li>
          <a className={tocLink} href="#conclusion">
            Conclusion
          </a>
        </li>
      </ol>
    </nav>
  );
}

function CoutMoisFr() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>
        Par <strong>Léo Conesa</strong> · Mise à jour décembre 2026 · Mot-clé : coût décision reportée dirigeant
      </p>

      <TableOfContentsFr />

      <ArticleCallout label="Version condensée (PDF · 8–12 pages)">
        Verdict d&apos;abord, tableaux et checklists imprimables :{" "}
        <Link to="/guides/cout-un-mois-decision-reportee-condensed?download=1">
          télécharger le lead magnet condensé
        </Link>{" "}
        ou{" "}
        <a
          href="/guides/cout-un-mois-decision-reportee-condensed.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          ouvrir la version HTML
        </a>
        .
      </ArticleCallout>

      <h2 id="introduction">Introduction</h2>
      <p>
        Lorsque vous repoussez un arbitrage difficile — remplacer un cadre C-Level sous-performant, ajuster un pricing
        obsolète, geler une ligne produit non rentable ou recadrer un associé — vous avez le sentiment prudent
        d&apos;acheter du temps pour « réunir plus d&apos;informations ». En réalité, l&apos;inaction n&apos;est jamais
        gratuite : elle prélève chaque semaine de la trésorerie, de la vélocité managériale et de la crédibilité auprès de
        vos meilleurs profils. Dans ce guide, vous allez apprendre à décomposer le coût réel d&apos;un mois de report en
        quatre postes chiffrables, à installer une checklist de date butoir en 7 jours, à comparer l&apos;escalade sur des
        scénarios de 1 à 3 mois et à verrouiller une gouvernance hebdomadaire qui empêche les dossiers critiques de
        stagner.
      </p>

      <h2 id="partie-1" className={blogSectionHeading}>
        Partie 1 — Fondations : la checklist date butoir et les 4 composantes du coût d&apos;inaction
      </h2>
      <p>
        Pour sortir de l&apos;attentisme, vous ne devez pas chercher « plus de courage », mais rendre le coût du report
        immédiatement visible dans votre système de pilotage. Appliquez ces dix points durant les sept premiers jours sur
        tout dossier bloqué depuis plus de dix jours :
      </p>
      <ol>
        <li>
          <strong>Recenser les 5 dossiers en suspens</strong> depuis plus de 14 jours (stratégie, RH, commercial,
          budget).
        </li>
        <li>
          <strong>Date butoir ferme</strong> à chaque dossier (jour et heure non négociables).
        </li>
        <li>
          <strong>Composante 1 — Coût d&apos;opportunité mensuel</strong> : CA différé, économie ou marge bloquée sur 30
          jours.
        </li>
        <li>
          <strong>Composante 2 — Friction</strong> : heures ComEx / managers consommées à contourner l&apos;absence de
          verdict.
        </li>
        <li>
          <strong>Composante 3 — Dégradation silencieuse</strong> : rétention, désengagement, dérive trésorerie.
        </li>
        <li>
          <strong>Composante 4 — Renchérissement de la correction</strong> à t0+90 vs aujourd&apos;hui.
        </li>
        <li>
          <strong>Seuil 70 % d&apos;information</strong> : 3 données manquantes max ; sinon vous tranchez sur les faits
          présents.
        </li>
        <li>
          <strong>Propriétaire unique</strong> : mémo 4 lignes + décideur qui signe via registre de délégation.
        </li>
        <li>
          <strong>Plan de sortie pré-écrit</strong> : Option A (agir) ou B (renoncer) — « semaine prochaine » interdit.
        </li>
        <li>
          <strong>Matrice P1–P5</strong> : verdict à la date butoir + revue factuelle à 30 jours.
        </li>
      </ol>

      <ArticleCallout label="Calculateur AEGIS">
        Chiffrez la facture de vos dossiers en attente avant le prochain comité :{" "}
        <Link to="/tools/cost-of-delayed-decision-calculator/run">
          Cost of Delayed Decision Calculator
        </Link>
        .
      </ArticleCallout>

      <p>
        <strong>Chiffre clé :</strong> un mois de report sur une décision critique de 100 000 € d&apos;enjeu détruit ou
        diffère en moyenne <strong>18 000 € à 34 000 €</strong> de valeur nette dès les 30 premiers jours — et cette
        facture double entre le 2<sup>e</sup> et le 3<sup>e</sup> mois par effet composé.
      </p>

      <h2 id="quatre-composantes">Les 4 composantes exactes d&apos;un mois d&apos;inaction</h2>
      <p>
        La plupart des dirigeants sous-estiment le prix du retard parce qu&apos;ils ne regardent que la ligne budgétaire
        directe. Chaque décision reportée doit être évaluée selon quatre composantes distinctes :
      </p>
      <h3>1. Coût d&apos;opportunité (valeur non captée)</h3>
      <p>
        Gain net renoncé pendant 30 jours de dossier ouvert : hausse tarifaire non appliquée, canal à ROI négatif non
        coupé, poste commercial vacant. Ce manque à gagner n&apos;apparaît pas en rouge sur le relevé bancaire mais ampute
        la trésorerie à 90 jours.
      </p>
      <h3>2. Friction organisationnelle</h3>
      <p>
        Réunions de contournement, clarifications, arbitrages précaires : 3 à 8 h/semaine sur votre agenda et celui des
        N-1. Si cela s&apos;ajoute à la saturation du soir, voir{" "}
        <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">
          7 jours pour reprendre vos arbitrages du soir
        </Link>
        .
      </p>
      <h3>3. Coût de dégradation</h3>
      <p>
        Manager défaillant maintenu, zones grises entre directions : démobilisation des meilleurs profils et érosion
        client si livraison ou support trainent.
      </p>
      <h3>4. Réversibilité et renchérissement</h3>
      <p>
        Plus l&apos;attente dure, plus le ticket de sortie augmente (RH, dette technique, rachat). Croisez avec le{" "}
        <Link to="/tools/ceo-decision-fatigue-index/run">calculateur de charge décisionnelle</Link> pour la charge globale.
      </p>

      <h2 id="comparatif">Comparatif : attendre « plus de clarté » vs date butoir P1–P5 vs suite cognitive AEGIS</h2>
      <PostureComparatifTable locale="fr" />

      <h2 id="scenarios">Scénarios 1 à 3 mois : effet composé en euros et en heures</h2>

      <h3>Scénario A — Remplacement d&apos;un cadre commercial (30 salariés, 3,2 M€ CA)</h3>
      <ul>
        <li>
          <strong>Mois 1 :</strong> 14 000 €–19 000 €, 24 h dirigeant.
        </li>
        <li>
          <strong>Mois 2 :</strong> cumul 34 000 €–48 000 €, 55 h immobilisées.
        </li>
        <li>
          <strong>Mois 3 :</strong> cumul 72 000 €–105 000 € + vacance successeur.
        </li>
      </ul>

      <h3>Scénario B — Repositionnement tarifaire (+18 %, 80 clients B2B)</h3>
      <ul>
        <li>
          <strong>Mois 1 :</strong> 21 000 €–28 000 € de marge verrouillée + 10 h ComEx.
        </li>
        <li>
          <strong>Mois 2 :</strong> cumul 45 000 €–60 000 € de marge brute perdue.
        </li>
        <li>
          <strong>Mois 3 :</strong> cumul 75 000 €–98 000 € d&apos;impact annuel (gel budgétaire clients).
        </li>
      </ul>

      <h3>Scénario C — Abandon ligne produit déficitaire (50 salariés)</h3>
      <ul>
        <li>
          <strong>Mois 1 :</strong> 18 000 €–24 000 € (160 h ingénierie détournées).
        </li>
        <li>
          <strong>Mois 2 :</strong> cumul 40 000 €–52 000 €, retard V2.
        </li>
        <li>
          <strong>Mois 3 :</strong> cumul 85 000 €–130 000 €, perte deal stratégique.
        </li>
      </ul>

      <h3>Summary Partie 1 — 5 vérifications avant de verrouiller vos dates butoirs</h3>
      <ol>
        <li>Inventaire &gt; 14 jours bouclé (top 5 dossiers).</li>
        <li>Coût mensuel affiché (4 composantes) via calculateur.</li>
        <li>Date butoir calendaire sur chaque critique.</li>
        <li>Seuil 70 % acté par écrit.</li>
        <li>Option « statu quo mou » supprimée.</li>
      </ol>

      <h2 id="partie-2" className={blogSectionHeading}>
        Partie 2 — Mise à l&apos;échelle : gouvernance des dates butoirs, semaine type et déclencheurs AEGIS
      </h2>
      <p>
        Éliminer vos dossiers en retard cette semaine ne suffit pas si de nouveaux arbitrages s&apos;accumulent le mois
        suivant. Intégrez les dates butoirs dans votre rythme hebdomadaire.
      </p>
      <h3>Semaine type anti-inaction</h3>
      <ul>
        <li>
          <strong>Lundi 9 h–9 h 30 :</strong> âge des dossiers ; &gt; 10 j = orange, &gt; 14 j = date butoir mardi suivant.
        </li>
        <li>
          <strong>Mardi 9 h–11 h :</strong> comité verdict P1–P2 (mémo 4 lignes, 10 min/dossier).
        </li>
        <li>
          <strong>Jeudi 16 h 30–17 h :</strong> chiffrage 4 composantes sur nouveaux blocages.
        </li>
        <li>
          <strong>Vendredi 10 h–11 h :</strong> revue longitudinale t0t1 (décisions d&apos;il y a 30 jours).
        </li>
      </ul>
      <p>
        Désaccord entre associés :{" "}
        <Link to="/blog/conflit-associes-startup-non-dits">
          conflit entre cofondateurs — désamorcer avant la rupture
        </Link>
        .
      </p>
      <h3>LOGOS et diagnostic 30 questions</h3>
      <p>
        <strong>LOGOS</strong> dès qu&apos;un dossier P1 dépasse sa première date butoir malgré un mémo complet — débrief
        vocal 10 min pour séparer faits et crainte politique.
      </p>
      <p>
        <strong>Diagnostic</strong> (<Link to="/quiz">/quiz</Link>) si vous reportez systématiquement la même catégorie de
        décisions sur deux mois (RH, prix, etc.).
      </p>

      <h3>Summary Partie 2 — 7 règles d&apos;or contre l&apos;inaction chronique</h3>
      <ol>
        <li>Plafond d&apos;âge 14 j sur P1–P2.</li>
        <li>Facture mensuelle affichée pour tout report en ComEx.</li>
        <li>Seuil d&apos;information 70 %.</li>
        <li>Comité de verdict le mardi matin.</li>
        <li>Propriétaire unique nommé.</li>
        <li>Débriefing LOGOS sur dépassement de date butoir.</li>
        <li>Revue t0t1 à 30 et 90 jours.</li>
      </ol>

      <h2 id="conclusion">Conclusion et prochaines étapes</h2>
      <p>
        Un mois d&apos;inaction sur une décision critique n&apos;est jamais une pause neutre : facture composée de{" "}
        <strong>18 000 €–34 000 €</strong> le premier mois à <strong>70 000 €–100 000 €+</strong> au troisième. Date
        butoir, 4 composantes chiffrées, verdict à 70 % le mardi matin : reprise de contrôle en 7 jours sans heures
        supplémentaires.
      </p>
      <ol>
        <li>
          <Link to="/tools/cost-of-delayed-decision-calculator/run">
            Cost of Delayed Decision Calculator
          </Link>{" "}
          — facture à 1, 2 et 3 mois.
        </li>
        <li>
          <Link to="/quiz">Diagnostic gratuit en 30 questions</Link>.
        </li>
        <li>
          <Link to="/pricing">Offres Matrice, Ultra, Business et démo LOGOS</Link>.
        </li>
      </ol>

      <section id="faq" className={faqShell} aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-lg font-semibold text-white">
          Foire aux questions
        </h2>
        <dl className="mt-6 space-y-6">
          <div>
            <dt className={faqDt}>
              Comment chiffrer les 4 composantes sans comptabilité analytique fine ?
            </dt>
            <dd className={faqDd}>
              Fourchettes conservatrices : salaire chargé × heures perdues (friction), marge non captée (opportunité),
              coût remplacement ou remise (dégradation et réversibilité). L&apos;ordre de grandeur suffit pour déclencher
              la décision.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Risque de trancher à 70 % d&apos;information ?</dt>
            <dd className={faqDd}>
              Le vrai risque est souvent de payer 100 % du coût d&apos;inaction pendant 60–90 jours pour 10 % de certitude
              supplémentaire qui peut ne jamais arriver.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Donnée critique manquante à la date butoir ?</dt>
            <dd className={faqDd}>
              Nommez la donnée, fixez 48–72 h, pré-validez la décision automatique si elle n&apos;arrive pas.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Associé qui bloque ?</dt>
            <dd className={faqDd}>
              Chiffrez ensemble les 4 composantes sur le calculateur — arbitrer face à 25 000 €/mois chiffrés plutôt
              qu&apos;à des opinions.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Tableau KPI vs registre AEGIS ?</dt>
            <dd className={faqDd}>
              Les KPI mesurent le passé. AEGIS suit décisions en attente, âge, coût projeté 1–3 mois et biais sous pression.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>AEGIS remplace-t-il conseil juridique, fiscal ou médical ?</dt>
            <dd className={faqDd}>
              Non. Aide à la décision et gouvernance cognitive pour dirigeants uniquement.
            </dd>
          </div>
        </dl>
      </section>

      <p className={blogBodyMuted}>
        <strong>Avertissement.</strong> Les calculateurs, matrices P1–P5, diagnostics et contenus AEGIS constituent
        exclusivement des outils d&apos;aide à la décision et d&apos;organisation cognitive pour CEO et fondateurs. Ils
        ne constituent aucun conseil juridique, fiscal, financier réglementé, ni avis médical ou psychologique. Pour toute
        décision engageant la responsabilité légale de votre entreprise ou votre santé, consultez un professionnel
        qualifié.
      </p>
    </div>
  );
}

function CoutMoisEn() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>
        By <strong>Léo Conesa</strong> · Updated December 2026 · Keyword: cost of delayed executive decisions
      </p>

      <h2 id="introduction">Introduction</h2>
      <p>
        Deferring a hard call — underperforming leader, stale pricing, unprofitable product line, co-founder reset — feels
        like buying time for “more information.” Inaction is never free: it taxes cash, management velocity, and credibility
        every week. This guide breaks a month of delay into four quantifiable cost lines, a seven-day deadline checklist,
        1–3 month scenarios, and weekly governance so critical files cannot stagnate.
      </p>

      <h2 id="partie-1">Part 1 — Deadline checklist and four cost components</h2>
      <p>Ten actions in seven days on any file stuck more than ten days:</p>
      <ol>
        <li>List top five files open &gt; 14 days.</li>
        <li>Hard calendar deadline per file.</li>
        <li>Opportunity cost (30 days).</li>
        <li>Friction cost (ComEx / manager hours).</li>
        <li>Silent degradation (retention, talent, cash).</li>
        <li>Correction inflation at t0+90.</li>
        <li>70% information rule (max 3 missing data points).</li>
        <li>Single owner + four-line memo.</li>
        <li>Pre-written exit: act now or explicitly abandon.</li>
        <li>
          Log in{" "}
          <Link to="/tools/founder-prioritization-matrix">P1–P5 matrix</Link> with 30-day review.
        </li>
      </ol>

      <ArticleCallout label="AEGIS calculator">
        <Link to="/tools/cost-of-delayed-decision-calculator/run">Cost of Delayed Decision Calculator</Link> before your
        next committee.
      </ArticleCallout>

      <p>
        <strong>Key number:</strong> one month on a €100k-critical call often destroys or defers €18k–34k net in 30 days;
        the bill roughly doubles between month 2 and 3.
      </p>

      <h2 id="quatre-composantes">Four components of one month of inaction</h2>
      <p>Opportunity, organizational friction, degradation, and reversal inflation. Pair with the{" "}
        <Link to="/tools/ceo-decision-fatigue-index/run">CEO decision load calculator</Link> and{" "}
        <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">evening arbitration protocol</Link> when friction stacks
        after 5 p.m.</p>

      <h2 id="comparatif">Comparison: wait for clarity vs deadline vs AEGIS</h2>
      <PostureComparatifTable locale="en" />

      <h2 id="scenarios">Scenarios at 1–3 months</h2>
      <p>
        Typical compounded bills: sales leader replacement (€14k–19k month 1 → €72k–105k by month 3), B2B repricing
        (€21k–28k → €75k–98k), and sunsetting a loss-making product line (€18k–24k → €85k–130k).
      </p>

      <h2 id="partie-2">Part 2 — Weekly governance and triggers</h2>
      <p>Monday age review, Tuesday P1–P2 verdict block, Thursday cost audit, Friday t0t1 review. Co-founder impasse:{" "}
        <Link to="/blog/conflit-associes-startup-non-dits">co-founder conflict guide</Link>. LOGOS after first missed
        deadline; <Link to="/quiz">30-question diagnostic</Link> on repeated deferral patterns.</p>

      <h2 id="conclusion">Next steps</h2>
      <ol>
        <li>
          <Link to="/tools/cost-of-delayed-decision-calculator/run">Run the delay calculator</Link>.
        </li>
        <li>
          <Link to="/quiz">Take the diagnostic</Link>.
        </li>
        <li>
          <Link to="/pricing">Pricing and LOGOS demo</Link>.
        </li>
      </ol>

      <p className={blogBodyMuted}>
        Educational decision support only — not legal, tax, regulated financial, or medical advice.
      </p>
    </div>
  );
}

export function renderCoutUnMoisDecisionReporteeBody(locale: BlogLocale) {
  return locale === "en" ? <CoutMoisEn /> : <CoutMoisFr />;
}