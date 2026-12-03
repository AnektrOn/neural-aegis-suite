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

function CoachingVsExocortexTable({ locale }: { locale: BlogLocale }) {
  const isFR = locale === "fr";
  return (
    <div className={blogTableWrap}>
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.06]">
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Critère comparatif" : "Comparison criterion"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Rien (statu quo intuitif)" : "Nothing (status quo)"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Coaching mensuel classique" : "Traditional monthly coaching"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Registre Exocortex AEGIS" : "AEGIS exocortex registry"}
            </th>
          </tr>
        </thead>
        <tbody className="text-[#9CA3AF]">
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Temps dirigeant requis" : "Executive time required"}</td>
            <td className="px-3 py-3">
              {isFR
                ? "0 h de setup, mais 10 à 16 h/sem. perdues en reports et micro-validations"
                : "0 h setup, but 10–16 h/wk lost to deferrals and micro-approvals"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "2 à 4 h/mois en séance + préparation orale"
                : "2–4 h/mo in sessions + oral prep"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "15 min/jour (sas de tri + débriefing asynchrone)" : "15 min/day (triage + async debrief)"}
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Coût direct (€)" : "Direct cost (€)"}</td>
            <td className="px-3 py-3">
              {isFR
                ? "0 € facturé, mais 11 000 € à 28 000 €/mois de coût caché (index 55–75)"
                : "€0 billed, but €11k–28k/mo hidden cost (index 55–75)"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "1 500 € à 3 500 €/mois (18 000 € à 45 000 €/an)"
                : "€1.5k–3.5k/mo (€18k–45k/yr)"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "350 €/mois (Matrice) à 1 200 €/mois (Ultra + LOGOS)" : "€350/mo (Matrix) to €1.2k/mo (Ultra + LOGOS)"}
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Continuité de contexte" : "Context continuity"}</td>
            <td className="px-3 py-3">
              {isFR
                ? "Nulle : chaque crise est traitée isolément dans l'urgence du soir"
                : "None: each crisis handled alone in evening urgency"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "Discontinue : 98 % du temps hors séance ; amnésie entre deux mois"
                : "Discontinuous: 98% of time outside sessions; amnesia between months"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "Continue (t0→t1) : historique des arbitrages P1–P5, seuils et biais"
                : "Continuous (t0→t1): P1–P5 history, thresholds, biases"}
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Protection après 17 h 00" : "Protection after 5 p.m."}</td>
            <td className="px-3 py-3">
              {isFR ? "Aucune : vulnérabilité aux choix par défaut" : "None: default choices under fatigue"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "Faible : l'arbitrage du mardi 18 h attend la séance du mois suivant"
                : "Weak: Tuesday 6 p.m. call waits for next month's session"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "Immédiate : règle 17 h + registre P1–P5 + débriefing LOGOS"
                : "Immediate: 5 p.m. rule + P1–P5 registry + LOGOS debrief"}
            </td>
          </tr>
          <tr>
            <td className="px-3 py-3">{isFR ? "Impact sur l'autonomie N-1" : "Impact on N-1 autonomy"}</td>
            <td className="px-3 py-3">
              {isFR ? "Nul : les équipes continuent d'escalader" : "None: teams keep escalating"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "Indirect : dépend de votre traduction de la séance en règles"
                : "Indirect: depends on translating sessions into rules"}
            </td>
            <td className="px-3 py-3">
              {isFR
                ? "Direct : seuils de délégation écrits et taux de réouverture mesuré"
                : "Direct: written delegation thresholds and measured reopen rate"}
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
            Partie 1 — Checklist des 12 leviers
          </a>
        </li>
        <li>
          <a className={tocLink} href="#mecanisme-55-75">
            Mécanisme des arbitrages du soir et index 55–75
          </a>
        </li>
        <li>
          <a className={tocLink} href="#comparatif">
            Comparatif coaching vs registre exocortex
          </a>
        </li>
        <li>
          <a className={tocLink} href="#cas-chiffres">
            Trois cas chiffrés
          </a>
        </li>
        <li>
          <a className={tocLink} href="#partie-2">
            Partie 2 — Gouvernance sur 4 semaines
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

function ReprendreArbitragesFr() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>
        Par <strong>Léo Conesa</strong> · Mise à jour décembre 2026 · Mot-clé : fatigue décisionnelle dirigeant
      </p>

      <TableOfContentsFr />

      <ArticleCallout label="Version condensée (PDF · 8–12 pages)">
        Verdict d&apos;abord, tableaux et checklists imprimables :{" "}
        <Link to="/guides/ceo-decision-fatigue-7-day-reset-condensed?download=1">
          télécharger le lead magnet condensé
        </Link>{" "}
        ou{" "}
        <a href="/guides/ceo-decision-fatigue-7-day-reset-condensed.html" target="_blank" rel="noopener noreferrer">
          ouvrir la version HTML
        </a>
        .
      </ArticleCallout>

      <h2 id="introduction">Introduction</h2>
      <p>
        À partir de 17 heures, votre agenda se vide de ses réunions mais votre boîte de réception se remplit de dossiers
        en suspens : une remise commerciale à valider, un recrutement C-Level hésitant, un arbitrage produit repoussé
        depuis mardi. Faute de bande passante cognitive en fin de journée, vous soit tranchez à la hâte, soit reportez au
        lendemain, accumulant une <strong>dette décisionnelle</strong> silencieuse.
      </p>
      <p>
        Sans travailler une heure de plus, vous allez apprendre dans ce guide à auditer vos fins de journée, à installer
        une checklist de 12 leviers en 7 jours, à interpréter votre index de fatigue décisionnelle (zone 55–75), à
        piloter votre courbe sur 4 semaines et à savoir exactement quand activer LOGOS ou le{" "}
        <Link to="/quiz">diagnostic en 30 questions</Link>.
      </p>

      <h2 id="partie-1" className={blogSectionHeading}>
        Partie 1 — Fondations : la checklist des 12 leviers pour assainir vos fins de journée
      </h2>
      <p>
        Les arbitrages du soir ne sont pas un problème d&apos;endurance personnelle, mais le résultat d&apos;un mauvais
        ordonnancement de vos décisions entre 9 heures et 17 heures. Appliquez ces douze points dans l&apos;ordre durant
        les sept premiers jours pour vider votre file d&apos;attente crépusculaire :
      </p>
      <ol>
        <li>
          <strong>Audit fin de journée (72 h).</strong> À 17 h 30 précises, listez chaque décision prise après 16 h 00
          et chaque arbitrage reporté au lendemain.
        </li>
        <li>
          <strong>Reports hebdomadaires.</strong> Comptez les dossiers « en attente de votre retour » plus de 48 heures.
        </li>
        <li>
          <strong>Choix par défaut sous fatigue.</strong> Repérez dire oui par lassitude ou non par protection sans
          analyse.
        </li>
        <li>
          <strong>Règle stricte des 17 h 00.</strong> Aucune décision irréversible (recrutement, signature &gt; 15 000 €,
          pricing, recadrage d&apos;associé) après 17 h 00.
        </li>
        <li>
          <strong>Batching à 16 h 30.</strong> Lot unique de 25 minutes pour validations réversibles.
        </li>
        <li>
          <strong>Registre P1–P5.</strong> Consignez les choix structurants via la{" "}
          <Link to="/tools/founder-prioritization-matrix">matrice d&apos;arbitrage P1–P5</Link>.
        </li>
        <li>
          <strong>Micro-décisions déléguées.</strong> Dix types de sollicitations &lt; 5 000 € ou réversibles sous 48 h
          avec seuil écrit aux N-1.
        </li>
        <li>
          <strong>Mémo décisionnel en 4 lignes.</strong> Contexte, deux options chiffrées, recommandation, échéance —
          plus de questions ouvertes en fin d&apos;après-midi.
        </li>
        <li>
          <strong>Blocs P1–P2 le matin.</strong> Arbitrages à fort enjeu entre 8 h 30 et 11 h 30.
        </li>
        <li>
          <strong>Dossiers à charge émotionnelle.</strong> Délai 24 h et filtre{" "}
          <Link to="/tools/decision-bias-reframe-tool">audit des biais ComEx</Link>.
        </li>
        <li>
          <strong>Plafonds d&apos;autonomie par pôle.</strong> Qui engage 2 000 €, 10 000 € ou 25 000 € sans votre
          signature — à formaliser dans votre registre exocortex.
        </li>
        <li>
          <strong>Sas de décharge (17 h 45, 10 min).</strong> File P1–P2 du lendemain propre, sans sujets P4–P5.
        </li>
      </ol>

      <ArticleCallout label="Calculateur AEGIS">
        Mesurez votre saturation avant de toucher à l&apos;agenda :{" "}
        <Link to="/tools/ceo-decision-fatigue-index/run">calculateur de charge décisionnelle</Link> (index CEO).
      </ArticleCallout>

      <p>
        <strong>Chiffre clé :</strong> un index de fatigue CEO entre 55 et 75 correspond en moyenne à 9 à 14 arbitrages
        critiques reportés par semaine, soit un coût caché de 11 000 € à 28 000 € par mois. À ce niveau, chaque dossier
        repoussé immobilise des équipes, allonge les cycles de vente et augmente le risque d&apos;erreur d&apos;allocation
        après 17 heures.
      </p>

      <h2 id="mecanisme-55-75">Comprendre le mécanisme des arbitrages du soir et l&apos;index 55–75</h2>
      <p>
        Vos pires décisions ou vos plus longs blocages surviennent souvent en fin d&apos;après-midi : micro-commutations
        accumulées depuis 8 h 30, chacune consommant une fraction de votre contrôle exécutif.
      </p>
      <h3>Ce qui se passe dans la zone d&apos;index 55–75</h3>
      <ul>
        <li>
          <strong>Report sélectif P1–P2 :</strong> vous répondez vite aux P4–P5, vous repoussez les 9 à 14 arbitrages
          complexes.
        </li>
        <li>
          <strong>Biais de complaisance à 18 h :</strong> exceptions tarifaires, recrutements moyens, compromis roadmap
          coûteux à corriger plus tard.
        </li>
        <li>
          <strong>Contamination du week-end :</strong> dossiers non tranchés à 17 h 30 restent en boucle mentale.
        </li>
      </ul>
      <p>
        Si ces blocages impliquent un associé, la fatigue du soir amplifie les malentendus — voir{" "}
        <Link to="/blog/conflit-associes-startup-non-dits">
          conflit entre cofondateurs : désamorcer avant la rupture
        </Link>
        .
      </p>

      <h2 id="comparatif">Comparatif : coaching mensuel vs registre exocortex vs rien</h2>
      <p>
        Trois options : statu quo, coach exécutif à la séance, ou registre exocortex continu. Comparaison sur le temps
        immobilisé, le coût et la continuité de contexte.
      </p>
      <CoachingVsExocortexTable locale="fr" />
      <p>
        Benchmark honoraires :{" "}
        <Link to="/blog/cout-coaching-dirigeant-2026-roi">
          combien coûte un coaching de dirigeant en 2026 ?
        </Link>
      </p>

      <h2 id="cas-chiffres">Trois cas chiffrés : ce que coûtent vos arbitrages reportés</h2>
      <h3>Cas 1 — CEO SaaS B2B (24 salariés, 2,6 M€ ARR), index 68</h3>
      <p>
        13 arbitrages/semaine après 17 h. Coût : 12 h/sem. en relances, 18 000–24 000 €/mois cachés. Correction : règle
        17 h, délégation remises, batching 16 h 30 → index 41 en semaine 2, 9 h/sem. libérées.
      </p>
      <h3>Cas 2 — Fondatrice agence / ESN (42 collaborateurs), index 72</h3>
      <p>
        Staffing RH reporté chaque soir. 38 h ComEx sur le trimestre, 22 000–32 000 €/mois de marge perdue. Registre
        P1–P5 + mémo 4 lignes → index &lt; 45 en 14 jours.
      </p>
      <h3>Cas 3 — Dirigeant Série A (55 salariés), index 61</h3>
      <p>
        Validations par défaut le jeudi 18 h 15. Erreur 95 000–140 000 € sur 9 mois. Moratoire P1–P2 après 17 h + revue
        engagements &gt; 15 000 € le mardi matin.
      </p>

      <ArticleCallout label="Avant de scaler sur 4 semaines — 5 vérifications">
        <ol className="mt-2 list-decimal pl-5 text-sm">
          <li>Audit 72 h bouclé (volume après 16 h).</li>
          <li>Règle 17 h active sur P1–P2.</li>
          <li>Lot unique 16 h 30.</li>
          <li>Registre P1–P5 ouvert.</li>
          <li>Micro-décisions déléguées avec seuils écrits.</li>
        </ol>
      </ArticleCallout>

      <h2 id="partie-2" className={blogSectionHeading}>
        Partie 2 — Mise à l&apos;échelle sur 4 semaines : trend d&apos;indice, LOGOS et diagnostic 30 questions
      </h2>
      <p>
        Une remise à zéro en 7 jours vide la file immédiate ; l&apos;enjeu est d&apos;empêcher la courbe de remonter aux
        pics d&apos;activité. Chaque vendredi à 17 h 00, recalculez votre score sur le{" "}
        <Link to="/tools/ceo-decision-fatigue-index">calculateur AEGIS</Link> et observez la trajectoire.
      </p>
      <ul>
        <li>
          <strong>Semaine 1 (assainissement) :</strong> stopper l&apos;hémorragie du soir (ex. 65 → 52).
        </li>
        <li>
          <strong>Semaine 2 (stabilisation P1–P5) :</strong> index &lt; 45, moins de 4 reports/semaine.
        </li>
        <li>
          <strong>Semaine 3 (stress-test) :</strong> si +8 points, relever le seuil de délégation concerné.
        </li>
        <li>
          <strong>Semaine 4 (croisière) :</strong> trend 25–38, fins de journée libres, P1–P2 le mardi matin.
        </li>
      </ul>

      <h3>Quand brancher l&apos;agent vocal LOGOS ?</h3>
      <ul>
        <li>Index &gt; 55 en semaine 2 malgré les règles d&apos;agenda.</li>
        <li>Semaines à forte densité conflictuelle (pacte, associés, licenciement C-Level).</li>
        <li>Préparation de comité d&apos;arbitrage (dictée lundi, structure mardi).</li>
      </ul>
      <p>
        LOGOS est inclus dans l&apos;offre Ultra — voir{" "}
        <Link to="/pricing">tarifs Matrice, Ultra et Business</Link>.
      </p>

      <h3>Quand passer le diagnostic en 30 questions ?</h3>
      <ul>
        <li>
          <strong>Jour 0</strong> si index &gt; 55 : cartographie des réflexes (délégation, sur-contrôle, évitement
          conflit).
        </li>
        <li>
          <strong>Récidive</strong> sur le même type d&apos;arbitrage P1–P2 en semaines 3–4 :{" "}
          <Link to="/quiz">diagnostic /quiz</Link>.
        </li>
      </ul>

      <ArticleCallout label="7 règles d'or — gouvernance 4 semaines">
        <ol className="mt-2 list-decimal pl-5 text-sm">
          <li>Mesure hebdomadaire du trend (vendredi 17 h).</li>
          <li>Seuil d&apos;alerte +8 points → audit délégations contournées.</li>
          <li>Comité P1–P2 mardi 9 h–11 h.</li>
          <li>Moratoire du soir maintenu.</li>
          <li>LOGOS si dossier humain bloque l&apos;index &gt; 55.</li>
          <li>Diagnostic /quiz sur arbitrage reporté 2 semaines de suite.</li>
          <li>Revue t0→t1 en fin de mois (résultats vs décisions passées).</li>
        </ol>
      </ArticleCallout>

      <h2 id="conclusion">Conclusion et prochaines étapes</h2>
      <p>
        Reprendre la main sur vos arbitrages du soir ne demande pas de travailler plus tard, mais de déplacer le tri
        avant 17 heures et de piloter la charge cognitive comme un actif mesurable. Sous 40 sur 4 semaines, vous réduisez
        la majorité des coûts cachés de report.
      </p>
      <ol>
        <li>
          <Link to="/tools/ceo-decision-fatigue-index/run">Calculez votre index actuel</Link> (zone critique 55–75).
        </li>
        <li>
          <Link to="/quiz">Diagnostic gratuit en 30 questions</Link>.
        </li>
        <li>
          <Link to="/pricing">Comparez Matrice, Ultra, Business</Link> ou réservez une démo LOGOS.
        </li>
      </ol>

      <h2 id="faq">Foire aux questions (FAQ)</h2>
      <dl className={faqShell}>
        <dt className={faqDt}>
          1. Index 55–75 sans erreurs graves : pourquoi agir ?
        </dt>
        <dd className={faqDd}>
          Le coût principal est l&apos;addition des reports : 9 à 14 dossiers bloqués/semaine, 11 000 € à 28 000 €/mois
          en temps et marge perdus.
        </dd>
        <dt className={`${faqDt} mt-6`}>2. La règle des 17 h avec d&apos;autres fuseaux ?</dt>
        <dd className={faqDd}>
          Distinction exécution / arbitrage : appel client à 18 h possible ; toute décision P1–P2 tranchée le lendemain
          9 h.
        </dd>
        <dt className={`${faqDt} mt-6`}>3. Délai pour voir le trend baisser ?</dt>
        <dd className={faqDd}>
          Première baisse (10–15 points) souvent fin semaine 1 ; stabilisation &lt; 40 entre semaines 3 et 4.
        </dd>
        <dt className={`${faqDt} mt-6`}>4. Diagnostic avant ou après l&apos;audit 72 h ?</dt>
        <dd className={faqDd}>
          Idéalement jour 0 après le calculateur : volume chiffré + leviers de rétention via /quiz.
        </dd>
        <dt className={`${faqDt} mt-6`}>5. LOGOS remplace-t-il coach ou comité ?</dt>
        <dd className={faqDd}>
          Non : agent vocal sur registre exocortex ; débrief 10 min entre deux comités, pas une séance mensuelle.
        </dd>
        <dt className={`${faqDt} mt-6`}>6. Conseils juridiques, financiers ou médicaux ?</dt>
        <dd className={faqDd}>
          Non. AEGIS = aide à la décision et gouvernance pour dirigeants ; consultez un professionnel qualifié si besoin.
        </dd>
      </dl>

      <h2 id="disclaimer">Avertissement</h2>
      <p className={blogBodyMuted}>
        Les méthodes, calculateurs, matrices P1–P5, diagnostics et contenus publiés sur AEGIS constituent des outils
        d&apos;aide à la décision, d&apos;organisation cognitive et de gouvernance pour CEO et fondateurs. Ils ne
        constituent pas un conseil juridique, fiscal, financier réglementé, ni un avis médical, psychologique ou
        thérapeutique.
      </p>
    </div>
  );
}

function ReprendreArbitragesEn() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>
        By <strong>Léo Conesa</strong> · Updated December 2026 · Keyword: executive decision fatigue
      </p>

      <h2>Introduction</h2>
      <p>
        After 5 p.m. your calendar clears but your inbox fills with pending calls: pricing exceptions, C-level hires,
        product trade-offs postponed since Tuesday. Without late-day cognitive bandwidth you either rush or defer,
        building silent <strong>decision debt</strong>.
      </p>
      <p>
        In seven days—without working longer—you can audit evenings, apply a 12-point checklist, read a CEO fatigue index
        in the 55–75 zone, steer a four-week trend, and know when to activate LOGOS or the{" "}
        <Link to="/quiz">30-question diagnostic</Link>.
      </p>

      <h2>Part 1 — 12 levers checklist</h2>
      <p>Evening arbitrations are a scheduling problem, not stamina. Apply these levers in order during week one:</p>
      <ol>
        <li>72-hour evening audit at 5:30 p.m.</li>
        <li>Count deferrals &gt; 48 hours.</li>
        <li>Spot default yes/no under fatigue.</li>
        <li>Hard 5 p.m. rule for irreversible P1–P2 calls.</li>
        <li>25-minute batch at 4:30 p.m. for reversible approvals.</li>
        <li>
          <Link to="/tools/founder-prioritization-matrix">P1–P5 arbitration registry</Link>.
        </li>
        <li>Delegate micro-decisions with written thresholds.</li>
        <li>Four-line decision memo after 4 p.m.</li>
        <li>Morning blocks 8:30–11:30 for P1–P2.</li>
        <li>
          Emotional load → 24 h delay +{" "}
          <Link to="/tools/decision-bias-reframe-tool">ComEx bias reframe</Link>.
        </li>
        <li>Financial autonomy caps per function.</li>
        <li>10-minute shutdown ritual at 5:45 p.m.</li>
      </ol>

      <ArticleCallout label="AEGIS calculator">
        <Link to="/tools/ceo-decision-fatigue-index/run">CEO decision load calculator</Link> before changing your calendar.
      </ArticleCallout>

      <p>
        <strong>Key number:</strong> index 55–75 often means 9–14 critical deferrals per week and €11k–28k/mo hidden
        cost.
      </p>

      <h2>Index 55–75 mechanism</h2>
      <p>Selective deferral of hard calls, complacency at 6 p.m., and weekend mental loops. Co-founder tension worsens
      after hours — see{" "}
        <Link to="/blog/conflit-associes-startup-non-dits">co-founder conflict</Link>.
      </p>

      <h2>Comparison: coaching vs exocortex</h2>
      <CoachingVsExocortexTable locale="en" />
      <p>
        <Link to="/blog/cout-coaching-dirigeant-2026-roi">Executive coaching rates 2026</Link>.
      </p>

      <h2>Part 2 — Four-week governance</h2>
      <p>
        Recalculate every Friday at 5 p.m. on the{" "}
        <Link to="/tools/ceo-decision-fatigue-index">fatigue index tool</Link>. Use LOGOS when index stalls above 55 or
        during high-conflict weeks. Run <Link to="/quiz">/quiz</Link> on day 0 or on recurring P1–P2 deferrals.
      </p>

      <h2>Next steps</h2>
      <ol>
        <li>
          <Link to="/tools/ceo-decision-fatigue-index/run">Calculate your index</Link>.
        </li>
        <li>
          <Link to="/quiz">30-question diagnostic</Link>.
        </li>
        <li>
          <Link to="/pricing">Pricing &amp; LOGOS demo</Link>.
        </li>
      </ol>

      <p className={blogBodyMuted}>
        Educational decision-support only — not legal, tax, or medical advice.
      </p>
    </div>
  );
}

export function renderReprendreMainArbitragesDuSoirBody(locale: BlogLocale) {
  return locale === "en" ? <ReprendreArbitragesEn /> : <ReprendreArbitragesFr />;
}