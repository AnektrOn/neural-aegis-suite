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
const caseShell =
  "not-prose my-8 rounded-xl border border-white/10 bg-white/[0.03] p-5 md:p-6";

function CoachingComparatifTable({ locale }: { locale: BlogLocale }) {
  const isFR = locale === "fr";
  return (
    <div className={blogTableWrap}>
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.06]">
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Critère opérationnel" : "Operational criterion"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Coaching individuel mensuel" : "Monthly 1:1 coaching"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Coaching intensif / ComEx" : "Intensive / exec seminar"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Trace décisionnelle AEGIS" : "AEGIS decision trace"}
            </th>
          </tr>
        </thead>
        <tbody className="text-[#9CA3AF]">
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 font-medium text-[#D1D5DB]">
              {isFR ? "Run-rate annuel complet" : "Full annual run-rate"}
            </td>
            <td className="px-3 py-3">24–42 k€/an</td>
            <td className="px-3 py-3">45–72 k€/an</td>
            <td className="px-3 py-3 text-[#E8D5A8]">4,2–14,4 k€/an (Matrice / Ultra + LOGOS)</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 font-medium text-[#D1D5DB]">
              {isFR ? "Sessions / points de contact" : "Sessions / touchpoints"}
            </td>
            <td className="px-3 py-3">10–12 séances/an (15–18 h)</td>
            <td className="px-3 py-3">20–24 séances + séminaires</td>
            <td className="px-3 py-3 text-[#E8D5A8]">
              {isFR ? "Continu (registre + LOGOS)" : "Continuous (registry + LOGOS)"}
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 font-medium text-[#D1D5DB]">
              {isFR ? "Heures d'arbitrage P1–P2 / an" : "P1–P2 arbitration hours / yr"}
            </td>
            <td className="px-3 py-3">8–14 h effectives</td>
            <td className="px-3 py-3">16–24 h effectives</td>
            <td className="px-3 py-3 text-[#E8D5A8]">
              {isFR ? "Tous arbitrages P1–P5 tracés" : "All P1–P5 arbitrations logged"}
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 font-medium text-[#D1D5DB]">
              {isFR ? "Coût / h d'arbitrage effectif" : "Cost per real arbitration hour"}
            </td>
            <td className="px-3 py-3">1 800–3 200 €/h</td>
            <td className="px-3 py-3">2 000–3 800 €/h</td>
            <td className="px-3 py-3 text-[#E8D5A8]">&lt; 120 €/h structuré</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 font-medium text-[#D1D5DB]">
              {isFR ? "Déplacements & logistique" : "Travel & logistics"}
            </td>
            <td className="px-3 py-3">15–30 h/an</td>
            <td className="px-3 py-3">30–50 h/an</td>
            <td className="px-3 py-3 text-[#E8D5A8]">0 h (async + vocal)</td>
          </tr>
          <tr>
            <td className="px-3 py-3 font-medium text-[#D1D5DB]">
              {isFR ? "Continuité de contexte (t0t1)" : "Context continuity (t0→t1)"}
            </td>
            <td className="px-3 py-3">{isFR ? "Faible" : "Low"}</td>
            <td className="px-3 py-3">{isFR ? "Moyenne" : "Medium"}</td>
            <td className="px-3 py-3 text-[#E8D5A8]">
              {isFR ? "Totale (historique daté)" : "Full (dated history)"}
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
            Partie 1 — Audit en 10 points
          </a>
        </li>
        <li>
          <a className={tocLink} href="#masque-facture">
            Pourquoi la facture masque le taux horaire
          </a>
        </li>
        <li>
          <a className={tocLink} href="#comparatif">
            Comparatif coaching vs trace AEGIS
          </a>
        </li>
        <li>
          <a className={tocLink} href="#cas-chiffres">
            Trois cas chiffrés
          </a>
        </li>
        <li>
          <a className={tocLink} href="#partie-2">
            Partie 2 — Renouvellement &amp; complément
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

function CoutReelCoachingFr() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>
        Par <strong>Léo Conesa</strong> · Mise à jour décembre 2026 · Mot-clé : coût réel coaching dirigeant · 14 min
        read
      </p>

      <TableOfContentsFr />

      <ArticleCallout label="Version condensée (PDF · 8–12 pages)">
        Verdict d&apos;abord, checklist 10 points et comparatif imprimables :{" "}
        <Link to="/guides/cout-reel-coaching-dirigeant-annuel-condensed?download=1">
          télécharger le lead magnet condensé
        </Link>{" "}
        ·{" "}
        <a
          href="/guides/cout-reel-coaching-dirigeant-annuel-condensed.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          version HTML
        </a>
      </ArticleCallout>

      <h2 id="introduction">
        Auditez votre coaching dirigeant en 7 jours : calculez son coût réel (et les heures d&apos;arbitrage couvertes)
      </h2>
      <p>
        Lorsque vous signez un forfait annuel de coaching exécutif à 20&nbsp;000&nbsp;€ ou 35&nbsp;000&nbsp;€, vous ne
        regardez généralement que le montant de la facture prestataire. Six mois plus tard, le décalage arrive : séances
        agréables, mais crises urgentes entre deux rendez-vous, temps de déplacement qui s&apos;accumule, aucune trace
        écrite reliant vos engagements en séance à vos résultats à 90 jours. Ce guide vous fait auditer en 7 jours le{" "}
        <strong>coût réel</strong> — honoraires, taux horaire effectif, déplacements et heures d&apos;arbitrage
        réellement couvertes — et trancher renouveler, couper ou compléter par une trace décisionnelle continue.
      </p>

      <h2 id="partie-1" className={blogSectionHeading}>
        Partie 1 — Fondations : l&apos;audit en 10 points du coût réel d&apos;un coaching annuel
      </h2>
      <p>
        Avant de reconduire un contrat, sortez les chiffres bruts des douze derniers mois et appliquez ces dix points dans
        l&apos;ordre :
      </p>
      <ol>
        <li>
          <strong>Sessions tenues sur 12 mois</strong> — comptez les rendez-vous réalisés, pas le contrat théorique.
        </li>
        <li>
          <strong>Coût facial €/h</strong> — honoraires HT ÷ heures de face-à-face effectif.
        </li>
        <li>
          <strong>Déplacements &amp; sas logistique</strong> — trajets, attente, rupture d&apos;agenda (1 h 30–2 h 30 /
          séance présentiel).
        </li>
        <li>
          <strong>Préparation &amp; mise à niveau</strong> — minutes consacrées à « réexpliquer le contexte ».
        </li>
        <li>
          <strong>Heures d&apos;arbitrage couvertes</strong> — sur 90 min, séparez récit / ventilation du temps qui
          tranche un P1–P2.
        </li>
        <li>
          <strong>Taux horaire effectif d&apos;arbitrage</strong> — coût total annuel ÷ heures d&apos;arbitrage réel.
        </li>
        <li>
          <strong>Couverture intersession</strong> — crises entre deux séances sans filet disponible.
        </li>
        <li>
          <strong>Trace écrite</strong> — registre daté (hypothèse, seuil d&apos;échec, revue) ou mémoire orale seule.
        </li>
        <li>
          <strong>Répétition des sujets</strong> — même blocage 2 trimestres de suite sans verdict exécutoire.
        </li>
        <li>
          <strong>Coût d&apos;inaction entre séances</strong> — dossiers en attente « jusqu&apos;au mois prochain » :{" "}
          <Link to="/tools/cost-of-delayed-decision-calculator/run">Cost of Delayed Decision Calculator</Link>.
        </li>
      </ol>

      <ArticleCallout label="Calculateur AEGIS">
        Coût complet en moins de 3 minutes :{" "}
        <Link to="/tools/executive-coaching-cost-calculator/run">Executive Coaching Cost Calculator</Link>.
      </ArticleCallout>

      <p>
        <strong>Chiffre clé :</strong> run-rate réel souvent <strong>24&nbsp;000&nbsp;€ à 72&nbsp;000&nbsp;€/an</strong>{" "}
        (honoraires + temps dirigeant + déplacements) pour seulement <strong>12 à 24 heures</strong> d&apos;arbitrage
        effectif — soit <strong>1&nbsp;500&nbsp;€ à 3&nbsp;800&nbsp;€</strong> par heure d&apos;arbitrage réel, et plus
        de 98&nbsp;% de la semaine sans continuité de contexte.
      </p>

      <h2 id="masque-facture">Pourquoi la facture affichée masque le véritable taux horaire d&apos;arbitrage</h2>
      <p>
        Un forfait à 2&nbsp;000&nbsp;€/mois pour 90 minutes bimensuel semble clair. Trois coûts invisibles écrasent le
        rendement :
      </p>
      <ul>
        <li>
          <strong>Taxe de récontextualisation</strong> — 20 premières minutes de mise à jour ; sur 18 séances/an ≈ 6 h
          payées pour synchroniser le contexte.
        </li>
        <li>
          <strong>Asymétrie temporelle des crises</strong> — les arbitrages critiques n&apos;attendent pas le créneau
          mensuel. Mesurez vos soirs :{" "}
          <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">7 jours pour reprendre vos arbitrages du soir</Link>
          .
        </li>
        <li>
          <strong>Absence de mémoire t0→t1</strong> — sans registre, impossible de voir si la qualité d&apos;arbitrage
          s&apos;améliore. Benchmark tarifs :{" "}
          <Link to="/blog/cout-coaching-dirigeant-2026-roi">coaching dirigeant 2026 — tarifs &amp; ROI</Link> · comparatif
          LOGOS : <Link to="/vs/executive-coaching">coaching vs LOGOS</Link>.
        </li>
      </ul>

      <h2 id="comparatif">Comparatif : coaching mensuel vs intensif ComEx vs trace décisionnelle AEGIS</h2>
      <CoachingComparatifTable locale="fr" />

      <h2 id="cas-chiffres">Trois cas chiffrés : ce que révèle l&apos;audit annuel</h2>

      <div className={caseShell}>
        <h3 className="mb-3 text-lg font-semibold text-white">Cas 1 — CEO SaaS B2B (28 sal., 3 M€ ARR)</h3>
        <p className="text-sm text-[#9CA3AF]">
          Facture : 26&nbsp;400&nbsp;€ HT/an (12× 90 min). Audit : 10 séances = 15 h ; trajets + prep 22 h (5&nbsp;500&nbsp;€) ;
          50&nbsp;% récap / small talk → <strong>7,5 h</strong> d&apos;arbitrage/an.
        </p>
        <p className="mt-2 text-sm text-[#E8D5A8]">
          Run-rate réel 31&nbsp;900&nbsp;€ → <strong>4&nbsp;253&nbsp;€/h</strong> d&apos;arbitrage. Décision : arrêt du
          mensuel, registre continu — économie ~17&nbsp;500&nbsp;€/an.
        </p>
      </div>

      <div className={caseShell}>
        <h3 className="mb-3 text-lg font-semibold text-white">Cas 2 — Fondatrice services (55 sal., 6 M€ CA)</h3>
        <p className="text-sm text-[#9CA3AF]">
          42&nbsp;000&nbsp;€ HT (24 séances + 2j ComEx). Déplacements 38 h (11&nbsp;400&nbsp;€) ; 3 décisions RH différées
          « pour la séance » = 16&nbsp;000&nbsp;€ de friction.
        </p>
        <p className="mt-2 text-sm text-[#E8D5A8]">
          Run-rate <strong>69&nbsp;400&nbsp;€</strong> pour 21 h d&apos;arbitrage. Garde 4 sessions stratégiques/an (8&nbsp;000&nbsp;€),
          suivi hebdo sur matrice P1–P5.
        </p>
      </div>

      <div className={caseShell}>
        <h3 className="mb-3 text-lg font-semibold text-white">Cas 3 — Cofondateur Série A (40 sal.)</h3>
        <p className="text-sm text-[#9CA3AF]">
          21&nbsp;000&nbsp;€ HT, 14 visios. Peu de déplacements, <strong>0 trace écrite</strong> — 4 sujets (délégation
          produit, CTO) rediscutés 5 fois en 9 mois sans résolution.
        </p>
        <p className="mt-2 text-sm text-[#E8D5A8]">
          Run-rate 24&nbsp;200&nbsp;€ sans amélioration mesurable t1. Complément registre de délégation + LOGOS pour fermer
          les boucles.
        </p>
      </div>

      <h3>Summary Partie 1 — 5 vérifications avant renouvellement</h3>
      <ol>
        <li>Sessions réellement tenues comptées.</li>
        <li>Temps caché (déplacements, récontextualisation) intégré.</li>
        <li>Heures d&apos;arbitrage isolées.</li>
        <li>
          Run-rate annuel sur le{" "}
          <Link to="/tools/executive-coaching-cost-calculator/run">calculateur</Link>.
        </li>
        <li>Aucun sujet majeur en boucle depuis plus d&apos;un trimestre.</li>
      </ol>

      <h2 id="partie-2" className={blogSectionHeading}>
        Partie 2 — Renouvellement : prolonger, arrêter, compléter par une trace décisionnelle
      </h2>
      <p>
        Un coach reste pertinent sur des transitions identitaires ou politiques. Payer 2&nbsp;500&nbsp;€/mois pour
        compenser l&apos;absence d&apos;arbitrage quotidien est une allocation inefficiente.
      </p>
      <h3>Quand renouveler</h3>
      <ul>
        <li>Coût &lt; 1&nbsp;800&nbsp;€/h d&apos;arbitrage réel ;</li>
        <li>Moins de 20&nbsp;% de sujets en boucle sur 2 trimestres ;</li>
        <li>Le praticien travaille à partir de votre trace écrite (pas de « raconte ton mois »).</li>
      </ul>
      <h3>Quand arrêter ou réduire</h3>
      <ul>
        <li>&gt; 30&nbsp;% de chaque séance en récapitulatif ;</li>
        <li>Décisions prises en urgence soir/week-end sans filet ;</li>
        <li>Run-rate &gt; 35&nbsp;000&nbsp;€/an sans baisse de charge décisionnelle.</li>
      </ul>
      <h3>Compléter par une trace continue (t0→t1)</h3>
      <ul>
        <li>Registre P1–P5 (hypothèse, risque, seuil, revue +30/+90 j) ;</li>
        <li>People Board 3D pour tensions politiques ;</li>
        <li>
          LOGOS + <Link to="/quiz">diagnostic 30 questions</Link> avant tout renouvellement 24–72 k€.
        </li>
      </ul>

      <h3>Summary Partie 2 — 7 règles d&apos;or</h3>
      <ol>
        <li>Audit annuel systématique via calculateur.</li>
        <li>Ordre du jour écrit 24 h avant chaque séance.</li>
        <li>Trace dans l&apos;exocortex, pas les seules notes du coach.</li>
        <li>Plafond 10 min de récontextualisation en ouverture.</li>
        <li>LOGOS en relais intersession.</li>
        <li>
          <Link to="/quiz">/quiz</Link> avant reconduction.
        </li>
        <li>Revue t0→t1 à 90 jours chaque trimestre.</li>
      </ol>

      <h2 id="conclusion">Conclusion et prochaines étapes</h2>
      <p>
        Un coaching n&apos;est ni bon ni mauvais : c&apos;est un poste de 24–72 k€ dont le ROI dépend du nombre
        d&apos;heures d&apos;arbitrage réel couvertes et de la continuité entre séances.
      </p>
      <ul>
        <li>
          <Link to="/tools/executive-coaching-cost-calculator/run">Executive Coaching Cost Calculator</Link> — run-rate et
          €/h effectif ;
        </li>
        <li>
          <Link to="/quiz">Diagnostic 30 questions</Link> avant renouvellement ;
        </li>
        <li>
          <Link to="/pricing">Tarifs Matrice, Ultra, Business + LOGOS</Link>.
        </li>
      </ul>

      <section id="faq" className={faqShell} aria-labelledby="faq-heading-coaching-reel">
        <h2 id="faq-heading-coaching-reel">Foire aux questions</h2>
        <dl className="mt-6 space-y-6">
          <div>
            <dt className={faqDt}>Pourquoi inclure déplacements et mon temps dans le coût ?</dt>
            <dd className={faqDd}>
              Votre temps dirigeant est la ressource la plus rare : une séance présentielle mobilise souvent 4 h
              d&apos;agenda (coût d&apos;opportunité comparable aux honoraires).
            </dd>
          </div>
          <div>
            <dt className={faqDt}>24–72 k€/an est-il toujours trop cher ?</dt>
            <dd className={faqDd}>
              Non s&apos;il débloque des décisions à fort enjeu à temps. Trop cher si le temps part en récapitulatif et
              que les urgences surviennent entre les séances.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Garder son coach tout en utilisant AEGIS ?</dt>
            <dd className={faqDd}>
              Oui : registre + LOGOS au quotidien, 4–6 séances humaines/an sur les transitions majeures avec dossier déjà
              structuré.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Comment mesurer les « heures d&apos;arbitrage couvertes » ?</dt>
            <dd className={faqDd}>
              Sur 5 séances : comptez les décisions précises (recrutement, pricing, gouvernance) avec verdict daté sous 48
              h.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Différence coach humain vs LOGOS ?</dt>
            <dd className={faqDd}>
              Coach = présence relationnelle ponctuelle. LOGOS = débrief vocal ~10 min, historique Vault chargé, sans taxe
              de récontextualisation.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>AEGIS remplace-t-il un suivi médical ou juridique ?</dt>
            <dd className={faqDd}>
              Non — suite cognitive d&apos;aide à la décision pour dirigeants, sans conseil réglementé ni soin.
            </dd>
          </div>
        </dl>
      </section>

      <p className={blogBodyMuted}>
        <strong>Avertissement :</strong> calculateurs, grilles et contenus AEGIS sont des outils d&apos;aide à la
        décision et de gouvernance pour CEO et fondateurs — pas un conseil juridique, fiscal, financier réglementé, ni
        un avis médical ou thérapeutique. Consultez un professionnel habilité pour tout engagement engageant votre
        responsabilité légale ou votre santé.
      </p>
    </div>
  );
}

function CoutReelCoachingEn() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>By Léo Conesa · Updated December 2026 · Real executive coaching cost audit</p>
      <h2 id="introduction">Audit your coaching in 7 days</h2>
      <p>
        Annual retainers hide travel, re-contextualization, and gaps between sessions. This guide walks through a
        10-point audit and the run-rate math (often €24k–€72k for only 12–24 real arbitration hours).
      </p>
      <ArticleCallout label="AEGIS calculator">
        <Link to="/tools/executive-coaching-cost-calculator/run">Executive Coaching Cost Calculator</Link>
      </ArticleCallout>
      <CoachingComparatifTable locale="en" />
      <p>
        <Link to="/blog/cout-coaching-dirigeant-2026-roi">2026 coaching rates</Link> ·{" "}
        <Link to="/vs/executive-coaching">Coaching vs LOGOS</Link> ·{" "}
        <Link to="/guides/cout-reel-coaching-dirigeant-annuel-condensed?download=1">Condensed PDF</Link>
      </p>
    </div>
  );
}

export function renderCoutReelCoachingDirigeantAnnuelBody(locale: BlogLocale) {
  return locale === "en" ? <CoutReelCoachingEn /> : <CoutReelCoachingFr />;
}