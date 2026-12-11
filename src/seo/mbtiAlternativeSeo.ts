import { faqPageJsonLd } from "./schemas";
import type { SeoFaqItem, SeoPageRecord } from "./seoPages";
import { SEO_DEFAULT_LOCALE, SEO_OG_IMAGE, seoCanonical } from "./site";

export const MBTI_ALTERNATIVE_ROUTE = "/mbti-alternative" as const;

/** Hub /comparatifs listing (not in comparativePageCatalog). */
export const MBTI_ALTERNATIVE_HUB_CARD = {
  fr: {
    formatLabel: "Alternative · MBTI",
    title: "Alternative gratuite au MBTI",
    excerpt:
      "Vous avez vos 4 lettres, et maintenant ? Pourquoi les tests statiques enferment — et comment cartographier décisions, angles morts et évolution T0→T1.",
    takeaways: [
      "Quatre impasses : vide post-résultat, prison identitaire, changement réel, biais déclaratif.",
      "MBTI vs AEGIS : instantané T0, prismes Ombre/Lumière, cockpit décisionnel et LOGOS.",
    ],
  },
  en: {
    formatLabel: "Alternative · MBTI",
    title: "Free MBTI alternative",
    excerpt:
      "You have your four letters—now what? Why static tests box you in, and how to map decisions, blind spots, and T0→T1 change.",
    takeaways: [
      "Four dead ends: post-result void, identity prison, real change, declarative bias.",
      "MBTI vs AEGIS: T0 snapshot, isolated prisms, decision cockpit and LOGOS.",
    ],
  },
} as const;

export const MBTI_ALTERNATIVE_SEO = {
  title: "Alternative gratuite au MBTI : passez des 4 lettres à la décision réelle | AEGIS",
  description:
    "Vous avez vos 4 lettres MBTI, et maintenant ? Découvrez pourquoi les tests statiques enferment et comment AEGIS cartographie vos angles morts, vos décisions et votre évolution entre T0 et T1.",
  h1: "Vous avez vos 4 lettres. Et maintenant ?",
  ogTitle:
    "Alternative gratuite au MBTI : des 4 lettres à la décision réelle | AEGIS",
} as const;

export const MBTI_ALTERNATIVE_FAQ: SeoFaqItem[] = [
  {
    question: "Est-ce un test de plus qui va m'enfermer dans une case ?",
    answer:
      "Non. AEGIS ne vous attribue aucun acronyme permanent. Il cartographie des équilibres et des tensions qui bougent avec vous. Votre profil à T0 est un point de mesure initial, destiné à être comparé à T1.",
  },
  {
    question: "Comment éviter le biais de confirmation et le mistyping ?",
    answer:
      "En refusant les verdicts flatteurs et en séparant ce que vous déclarez vouloir de la manière dont vous arbitrez sous pression. De plus, le Safeguard Épistémique interdit à l'IA d'inventer des causes passées ou de vous coller une étiquette définitive.",
  },
  {
    question: "Que faire concrètement du résultat dès demain ?",
    answer:
      "Vous repartez avec des leviers immédiats : les décisions que vous repoussez, les dynamiques relationnelles qui drainent votre bande passante, et des protocoles courts de 2 à 25 minutes pour recalibrer votre attention avant d'agir.",
  },
];

/** Display strings include « » for UI; JSON-LD uses plain question text from FAQ rows. */
export function mbtiAlternativeFaqForDisplay(): { question: string; answer: string }[] {
  return MBTI_ALTERNATIVE_FAQ.map((item) => ({
    question: `« ${item.question} »`,
    answer: item.answer,
  }));
}

export function buildMbtiAlternativePrerenderBody(): string {
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const faqHtml = MBTI_ALTERNATIVE_FAQ.map(
    (f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`,
  ).join("");
  return `<main>
<header>
<p>ALTERNATIVE AU MBTI · DIAGNOSTIC DYNAMIQUE GRATUIT</p>
<h1>${esc(MBTI_ALTERNATIVE_SEO.h1)}</h1>
<p>Le MBTI vous donne une étiquette statique. AEGIS cartographie comment vous décidez sous pression, où votre énergie fuit et comment vous évoluez entre T0 et T1.</p>
<p><a href="/quiz">Lancer le diagnostic gratuit</a></p>
</header>
<section><h2>Pourquoi les tests de personnalité classiques vous laissent au point mort</h2>
<p>Plus vous creusez les typologies classiques (MBTI, 16personalities, Ennéagramme), plus vous vous heurtez aux mêmes quatre murs.</p>
</section>
<section><h2>4 lettres statiques vs Architecture décisionnelle vivante</h2>
<table>
<thead><tr><th>Critère</th><th>MBTI (4 lettres &amp; Fonctions)</th><th>AEGIS</th></tr></thead>
<tbody>
<tr><td>Ce qui est mesuré</td><td>Préférences binaires figées ou pile de 8 fonctions théoriques</td><td>Tensions réelles entre vos pôles actifs, angles morts et capacité d'arbitrage</td></tr>
<tr><td>Statut du premier test</td><td>Verdict identitaire définitif (risque élevé de mistyping)</td><td>Instantané calibré T0 (Safeguard Épistémique : zéro extrapolation biographique)</td></tr>
<tr><td>Gestion du stress et de l'ombre</td><td>Fonctions « Shadow » abstraites et difficiles à isoler</td><td>Prismes isolés (Ombre, Lumière, Équilibre) + régulation nerveuse et stratégie</td></tr>
<tr><td>Suivi dans le temps</td><td>Aucun : si votre type change, le modèle se contredit</td><td>Rétroaction T0 → T1 : mesure vos points de résistance et progrès objectifs</td></tr>
<tr><td>Suite opérationnelle</td><td>Aucune : lecture passive d'un profil</td><td>Cockpit intégré : Registre de Décisions, People Board, Toolbox et agent vocal LOGOS</td></tr>
</tbody>
</table>
</section>
<section><h2>Questions fréquentes</h2>${faqHtml}</section>
<p><a href="/quiz">Démarrer mon diagnostic AEGIS</a> · <a href="/comparatifs">Comparatifs</a></p>
</main>`;
}

export function mbtiAlternativeSeoRecord(): SeoPageRecord {
  return {
    route: MBTI_ALTERNATIVE_ROUTE,
    indexable: true,
    title: MBTI_ALTERNATIVE_SEO.title,
    description: MBTI_ALTERNATIVE_SEO.description,
    ogTitle: MBTI_ALTERNATIVE_SEO.ogTitle,
    h1: MBTI_ALTERNATIVE_SEO.h1,
    canonical: seoCanonical(MBTI_ALTERNATIVE_ROUTE),
    ogLocale: SEO_DEFAULT_LOCALE,
    ogImage: SEO_OG_IMAGE,
    lastmod: "2026-12-09",
    faq: MBTI_ALTERNATIVE_FAQ,
    jsonLd: [faqPageJsonLd(MBTI_ALTERNATIVE_FAQ)],
    prerenderBody: buildMbtiAlternativePrerenderBody(),
  };
}