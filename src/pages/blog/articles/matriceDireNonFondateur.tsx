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

function FiltreComparatifTable({ locale }: { locale: BlogLocale }) {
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
              {isFR ? "« Oui » par opportunisme" : "“Yes” by opportunism"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Filtre manuel" : "Manual filter"}
            </th>
            <th className="px-3 py-3 font-medium text-white">
              {isFR ? "Matrice AEGIS" : "AEGIS matrix"}
            </th>
          </tr>
        </thead>
        <tbody className="text-[#9CA3AF]">
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "« Oui » hors-roadmap / trim." : "Off-roadmap yes / quarter"}</td>
            <td className="px-3 py-3">8–15</td>
            <td className="px-3 py-3">4–6</td>
            <td className="px-3 py-3">{isFR ? "3 max (quota)" : "3 max (quota)"}</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Heures/mois externes" : "External hours/month"}</td>
            <td className="px-3 py-3">20–35 h</td>
            <td className="px-3 py-3">10–15 h</td>
            <td className="px-3 py-3">4–6 h</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "Appels sans ROI mesurable" : "Calls without measurable ROI"}</td>
            <td className="px-3 py-3">&gt; 70 %</td>
            <td className="px-3 py-3">35–45 %</td>
            <td className="px-3 py-3">&lt; 10 %</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3">{isFR ? "FOMO / culpabilité" : "FOMO / guilt"}</td>
            <td className="px-3 py-3">{isFR ? "Élevé" : "High"}</td>
            <td className="px-3 py-3">{isFR ? "Moyen" : "Medium"}</td>
            <td className="px-3 py-3">{isFR ? "Faible" : "Low"}</td>
          </tr>
          <tr>
            <td className="px-3 py-3">{isFR ? "Impact chantiers P1" : "P1 delivery impact"}</td>
            <td className="px-3 py-3">{isFR ? "Retard 4–8 sem." : "4–8 wk slip"}</td>
            <td className="px-3 py-3">{isFR ? "Retard 1–2 sem." : "1–2 wk slip"}</td>
            <td className="px-3 py-3">{isFR ? "Dans les temps" : "On time"}</td>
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
            Partie 1 — Quota « oui » et scripts
          </a>
        </li>
        <li>
          <a className={tocLink} href="#scripts">
            Scripts podcast, partenariat, café réseau
          </a>
        </li>
        <li>
          <a className={tocLink} href="#comparatif">
            Comparatif opportunisme vs matrice AEGIS
          </a>
        </li>
        <li>
          <a className={tocLink} href="#cas-chiffres">
            Trois cas chiffrés
          </a>
        </li>
        <li>
          <a className={tocLink} href="#partie-2">
            Partie 2 — Gouvernance trimestrielle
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

const scriptBlock =
  "not-prose my-6 rounded-lg border border-[#BC9746]/25 bg-white/[0.04] p-4 text-sm italic leading-relaxed text-[#D1D5DB]";

function MatriceDireNonFr() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>
        Par <strong>Léo Conesa</strong> · Mise à jour décembre 2026 · Mot-clé : dire non fondateur priorisation
      </p>

      <TableOfContentsFr />

      <ArticleCallout label="Version condensée (PDF · 8–12 pages)">
        Verdict d&apos;abord, scripts et quota 3 « oui » imprimables :{" "}
        <Link to="/guides/matrice-dire-non-fondateur-condensed?download=1">télécharger le lead magnet condensé</Link> ou{" "}
        <a
          href="/guides/matrice-dire-non-fondateur-condensed.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          ouvrir la version HTML
        </a>
        .
      </ArticleCallout>

      <h2 id="introduction">Introduction</h2>
      <p>
        Chaque semaine, vous recevez des sollicitations flatteuses mais hors-périmètre : podcast B2B, partenariat
        « gagnant-gagnant », déjeuner d&apos;introduction, demande client hors-roadmap. Par peur de manquer une opportunité,
        vous acceptez « juste pour voir ». Au bout de six semaines, l&apos;agenda est saturé et vos trois priorités du
        trimestre n&apos;avancent plus. Dans ce guide : quota strict de « oui » par trimestre, checklist en 7 jours, scripts
        de refus nets et chiffrage du coût réel des sollicitations externes.
      </p>

      <h2 id="partie-1" className={blogSectionHeading}>
        Partie 1 — Fondations : checklist quota « oui »/trimestre et scripts de refus
      </h2>
      <p>
        Dire non repose sur une règle de capacité finie, pas sur votre humeur. Appliquez ces dix points durant sept jours :
      </p>
      <ol>
        <li>
          <strong>Quota maximal :</strong> 3 « oui » structurants par trimestre (partenariats, prises de parole récurrentes,
          projets spéciaux).
        </li>
        <li>
          <strong>Audit</strong> des 15 derniers « oui » sur 60 jours (temps réel : préparation + exécution + suivi).
        </li>
        <li>
          <strong>Un dedans, un dehors</strong> une fois le quota atteint.
        </li>
        <li>
          <strong>Seuil de retour minimal</strong> par catégorie (podcast ICP, pipe partenariat &gt; 30 k€, etc.).
        </li>
        <li>
          <strong>Zéro « oui mou »</strong> — remplacer l&apos;appel exploratoire par un mémo 4 lignes.
        </li>
        <li>
          <strong>3 scripts</strong> podcast / partenariat / café réseau en copier-coller.
        </li>
        <li>
          <strong>Sas 48 h</strong> avant tout nouvel engagement.
        </li>
        <li>
          <strong>Délégation du premier filtre</strong> (70 % écartés avant votre lecture).
        </li>
        <li>
          <strong>Coût d&apos;inaction inversé</strong> via le{" "}
          <Link to="/tools/cost-of-delayed-decision-calculator/run">calculateur du report</Link>.
        </li>
        <li>
          <strong>Trace</strong> de chaque refus/oui dans la{" "}
          <Link to="/tools/founder-prioritization-matrix/run">matrice P1–P5</Link>.
        </li>
      </ol>

      <ArticleCallout label="Calculateur AEGIS">
        Scorez vos sollicitations avant de répondre :{" "}
        <Link to="/tools/founder-prioritization-matrix/run">Founder Prioritization Matrix</Link>.
      </ArticleCallout>

      <p>
        <strong>Chiffre clé :</strong> un quota de 3 « oui » structurants par trimestre protège{" "}
        <strong>78 %</strong> de votre bande passante stratégique. Au-delà de 6 engagements externes hors-roadmap sur
        90 jours, vous perdez en moyenne <strong>18 à 25 h/mois</strong> en préparation, relances et dispersion. Chaque
        « oui » coûte 3 à 5 h cachées au-delà de l&apos;événement.
      </p>

      <h2 id="scripts">Scripts de refus prêts à l&apos;emploi</h2>
      <h3>Script 1 — Podcast hors-cible ou hors-quota</h3>
      <blockquote className={scriptBlock}>
        « Bonjour [Prénom], merci pour l&apos;invitation sur [Podcast]. Sur ce trimestre, j&apos;ai gelé mes prises de parole
        externes pour concentrer 100 % de mon temps sur [Priorité P1]. Je ne peux pas accepter pour le moment. Bien à vous,
        [Prénom]. »
      </blockquote>
      <h3>Script 2 — Partenariat prématuré</h3>
      <blockquote className={scriptBlock}>
        « Bonjour [Prénom], votre approche est claire. Notre quota de nouveaux partenariats est complet et la roadmap
        verrouillée jusqu&apos;au [Date]. Nous ne lançons aucun co-projet sans [seuil] validé ; je décline franchement pour
        ne pas vous faire perdre de temps. Revenons-en au trimestre suivant si nos priorités convergent. »
      </blockquote>
      <h3>Script 3 — Café / appel sans ordre du jour</h3>
      <blockquote className={scriptBlock}>
        « Bonjour [Prénom], je ne prends plus d&apos;appels exploratoires sans sujet d&apos;arbitrage précis. Envoyez 4 lignes
        par e-mail ; je réponds sous 48 h. »
      </blockquote>

      <h2 id="comparatif">Comparatif : opportunisme vs filtre manuel vs matrice AEGIS</h2>
      <FiltreComparatifTable locale="fr" />
      <p>
        Pour éviter que les sollicitations ne saturent vos soirs, combinez avec{" "}
        <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">
          7 jours pour reprendre vos arbitrages du soir
        </Link>
        .
      </p>

      <h2 id="cas-chiffres">Trois cas chiffrés : podcast, partenariat, feature client</h2>
      <h3>Cas 1 — Marathon podcasts (CEO SaaS, 18 sal.)</h3>
      <p>
        9 invitations acceptées en 3 mois → 36 h mobilisées (9–14 k€ temps dirigeant), 0 client ICP. Correction : quota
        2 prises de parole ICP + Script 1 → <strong>26 h récupérées</strong>.
      </p>
      <h3>Cas 2 — Co-marketing non aligné (35 sal.)</h3>
      <p>
        Connecteur sans volume garanti → 45 h ComEx + 120 h ingénierie, 2 leads en 4 mois. Coût{" "}
        <strong>24–38 k€</strong> + retard roadmap. Filtre : 30 k€ pipe ou LOI avant code + Script 2.
      </p>
      <h3>Cas 3 — Feature hors-standard (4,2 M€ CA)</h3>
      <p>
        « Oui » oral client historique → 55 h non facturées (6,5–9,5 k€ marge) + 14 h crise. Correction : sas 48 h +
        grille P1–P5.
      </p>

      <h3>Summary Partie 1 — 5 vérifications</h3>
      <ol>
        <li>Quota 3 « oui » affiché en tête de matrice.</li>
        <li>Audit 60 jours (heures cachées).</li>
        <li>Seuils d&apos;entrée chiffrés par type.</li>
        <li>3 scripts en raccourcis.</li>
        <li>Sas 48 h actif.</li>
      </ol>

      <h2 id="partie-2" className={blogSectionHeading}>
        Partie 2 — Gouvernance du quota, semaine type, déclencheurs AEGIS
      </h2>
      <ul>
        <li>
          <strong>Jour 1 trimestre :</strong> allouer les 3 jetons « Oui » (ex. 1 distribution, 1 keynote, 1 recrutement).
        </li>
        <li>
          <strong>Lundi matin (10 min) :</strong> tri boîte opportunités via la matrice ; refus script sous 24 h.
        </li>
        <li>
          <strong>Jeudi 16 h 30 :</strong> détecter « oui » informels ; appliquer un dedans/un dehors.
        </li>
        <li>
          <strong>Fin de trimestre :</strong> audit ROI des 3 « oui » conservés.
        </li>
      </ul>
      <p>
        Calibrer la charge globale :{" "}
        <Link to="/tools/ceo-decision-fatigue-index/run">calculateur de charge décisionnelle</Link>.
      </p>
      <p>
        <strong>LOGOS</strong> si hésitation &gt; 48 h sur une invitation flatteuse hors critères.{" "}
        <strong>
          <Link to="/quiz">Diagnostic 30 questions</Link>
        </strong>{" "}
        si le quota explose deux trimestres de suite malgré les scripts.
      </p>

      <h3>Summary Partie 2 — 7 règles d&apos;or</h3>
      <ol>
        <li>3 jetons « Oui » max.</li>
        <li>Un dedans, un dehors.</li>
        <li>Tri lundi + refus 24 h.</li>
        <li>Zéro appel sans 4 lignes.</li>
        <li>70 % filtrés en amont.</li>
        <li>LOGOS si hésitation &gt; 48 h.</li>
        <li>Revue t0t1 trimestrielle.</li>
      </ol>

      <h2 id="conclusion">Conclusion et prochaines étapes</h2>
      <p>
        L&apos;avantage compétitif se mesure aux <strong>trois chantiers critiques</strong> menés à terme chaque trimestre,
        pas au nombre d&apos;opportunités acceptées. Quota 3 « oui » + scripts = <strong>78 % de bande passante</strong>{" "}
        protégée en 7 jours.
      </p>
      <ol>
        <li>
          <Link to="/tools/founder-prioritization-matrix/run">Founder Prioritization Matrix</Link>
        </li>
        <li>
          <Link to="/quiz">Diagnostic 30 questions</Link>
        </li>
        <li>
          <Link to="/pricing">Tarifs AEGIS & LOGOS</Link>
        </li>
      </ol>

      <section id="faq" className={faqShell} aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-lg font-semibold text-white">
          Foire aux questions
        </h2>
        <dl className="mt-6 space-y-6">
          <div>
            <dt className={faqDt}>Dire non à un podcast nuit-il à l&apos;image ?</dt>
            <dd className={faqDd}>
              Non si le refus est rapide, courtois et factuel. Mieux qu&apos;un « oui » mou et trois reports.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Quota de 3 « oui » en phase de lancement ?</dt>
            <dd className={faqDd}>
              Oui : 3 paris commerciaux à fond valent mieux que 12 initiatives à moitié finies.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Investisseur qui pousse une mise en relation ?</dt>
            <dd className={faqDd}>
              Demandez par écrit quel P1 mettre en pause, ou reportez au trimestre suivant.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Insistance après un premier refus ?</dt>
            <dd className={faqDd}>
              Répétez la contrainte de capacité : planning bloqué jusqu&apos;au [Date], pas d&apos;exception.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Matrice AEGIS vs gestionnaire de tâches ?</dt>
            <dd className={faqDd}>
              La matrice bloque en amont les engagements à faible ROI ; le to-do liste ce que vous avez déjà accepté.
            </dd>
          </div>
          <div>
            <dt className={faqDt}>Conseil juridique ou médical ?</dt>
            <dd className={faqDd}>Non. Suite cognitive pour dirigeants uniquement.</dd>
          </div>
        </dl>
      </section>

      <p className={blogBodyMuted}>
        <strong>Avertissement.</strong> Matrices, scripts, calculateurs et diagnostics AEGIS sont des outils d&apos;aide à
        la décision pour CEO et fondateurs. Aucun conseil juridique, fiscal, financier réglementé, ni avis médical ou
        thérapeutique.
      </p>
    </div>
  );
}

function MatriceDireNonEn() {
  return (
    <div className={blogProse}>
      <p className={blogBodyMuted}>
        By <strong>Léo Conesa</strong> · Updated December 2026 · Keyword: founder prioritization saying no
      </p>

      <h2 id="introduction">Introduction</h2>
      <p>
        Flattering off-roadmap asks — podcasts, partnerships, intros, custom client work — stack up when you say yes “just
        to see.” This guide installs a hard quarterly yes quota, 7-day filter checklist, copy-paste decline scripts, and
        quantified cost of mis-calibrated yeses.
      </p>

      <h2 id="partie-1">Part 1 — Quarterly yes quota and scripts</h2>
      <p>Ten actions in seven days: cap at 3 structural yeses per quarter, audit last 60 days, one-in-one-out rule, entry
      thresholds, no exploratory calls without four lines, 48h cooling-off, delegated first filter, delay calculator for
      roadmap tradeoffs, log in <Link to="/tools/founder-prioritization-matrix/run">Founder Prioritization Matrix</Link>.</p>
      <p>
        <strong>Key number:</strong> 3 yeses per quarter protects ~78% of strategic bandwidth; beyond 6 external
        commitments in 90 days, expect 18–25 hidden hours per month.
      </p>

      <h2 id="comparatif">Comparison table</h2>
      <FiltreComparatifTable locale="en" />

      <h2 id="cas-chiffres">Three costed cases</h2>
      <p>Podcast marathon (36h, €9–14k), misaligned co-marketing (€24–38k), verbal yes to custom client work (margin leak).</p>

      <h2 id="partie-2">Part 2 — Governance</h2>
      <p>Allocate 3 tokens on day 1, Monday triage, Thursday drift check, quarterly ROI review. LOGOS after 48h hesitation;{" "}
        <Link to="/quiz">/quiz</Link> if quota breaks twice. Pair with{" "}
        <Link to="/blog/7-jours-reprendre-main-arbitrages-du-soir">evening arbitration guide</Link>.</p>

      <h2 id="conclusion">Next steps</h2>
      <ol>
        <li>
          <Link to="/tools/founder-prioritization-matrix/run">Score incoming asks</Link>
        </li>
        <li>
          <Link to="/quiz">30-question diagnostic</Link>
        </li>
        <li>
          <Link to="/pricing">Pricing & LOGOS</Link>
        </li>
      </ol>

      <p className={blogBodyMuted}>Educational decision support only — not legal, tax, or medical advice.</p>
    </div>
  );
}

export function renderMatriceDireNonFondateurBody(locale: BlogLocale) {
  return locale === "en" ? <MatriceDireNonEn /> : <MatriceDireNonFr />;
}