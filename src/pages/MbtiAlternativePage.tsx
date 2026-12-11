import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { PublicMarketingHelmet } from "@/seo/PublicMarketingHelmet";
import {
  MBTI_ALTERNATIVE_FAQ,
  MBTI_ALTERNATIVE_ROUTE,
  MBTI_ALTERNATIVE_SEO,
  mbtiAlternativeFaqForDisplay,
} from "@/seo/mbtiAlternativeSeo";
import { faqPageJsonLd } from "@/seo/schemas";
import { AEGIS_TOOLS_SITE_URL } from "@/lib/toolsSite";
import { ComparativeLayout } from "@/pages/comparatives/components/ComparativeLayout";
import {
  comparativePageMain,
  comparativePanel,
  comparativeTakeawayCard,
  comparativeTakeawayGrid,
} from "@/pages/comparatives/comparativeDesign";

const DIAGNOSTIC_HREF = "/quiz";

const IMPASSE_CARDS = [
  {
    title: "Le vide post-résultat (« Found my type, now what? »)",
    body: "Vous passez des heures à lire la description de votre acronyme. L'excitation retombe. Vous savez comment vous êtes étiqueté, mais vous n'avez aucun levier concret pour trancher une décision demain matin.",
  },
  {
    title: "La prison identitaire",
    body: "Un outil descriptif devient vite une sentence normative : « je suis tel type, donc je ne peux pas faire ceci ». Au lieu d'éclairer votre fonctionnement, l'étiquette justifie l'immobilisme.",
  },
  {
    title: "L'angle mort du changement réel (neuroplasticité)",
    body: "Vos scores changent selon votre fatigue, votre niveau de stress ou votre maturité. Un test figé ne sait ni mesurer votre évolution entre deux dates, ni distinguer votre personnalité consciente de vos réflexes de survie.",
  },
  {
    title: "Le biais de confirmation et la guerre des « mistypes »",
    body: "Les tests déclaratifs mesurent d'abord l'image que vous avez de vous-même. Si vous cochez ce que vous aimeriez être, le résultat devient un placebo qui flatte votre récit.",
  },
] as const;

const COMPARISON_ROWS: { criterion: string; mbti: string; aegis: string }[] = [
  {
    criterion: "Ce qui est mesuré",
    mbti: "Préférences binaires figées ou pile de 8 fonctions théoriques",
    aegis: "Tensions réelles entre vos pôles actifs, angles morts et capacité d'arbitrage",
  },
  {
    criterion: "Statut du premier test",
    mbti: "Verdict identitaire définitif (risque élevé de mistyping)",
    aegis: "Instantané calibré T0 (Safeguard Épistémique : zéro extrapolation biographique)",
  },
  {
    criterion: "Gestion du stress et de l'ombre",
    mbti: "Fonctions « Shadow » abstraites et difficiles à isoler",
    aegis: "Prismes isolés (Ombre, Lumière, Équilibre) + régulation nerveuse et stratégie",
  },
  {
    criterion: "Suivi dans le temps",
    mbti: "Aucun : si votre type change, le modèle se contredit",
    aegis: "Rétroaction T0 → T1 : mesure vos points de résistance et progrès objectifs",
  },
  {
    criterion: "Suite opérationnelle",
    mbti: "Aucune : lecture passive d'un profil",
    aegis:
      "Cockpit intégré : Registre de Décisions, People Board, Toolbox et agent vocal LOGOS",
  },
];

const PILLARS = [
  {
    n: "01",
    title: "Calibration de vérité (Safeguard Épistémique)",
    body: "AEGIS ne prétend jamais connaître votre enfance ou votre destin à partir d'un questionnaire. Il qualifie le niveau exact de certitude de vos données et formule des hypothèses ouvertes que vous validez dans le réel.",
  },
  {
    n: "02",
    title: "Multi-prismes sans mélange (Air-Gap)",
    body: "Au lieu de tout écraser dans un seul acronyme, AEGIS passe votre fonctionnement au crible de grilles indépendantes — des contrats archétypaux à l'analyse stratégique du pouvoir — sans jamais diluer un signal sous un autre.",
  },
  {
    n: "03",
    title: "De la lecture à l'arbitrage quotidien",
    body: "Chaque diagnostic alimente directement vos outils d'exécution : décisions différées à trancher, tensions relationnelles à cadrer (People Board), micro-pratiques somatiques (Toolbox) et confrontation vocale sans complaisance avec LOGOS.",
  },
] as const;

function PrimaryCta({ children, className = "" }: { children: string; className?: string }) {
  return (
    <Link
      to={DIAGNOSTIC_HREF}
      className={`btn-solaire inline-flex min-h-11 items-center justify-center gap-2 px-6 text-sm font-semibold ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

export default function MbtiAlternativePage() {
  const canonical = `${AEGIS_TOOLS_SITE_URL}${MBTI_ALTERNATIVE_ROUTE}`;
  const helmetTitle =
    "Alternative gratuite au MBTI : passez des 4 lettres à la décision réelle";
  const faqDisplay = mbtiAlternativeFaqForDisplay();

  return (
    <ComparativeLayout>
      <PublicMarketingHelmet
        title={helmetTitle}
        description={MBTI_ALTERNATIVE_SEO.description}
        canonical={canonical}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqPageJsonLd(MBTI_ALTERNATIVE_FAQ))}
        </script>
      </Helmet>

      <main className={`${comparativePageMain} welcome-hud text-foreground`}>
        {/* BLOC 1 — Hero */}
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
            ALTERNATIVE AU MBTI · DIAGNOSTIC DYNAMIQUE GRATUIT
          </p>
          <h1 className="mt-4 font-cormorant-display text-3xl font-light leading-tight text-white md:text-4xl lg:text-[2.75rem]">
            {MBTI_ALTERNATIVE_SEO.h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] md:text-lg">
            Le MBTI vous donne une étiquette statique. AEGIS cartographie comment vous décidez sous
            pression, où votre énergie fuit et comment vous évoluez entre T0 et T1.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <PrimaryCta>Lancer le diagnostic gratuit</PrimaryCta>
            <p className="text-xs text-[#6b7280]">
              Accès sans carte bancaire · Calibration transparente dès le premier test
            </p>
          </div>
        </header>

        {/* BLOC 2 — 4 impasses */}
        <section className={`${comparativePanel} mt-14`} aria-labelledby="mbti-impasse-heading">
          <h2
            id="mbti-impasse-heading"
            className="font-cormorant-display text-2xl font-light text-white md:text-[1.75rem]"
          >
            Pourquoi les tests de personnalité classiques vous laissent au point mort
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] md:text-base">
            Plus vous creusez les typologies classiques (MBTI, 16personalities, Ennéagramme), plus vous
            vous heurtez aux mêmes quatre murs.
          </p>
          <div className={`${comparativeTakeawayGrid} mt-8 sm:grid-cols-2`}>
            {IMPASSE_CARDS.map((card) => (
              <article key={card.title} className={comparativeTakeawayCard}>
                <div>
                  <h3 className="text-sm font-semibold leading-snug text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{card.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* BLOC 3 — Tableau */}
        <section className={`${comparativePanel} mt-10`} aria-labelledby="mbti-compare-heading">
          <h2
            id="mbti-compare-heading"
            className="font-cormorant-display text-2xl font-light text-white md:text-[1.75rem]"
          >
            4 lettres statiques vs Architecture décisionnelle vivante
          </h2>
          <div className="mt-6 -mx-2 overflow-x-auto px-2">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border/30">
                  <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6b7280]">
                    Critère
                  </th>
                  <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6b7280]">
                    MBTI (4 lettres &amp; Fonctions)
                  </th>
                  <th className="py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#BC9746]">
                    AEGIS
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion} className="border-b border-border/20 last:border-0">
                    <th
                      scope="row"
                      className="py-4 pr-4 align-top font-medium text-white"
                    >
                      {row.criterion}
                    </th>
                    <td className="py-4 pr-4 align-top leading-relaxed text-[#9CA3AF]">{row.mbti}</td>
                    <td className="py-4 align-top leading-relaxed text-[#D1D5DB]">{row.aegis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* BLOC 4 — Piliers */}
        <section className="mt-10" aria-labelledby="mbti-pillars-heading">
          <h2
            id="mbti-pillars-heading"
            className="font-cormorant-display text-2xl font-light text-white md:text-[1.75rem]"
          >
            Pas une case de plus. Un système d'ingénierie personnelle.
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <article
                key={p.n}
                className="rounded-2xl border border-border/30 bg-white/[0.02] p-6 md:p-7"
              >
                <p className="font-mono text-xs tracking-[0.2em] text-[#BC9746]">{p.n}</p>
                <h3 className="mt-3 text-base font-semibold text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* BLOC 5 — FAQ */}
        <section className={`${comparativePanel} mt-14`} aria-labelledby="mbti-faq-heading">
          <h2 id="mbti-faq-heading" className="text-lg font-semibold text-white">
            Questions fréquentes
          </h2>
          <dl className="mt-6 space-y-6">
            {faqDisplay.map((item) => (
              <div key={item.question}>
                <dt className="text-sm font-semibold text-white">{item.question}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* BLOC 6 — CTA final */}
        <aside
          className="mt-14 overflow-hidden rounded-2xl border border-[#BC9746]/25 bg-[#0a0b0d] p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:p-10"
          aria-labelledby="mbti-final-cta"
        >
          <h2
            id="mbti-final-cta"
            className="font-cormorant-display text-2xl font-light text-white md:text-3xl"
          >
            Arrêtez de collectionner des étiquettes.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#9CA3AF] md:text-base">
            Passez l'évaluation initiale gratuitement et observez la différence entre un portrait figé
            et un miroir opérationnel.
          </p>
          <div className="mt-8 flex justify-center">
            <PrimaryCta>Démarrer mon diagnostic AEGIS</PrimaryCta>
          </div>
        </aside>
      </main>
    </ComparativeLayout>
  );
}