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

function ComparisonTable({ locale }: { locale: BlogLocale }) {
  const isFR = locale === "fr";
  return (
    <div className={blogTableWrap}>
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.06]">
            <th className="px-3 py-3 font-medium text-white">{isFR ? "Critère" : "Criterion"}</th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Coaching exécutif classique" : "Traditional executive coaching"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Cercles de pairs (Vistage / YPO)" : "Peer circles (Vistage / YPO)"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Exocortex / sparring continu (ex. AEGIS)" : "Exocortex / continuous sparring (e.g. AEGIS)"}
            </th>
          </tr>
        </thead>
        <tbody className="text-[#9CA3AF]">
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Coût annuel estimé" : "Estimated annual cost"}</td>
            <td className="px-3 py-3">18–60&nbsp;k€ HT (+ 360°)</td>
            <td className="px-3 py-3">15–25&nbsp;k€ + 40–100&nbsp;k€ {isFR ? "opportunité temps" : "time opportunity"}</td>
            <td className="px-3 py-3">
              ~€420/yr (Solo €35/mo) to ~€1,560/yr (Solo + LOGOS) —{" "}
              <Link to="/pricing">{isFR ? "tarifs" : "pricing"}</Link>
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Temps de réponse" : "Response time"}</td>
            <td className="px-3 py-3">1–2 {isFR ? "séances/mois · latence 3–14 j" : "sessions/mo · 3–14 d latency"}</td>
            <td className="px-3 py-3">
              ~1 {isFR ? "journée/mois · latence 15–30 j" : "day/mo · 15–30 d latency"}
            </td>
            <td className="px-3 py-3">
              {isFR ? "Continu (voix / registre) pour arbitrages chauds" : "Continuous (voice / registry) for hot calls"}
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Confidentialité" : "Confidentiality"}</td>
            <td className="px-3 py-3">{isFR ? "Oralité, notes coach" : "Oral, coach notes"}</td>
            <td className="px-3 py-3">{isFR ? "Groupe, Chatham House Rule" : "Group, Chatham House Rule"}</td>
            <td className="px-3 py-3">
              {isFR ? "Vault dédié, zéro rétention LLM public*" : "Dedicated vault, zero public LLM retention*"}
            </td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Complaisance" : "Complacency risk"}</td>
            <td className="px-3 py-3">{isFR ? "Élevé (récit + mandat)" : "High (narrative + mandate)"}</td>
            <td className="px-3 py-3">{isFR ? "Modéré (conformité sociale)" : "Moderate (social conformity)"}</td>
            <td className="px-3 py-3">
              {isFR ? "Conception orientée confrontation" : "Confrontation-first design"}
            </td>
          </tr>
          <tr>
            <td className="px-3 py-3">{isFR ? "Trace décisionnelle" : "Decision trace"}</td>
            <td className="px-3 py-3">{isFR ? "Faible / mémoire humaine" : "Low / human memory"}</td>
            <td className="px-3 py-3">{isFR ? "Cas isolés" : "Isolated cases"}</td>
            <td className="px-3 py-3">
              {isFR ? "Registre P1–P5, relecture t+30 / t+90" : "P1–P5 registry, review at t+30 / t+90"}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function CoutCoachingDirigeant2026Fr() {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>En bref :</strong> en 2026, un coaching exécutif C-Level coûte souvent{" "}
          <strong>18&nbsp;000&nbsp;€ à 45&nbsp;000&nbsp;€ par an</strong> en Europe (jusqu&apos;à{" "}
          <strong>75&nbsp;000&nbsp;$</strong> aux États-Unis). Le tarif horaire affiché (300–1&nbsp;200&nbsp;€) masque un{" "}
          <strong>coût effectif par heure d&apos;échange</strong> plus élevé quand on divise forfait ÷ séances réelles.
          Les cercles Vistage/YPO ajoutent un <strong>coût d&apos;opportunité temps</strong> qui double souvent la facture.
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        <strong>Mise à jour :</strong> décembre 2026 ·{" "}
        <strong>Publication :</strong> AEGIS · Protocole Nomos (équipe produit &amp; gouvernance dirigeant).{" "}
        <strong>Méthode :</strong> fourchettes croisées avec grilles marché publiques, contrats types anonymisés et le
        simulateur{" "}
        <Link to="/tools/executive-coaching-cost-calculator">coût coaching dirigeant</Link> — à valider avec votre
        expert-comptable pour la fiscalité.
      </p>

      <p className={blogBodyMuted}>
        Pilier opérationnel :{" "}
        <Link to="/blog/cout-reel-coaching-dirigeant-annuel">
          auditer le coût réel en 7 jours (10 points, run-rate, €/h arbitrage)
        </Link>
        .
      </p>

      <h2>Qu&apos;est-ce que le coût réel d&apos;un coaching de dirigeant ?</h2>
      <p>
        Le <strong>coût d&apos;un coaching de dirigeant</strong> ne se résume pas au tarif horaire annoncé : c&apos;est la
        somme des forfaits, bilans initiaux, créneaux effectivement consommés, et surtout de la{" "}
        <strong>latence</strong> entre la crise et la prochaine séance.
      </p>

      <h2>1. Grille tarifaire du coaching de direction en 2026</h2>
      <p>
        Pour objectiver le budget, décomposez les <strong>honoraires coaching exécutif</strong> selon trois formats
        dominants.
      </p>
      <h3>Tarif coach de dirigeant : semestriel, annuel, ComEx</h3>
      <ul>
        <li>
          <strong>Forfait semestriel : 15&nbsp;000–30&nbsp;000&nbsp;€ HT.</strong> CEO, levée, refonte ComEx (10–12 séances).
        </li>
        <li>
          <strong>Forfait annuel : 30&nbsp;000–60&nbsp;000&nbsp;€ HT.</strong> Hypercroissance et ETI. Aux US,{" "}
          <strong>4&nbsp;000–8&nbsp;000&nbsp;$ / mois</strong> fréquents.
        </li>
        <li>
          <strong>ComEx (5–8 cadres) : 45&nbsp;000–110&nbsp;000&nbsp;€ HT.</strong>
        </li>
      </ul>
      <h3>Ce que les contrats oublient</h3>
      <ol>
        <li>
          <strong>360° initial (3&nbsp;000–7&nbsp;500&nbsp;€)</strong>, souvent en sus.
        </li>
        <li>
          <strong>Séances bimensuelles 60&nbsp;min</strong> — taux effectif souvent &gt;&nbsp;1&nbsp;500&nbsp;€/h sur forfait
          36&nbsp;k€.
        </li>
        <li>
          <strong>Disponibilité intersession</strong> quasi nulle hors urgence payante.
        </li>
      </ol>
      <p>
        Vistage <strong>15–22&nbsp;k€/an</strong>, YPO <strong>10–20&nbsp;k$/an</strong> + 8–12 jours CEO : le{" "}
        <Link to="/tools/peer-network-roi-calculator">calculateur ROI pairs</Link> totalise souvent{" "}
        <strong>55–120&nbsp;k€</strong>.
      </p>
      <ArticleCallout label="Synthèse tarifs">
        Le ticket visible n&apos;est que la moitié du tableau. Le reste : temps immobilisé et arbitrages sans filet entre
        deux séances.
      </ArticleCallout>

      <h2>2. Asynchronisme</h2>
      <p>
        Ultimatum d&apos;associé, covenant bancaire, VP limogé : la séance du mardi 14&nbsp;h arrive trop tard. Environ{" "}
        <strong>24&nbsp;h de coaching / an</strong> sur ~2&nbsp;000&nbsp;h dirigeant — &gt;&nbsp;98&nbsp;% du temps sans
        filet (calcul indicatif).
      </p>
      <p>
        Récit sélectif + mandat à renouveler = risque de confident, pas de{" "}
        <strong>miroir d&apos;angle mort</strong> — voir{" "}
        <Link to="/blog/coach-ia-dirigeants-sparring-vocal">coach IA vs sparring vocal</Link> et{" "}
        <Link to="/blog/conflit-associes-startup-non-dits">conflit d&apos;associés</Link>.
      </p>

      <h2>3. Tableau comparatif (2026)</h2>
      <ComparisonTable locale="fr" />
      <p className={blogBodyMuted}>
        * Comparez avec le <Link to="/tools/cloud-ai-privacy-risk-checker">diagnostic risque IA cloud</Link>.
      </p>

      <h2>4. Registre et sparring</h2>
      <p>
        <strong>People Board</strong> + <strong>registre P1–P5</strong> : mémoire d&apos;arbitrage et confrontation à chaud.
        ROI = coûts évités (recrutement C-Level, conflit associé).
      </p>
      <ArticleCallout label="Évaluer votre modèle">
        <Link to="/tools/executive-coaching-cost-calculator/run">Calculateur coaching</Link> ·{" "}
        <Link to="/tools/peer-network-roi-calculator">ROI pairs</Link> ·{" "}
        <Link to="/tools/cost-of-delayed-decision-calculator">décisions reportées</Link>.
      </ArticleCallout>

      <h2>Sources</h2>
      <ul>
        <li>Noam Wasserman — <em>The Founder&apos;s Dilemmas</em></li>
        <li>Grilles ICF / cabinets exécutifs 2024–2026</li>
        <li>Documentation publique Vistage / YPO</li>
      </ul>
      <p className={blogBodyMuted}>
        Avertissement : contenu éducatif — pas un avis fiscal ou juridique.
      </p>

      <Faq locale="fr" />
    </div>
  );
}

function CoutCoachingDirigeant2026En() {
  return (
    <div className={blogProse}>
      <blockquote className="border-l-4 border-[#BC9746] pl-4 not-italic">
        <p>
          <strong>In short:</strong> In 2026, serious C-level executive coaching often runs{" "}
          <strong>€18,000–€45,000 per year</strong> in Europe (up to <strong>$75,000</strong> in the US). Stated hourly
          rates (€300–€1,200) hide a higher <strong>effective cost per hour</strong> when you divide annual retainers by
          actual sessions. Vistage/YPO peer circles add <strong>time opportunity cost</strong> that often doubles the bill.
        </p>
      </blockquote>

      <p className={blogBodyMuted}>
        <strong>Updated:</strong> December 2026 · <strong>By:</strong> AEGIS · Protocole Nomos (product &amp; executive
        governance team). <strong>Method:</strong> public market grids, anonymized contract audits, and the{" "}
        <Link to="/tools/executive-coaching-cost-calculator">executive coaching cost calculator</Link> — confirm
        deductibility with your accountant.
      </p>

      <h2>What is the real cost of executive coaching?</h2>
      <p>
        The <strong>cost of executive coaching</strong> is not the sticker hourly rate: it is retainers, 360° assessments,
        sessions actually used, and especially <strong>latency</strong> between crisis and next appointment.
      </p>

      <h2>1. Executive coaching price grid in 2026</h2>
      <h3>Semester, annual, and ComEx packages</h3>
      <ul>
        <li>
          <strong>Semester (6 months): €15k–€30k ex VAT.</strong> CEO transitions, raises, ComEx reshuffles (10–12 sessions).
        </li>
        <li>
          <strong>Annual: €30k–€60k ex VAT.</strong> Hypergrowth and mid-market. US{" "}
          <strong>executive coaching rates</strong> often run <strong>$4k–$8k / month</strong>.
        </li>
        <li>
          <strong>ComEx cohort (5–8 leaders): €45k–€110k ex VAT.</strong>
        </li>
      </ul>
      <h3>What contracts bill — and hide</h3>
      <ol>
        <li>
          <strong>Initial 360° (€3k–€7.5k)</strong>, frequently extra.
        </li>
        <li>
          <strong>Biweekly 60-minute sessions</strong> — effective rate often &gt;€1,500/h on a €36k mandate.
        </li>
        <li>
          <strong>Intersession access</strong> near zero unless paid as emergency.
        </li>
      </ol>
      <p>
        Typical <strong>Vistage membership cost</strong> €15–22k/year, <strong>YPO membership cost</strong> $10–20k/year,
        plus 8–12 CEO days: the{" "}
        <Link to="/tools/peer-network-roi-calculator">peer network ROI calculator</Link> often lands at{" "}
        <strong>€55k–€120k</strong> all-in.
      </p>
      <ArticleCallout label="Pricing takeaway">
        Visible ticket price is half the picture. The rest is immobilized time and decisions made alone between sessions.
      </ArticleCallout>

      <h2>2. Async support gaps</h2>
      <p>
        Co-founder ultimatums, bank covenants, fired VP Sales — Tuesday at 2 p.m. arrives too late. Roughly{" "}
        <strong>24 coaching hours per year</strong> on ~2,000 executive hours means <strong>&gt;98%</strong> of time without
        structured cover (indicative math).
      </p>
      <p>
        Selective narrative plus renewal risk turns coaching into a confidant, not a{" "}
        <strong>blind-spot mirror</strong> — see{" "}
        <Link to="/blog/coach-ia-dirigeants-sparring-vocal">AI coach vs voice sparring</Link> and{" "}
        <Link to="/blog/conflit-associes-startup-non-dits">co-founder conflict</Link>.
      </p>

      <h2>3. Comparison table (2026)</h2>
      <ComparisonTable locale="en" />
      <p className={blogBodyMuted}>
        * Compare with the <Link to="/tools/cloud-ai-privacy-risk-checker">cloud AI privacy checker</Link>.
      </p>

      <h2>4. Registry and sparring</h2>
      <p>
        <strong>People Board</strong> plus <strong>P1–P5 arbitration registry</strong> supply decision memory and hot
        confrontation. <strong>Executive coaching ROI</strong> shows up as avoided costs (bad C-level hire, co-founder
        blow-up).
      </p>
      <ArticleCallout label="Stress-test your model">
        <Link to="/tools/executive-coaching-cost-calculator/run">Run the calculator</Link> ·{" "}
        <Link to="/tools/peer-network-roi-calculator">Peer ROI</Link> ·{" "}
        <Link to="/tools/cost-of-delayed-decision-calculator">cost of delay</Link>.
      </ArticleCallout>

      <h2>Sources</h2>
      <ul>
        <li>Noam Wasserman — <em>The Founder&apos;s Dilemmas</em></li>
        <li>ICF and EU executive coaching rate surveys 2024–2026</li>
        <li>Public Vistage / YPO chapter fee documentation</li>
      </ul>
      <p className={blogBodyMuted}>Educational content only — not tax or legal advice.</p>

      <Faq locale="en" />
    </div>
  );
}

function Faq({ locale }: { locale: BlogLocale }) {
  const isFR = locale === "fr";
  const items = isFR
    ? [
        {
          q: "Le coaching de dirigeant est-il déductible fiscalement ?",
          a: "Souvent oui en frais de formation/conseil si facturé à la société — selon juridiction. Confirmez avec votre expert-comptable.",
        },
        {
          q: "Mentor, consultant ou sparring partner exécutif ?",
          a: "Le mentor transmet une expérience passée. Le consultant livre une expertise. Le sparring partner éprouve votre raisonnement sans décider à votre place.",
        },
        {
          q: "Pourquoi Vistage/YPO coûtent cher en scale-up ?",
          a: "80–120 h/an de dirigeant pour des retours hétérogènes : fort coût d'opportunité, faible applicabilité sur les arbitrages urgents.",
        },
        {
          q: "Comment mesurer le ROI d'une décision débloquée sous 24 h ?",
          a: "Comparez le coût du report (salaire, pipeline, dilution) au coût annuel du dispositif — souvent un multiple >10×.",
        },
        {
          q: "Pourquoi la confidentialité du Vault compte en 2026 ?",
          a: "Trésorerie, board et M&A ne doivent pas nourrir des modèles publics. Zéro réentraînement et hébergement dédié deviennent le standard.",
        },
      ]
    : [
        {
          q: "Is executive coaching tax-deductible?",
          a: "Often yes as training/consulting when billed to the company — jurisdiction-dependent. Confirm with your accountant.",
        },
        {
          q: "Mentor, consultant, or executive sparring partner?",
          a: "Mentors share past experience. Consultants deliver expertise. Sparring partners stress-test your reasoning without deciding for you.",
        },
        {
          q: "Why do Vistage/YPO fees hurt in scale-up?",
          a: "80–120 executive hours/year for heterogeneous advice: high opportunity cost, low fit for urgent capital decisions.",
        },
        {
          q: "How do you measure ROI on a decision unblocked within 24 hours?",
          a: "Compare delay cost (salary, pipeline, dilution) to annual tool cost — often >10× on a four-month blocked hire or partnership fight.",
        },
        {
          q: "Why does vault confidentiality matter in 2026?",
          a: "Treasury, board, and M&A data must not train public models. Zero retraining on dedicated hosting is the baseline.",
        },
      ];

  return (
    <section className={faqShell}>
      <h2 className={blogSectionHeading}>{isFR ? "FAQ" : "FAQ"}</h2>
      <dl className="mt-6 space-y-6">
        {items.map((item) => (
          <div key={item.q}>
            <dt className={faqDt}>{item.q}</dt>
            <dd className={faqDd}>{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function renderCoutCoachingDirigeant2026Body(locale: BlogLocale) {
  return locale === "en" ? <CoutCoachingDirigeant2026En /> : <CoutCoachingDirigeant2026Fr />;
}