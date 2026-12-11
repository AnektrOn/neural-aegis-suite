/**
 * Single source of truth for public SEO copy, prerender bodies, sitemap eligibility and noindex routes.
 * FR is the primary metadata language (V1: one URL, toggle EN in-app — no hreflang).
 */

import { CRAWLER_DISALLOW_PREFIXES } from "./crawlerPrivatePaths";
import { mbtiAlternativeSeoRecord } from "./mbtiAlternativeSeo";
import { SEO_DEFAULT_LOCALE, SEO_OG_IMAGE, seoCanonical } from "./site";

export type SeoFaqItem = { question: string; answer: string };

export type SeoPageRecord = {
  route: string;
  indexable: boolean;
  title: string;
  description: string;
  ogTitle: string;
  h1: string;
  canonical: string;
  ogLocale: string;
  ogImage: string;
  noindex?: boolean;
  /** When noindex: `noindex, follow` for funnel pages linked from marketing; default `noindex, nofollow` for private areas. */
  robots?: "noindex, follow" | "noindex, nofollow";
  /** Static HTML inside #root for crawlers without JS (must match visible React copy). */
  prerenderBody: string;
  faq?: SeoFaqItem[];
  lastmod?: string;
  /** Injected into prerendered HTML head for crawlers that skip JS. */
  jsonLd?: object[];
};

export const HOME_SEO_COPY = {
  title: "Alternative coaching dirigeant & diagnostic décisionnel | AEGIS",
  description:
    "Alternative au coaching exécutif : diagnostic gratuit en 30 questions, dix calculateurs décisionnels et LOGOS pour confronter vos arbitrages à voix haute — sans document à importer.",
  ogTitle: "Alternative coaching dirigeant · exocortex vocal LOGOS | AEGIS",
  h1: "Décidez plus clairement — avec une alternative structurée au coaching dirigeant",
  subtitle:
    "Diagnostic décisionnel, outils chiffrés pour CEO/fondateurs et sparring vocal LOGOS : comprendre comment vous arbitrez sous tension avant d'engager un coach à 18 000 €/an.",
  primaryCta: "Passer le diagnostic gratuit (30 questions)",
  secondaryCta: "Explorer les outils décisionnels",
  tldr:
    "AEGIS est une suite cognitive pour dirigeants : un diagnostic gratuit en 30 questions, dix outils décisionnels sans compte, une lecture de profil par un humain possible, et LOGOS pour confronter vos arbitrages à voix haute.",
} as const;

export const HOME_FAQ: SeoFaqItem[] = [
  {
    question: "Qu'est-ce que le diagnostic décisionnel AEGIS ?",
    answer:
      "Un questionnaire gratuit de 30 questions sur la façon dont vous décidez sous pression. Vous obtenez une cartographie de vos tendances, sans étiquette figée ni test de personnalité.",
  },
  {
    question: "Qu'est-ce que la Lecture Neural ?",
    answer:
      "Après le questionnaire, un humain peut relire votre profil et vous renvoyer une lecture structurée des angles morts et des schémas qui reviennent — en complément des synthèses automatiques.",
  },
  {
    question: "LOGOS, c'est quoi par rapport au diagnostic ?",
    answer:
      "LOGOS est le miroir d'arbitrage vocal : un sparring pour confronter un arbitrage critique à voix haute. Il complète le diagnostic et le suivi, il ne le remplace pas.",
  },
  {
    question: "Les outils sur /tools sont-ils vraiment gratuits ?",
    answer:
      "Oui : calculateurs et micro-diagnostics pour CEO et fondateurs, sans compte obligatoire. Ils servent de premier pas avant le questionnaire approfondi.",
  },
  {
    question: "À qui s'adresse AEGIS ?",
    answer:
      "Aux CEO, fondateurs, dirigeants et membres de comités de direction qui portent des décisions à conséquences réelles et manquent de recul entre deux arbitrages.",
  },
];

function buildHomePrerenderBody(): string {
  return `<main>
<header>
<h1>${HOME_SEO_COPY.h1}</h1>
<blockquote><p>${HOME_SEO_COPY.tldr}</p></blockquote>
<p>${HOME_SEO_COPY.subtitle}</p>
<p><a href="/quiz">Passer le diagnostic gratuit</a> · <a href="/tools">Explorer les outils décisionnels</a></p>
</header>
<section><h2>Le problème</h2>
<p>Fatigue décisionnelle, biais cognitifs, priorisation floue et décisions répétitives : la journée sature, les arbitrages se ressemblent et il reste peu de traces exploitables.</p>
</section>
<section><h2>La solution AEGIS</h2>
<ul>
<li>Diagnostic gratuit (30 questions) et lecture de profil possible.</li>
<li>10 outils décisionnels gratuits sur <a href="/tools">/tools</a> (ex. <a href="/tools/founder-prioritization-matrix">matrice de priorisation fondateur</a>, <a href="/tools/ceo-decision-fatigue-index">fatigue décisionnelle</a>).</li>
<li>LOGOS : miroir d'arbitrage et sparring vocal pour les sujets critiques.</li>
</ul>
</section>
<section><h2>Pour qui</h2>
<p>CEO, fondateurs, dirigeants et équipes de direction.</p>
</section>
<section><h2>Liens utiles</h2>
<p><a href="/tools">Outils décisionnels</a> · <a href="/comparatifs">Comparatifs &amp; alternatives</a> · <a href="/vs/executive-coaching">Coaching vs LOGOS</a> · <a href="/alternatives/rewind-limitless">Alternative Rewind</a> · <a href="/pricing">Tarifs</a> · <a href="/entreprise">AEGIS Entreprise</a> · <a href="/quiz">Diagnostic</a></p>
<p><a href="/guides/ceo-decision-fatigue-7-day-reset-condensed">Guide fatigue CEO (PDF)</a> · <a href="/guides/cout-reel-coaching-dirigeant-annuel-condensed">Guide coaching (PDF)</a> · <a href="/guides/matrice-dire-non-fondateur-condensed">Guide dire non (PDF)</a> · <a href="/guides/cout-un-mois-decision-reportee-condensed">Guide coût du report (PDF)</a></p>
</section>
<section><h2>Questions fréquentes</h2>
${HOME_FAQ.map((f) => `<h3>${f.question}</h3><p>${f.answer}</p>`).join("")}
</section>
</main>`;
}

export const TOOLS_HUB_SEO_COPY = {
  title: "Outils décisionnels gratuits pour dirigeants | AEGIS",
  description:
    "Calculateurs et diagnostics gratuits pour dirigeants : coût du coaching, fatigue décisionnelle, biais, priorisation et ROI des cercles de pairs.",
  h1: "Outils décisionnels gratuits pour dirigeants et fondateurs",
  intro:
    "Vous décidez dans l'urgence, avec des signaux partiels et peu de temps pour recalculer. Ces dix micro-outils gratuits traduisent vos habitudes en chiffres et repères : coût réel d'un coaching, fatigue en fin de journée, biais sur un arbitrage bloqué, prix de l'inaction, priorisation d'une nouvelle opportunité, fragmentation de votre stack SaaS ou exposition de données sensibles sur l'IA cloud. Chaque fiche explique le problème, le bénéfice concret et le calculateur à lancer sans compte. Complétez le tableau avec le diagnostic AEGIS (30 questions) pour relier vos scores à un profil de décideur.",
  tldr:
    "Les outils AEGIS sont dix calculateurs gratuits pour CEO et fondateurs : ils quantifient fatigue décisionnelle, biais, coût du coaching, priorisation et inaction, sans compte obligatoire.",
} as const;

export const TOOLS_HUB_FAQ: SeoFaqItem[] = [
  {
    question: "Faut-il un compte AEGIS pour utiliser les outils ?",
    answer:
      "Non. Les calculateurs sont accessibles en gratuit ; un profil dirigeant optionnel affine les seuils et percentiles entre outils.",
  },
  {
    question: "En quoi ces outils diffèrent-ils d'un tableur ?",
    answer:
      "Chaque outil encode un cadre métier (fatigue CEO, coût des pairs, Friend Reframe…) avec des questions guidées et une interprétation narrative, pas une grille vide.",
  },
  {
    question: "Puis-je partager les résultats à mon board ?",
    answer:
      "Oui : les résultats sont conçus pour être exportés ou commentés en comité ; évitez d'y coller des données personnelles identifiables.",
  },
  {
    question: "Comment relier les outils au diagnostic AEGIS ?",
    answer:
      "Le questionnaire de 30 questions cartographie votre façon de décider ; les outils quantifient des symptômes ponctuels. Ensemble, ils donnent un langage commun pour prioriser.",
  },
  {
    question: "Les résultats engagent-ils AEGIS médicalement ou juridiquement ?",
    answer:
      "Non : ce sont des aides à la réflexion pour dirigeants, pas des diagnostics de santé ni des conseils juridiques ou financiers.",
  },
];

/** Optional editorial links from hub to blog (only when article exists). */
export const TOOL_TO_BLOG: Record<string, { path: string; label: string }> = {
  "ceo-decision-fatigue-index": {
    path: "/blog/7-jours-reprendre-main-arbitrages-du-soir",
    label: "Lire : 7 jours pour reprendre vos arbitrages du soir",
  },
  "decision-bias-reframe-tool": {
    path: "/blog/conflit-associes-startup-non-dits",
    label: "Lire : conflit d'associés et non-dits",
  },
  "executive-coaching-cost-calculator": {
    path: "/blog/cout-reel-coaching-dirigeant-annuel",
    label: "Lire : audit coût réel coaching (7 jours)",
  },
  "founder-prioritization-matrix": {
    path: "/blog/matrice-dire-non-fondateur",
    label: "Lire : matrice pour dire non (quota 3 oui/trimestre)",
  },
  "cost-of-delayed-decision-calculator": {
    path: "/blog/cout-un-mois-decision-reportee",
    label: "Lire : coût d'un mois de décision reportée",
  },
};

export const ENTREPRISE_SEO_COPY = {
  title: "AEGIS pour comités de direction : décisions plus claires, moins de biais",
  description:
    "Rendez lisibles les arbitrages de votre comité : motifs récurrents, risques et écarts de trajectoire avant le board. Exocortex hebdomadaire pour équipes de direction.",
  ogTitle: "AEGIS pour comités de direction : décisions plus claires, moins de biais",
  /** Visible hero H1 on /entreprise (LandingHero). */
  h1: "Votre entreprise décide. Personne ne voit. Personne n'entend.",
  heroSubtitle:
    "AEGIS lit chaque semaine ce que l'organisation fait réellement, le compare à la trajectoire choisie, et signale où elle dérive — avant que le board ne le découvre trop tard.",
} as const;

function buildEntreprisePrerenderBody(): string {
  return `<main>
<h1>${ENTREPRISE_SEO_COPY.h1}</h1>
<p>${ENTREPRISE_SEO_COPY.heroSubtitle}</p>
<p><a href="/auth?signup=1">Demander un accès</a> · <a href="/">Offre individuelle</a> · <a href="/tools">Outils gratuits</a></p>
</main>`;
}

export const PRICING_SEO = {
  route: "/pricing",
  title: "Forfaits AEGIS — Tarifs Solo, LOGOS et Fondateurs",
  description:
    "Tarifs AEGIS : Solo à 35 € HT/mois, Solo + LOGOS à 130 € HT/mois, offre Fondateurs à 350 € HT à vie (20 places). Paiement sécurisé par Stripe.",
  h1: "Forfaits AEGIS",
  body: `<main><h1>Forfaits AEGIS</h1><p>Choisissez votre accès à la suite AEGIS. Prix HT, TVA au paiement selon votre pays.</p><p><a href="/">Accueil</a></p></main>`,
} as const;

export const GUIDE_CEO_7D_CONDENSED_SEO = {
  route: "/guides/ceo-decision-fatigue-7-day-reset-condensed",
  title: "CEO Decision Fatigue — Reset 7 jours (PDF condensé)",
  description:
    "Lead magnet 8–12 pages : verdict d'abord, checklist 12 leviers, zone d'index 55–75, comparatif coaching vs exocortex. Par Léo Conesa · AEGIS.",
  h1: "CEO Decision Fatigue — Reset 7 jours",
} as const;

export const GUIDE_DELAY_1M_CONDENSED_SEO = {
  route: "/guides/cout-un-mois-decision-reportee-condensed",
  title: "Coût décision reportée — Protocole Date Butoir (PDF condensé)",
  description:
    "Lead magnet 8–12 pages : verdict d'abord, checklist date butoir, 4 composantes du coût, scénarios 1–3 mois. Par Léo Conesa · AEGIS.",
  h1: "Coût d'un mois de décision reportée — condensed",
} as const;

export const GUIDE_DIRE_NON_CONDENSED_SEO = {
  route: "/guides/matrice-dire-non-fondateur-condensed",
  title: "Matrice pour dire non — Quota 3 oui/trimestre (PDF condensé)",
  description:
    "Lead magnet 8–12 pages : verdict d'abord, quota trimestriel, scripts de refus, cas podcast et partenariat. Par Léo Conesa · AEGIS.",
  h1: "Matrice pour dire non — condensed",
} as const;

export const GUIDE_COACHING_REEL_CONDENSED_SEO = {
  route: "/guides/cout-reel-coaching-dirigeant-annuel-condensed",
  title: "Coût réel coaching dirigeant — Audit 7 jours (PDF condensé)",
  description:
    "Lead magnet 8–12 pages : audit 10 points, run-rate 24–72 k€, comparatif trace AEGIS. Par Léo Conesa · AEGIS.",
  h1: "Coût réel coaching dirigeant — condensed",
} as const;

export const BLOG_HUB_SEO_COPY = {
  title: "Blog AEGIS — Décision et leadership",
  description:
    "Articles AEGIS sur la décision en solitaire, les archétypes et le leadership des dirigeants.",
  ogTitle: "Blog AEGIS — Décision et leadership",
  h1: "Blog AEGIS",
} as const;

/** Draft pilier — not indexed until content is finalized (no route in V1). */
export const DIAGNOSTIC_DECISIONNEL_DRAFT = {
  route: "/diagnostic-decisionnel",
  indexable: false,
  note: "Préparer la page pilier ; ne pas publier tant que le contenu éditorial n'est pas validé.",
};

export const NOT_FOUND_SEO = {
  title: "Page introuvable | AEGIS",
  description: "Cette page n'existe pas ou n'est plus disponible sur AEGIS.",
  h1: "Page introuvable",
} as const;

/** Retired or unknown public URLs — prerendered HTML + HTTP 404 when the host honors `_redirects`. */
export const HTTP_404_PATHS = [DIAGNOSTIC_DECISIONNEL_DRAFT.route] as const;

function buildHttp404PrerenderBody(): string {
  return `<main>
<h1>${NOT_FOUND_SEO.h1}</h1>
<p>${NOT_FOUND_SEO.description}</p>
<p><a href="/">Retour à l'accueil</a> · <a href="/tools">Outils décisionnels</a></p>
</main>`;
}

export function buildHttp404PageRecords(): SeoPageRecord[] {
  return HTTP_404_PATHS.map((route) => ({
    route,
    indexable: false,
    noindex: true,
    robots: "noindex, follow" as const,
    title: NOT_FOUND_SEO.title,
    description: NOT_FOUND_SEO.description,
    ogTitle: NOT_FOUND_SEO.title,
    h1: NOT_FOUND_SEO.h1,
    canonical: seoCanonical(route),
    ogLocale: SEO_DEFAULT_LOCALE,
    ogImage: SEO_OG_IMAGE,
    prerenderBody: buildHttp404PrerenderBody(),
  }));
}

export const NOINDEX_STATIC_ROUTES: {
  route: string;
  title: string;
  description: string;
  robots: "noindex, follow" | "noindex, nofollow";
}[] = [
  { route: "/auth", title: "Connexion AEGIS", description: "Espace de connexion sécurisé AEGIS.", robots: "noindex, nofollow" },
  { route: "/dashboard", title: "Tableau de bord AEGIS", description: "Espace membre AEGIS.", robots: "noindex, nofollow" },
  { route: "/start", title: "Démarrage AEGIS", description: "Parcours d'onboarding exécutif.", robots: "noindex, nofollow" },
  { route: "/onboarding", title: "Onboarding AEGIS", description: "Configuration du compte AEGIS.", robots: "noindex, nofollow" },
  { route: "/welcome", title: "Espace membre AEGIS", description: "Hub membre AEGIS.", robots: "noindex, nofollow" },
  {
    route: "/quiz",
    title: "Diagnostic gratuit en 30 questions | AEGIS",
    description: "Diagnostic gratuit — 30 questions sur la façon dont vous décidez sous pression.",
    robots: "noindex, follow",
  },
  {
    route: "/legal/privacy",
    title: "Politique de confidentialité | Protocole Nomos",
    description:
      "Comment Protocole Nomos collecte, utilise et protège vos données personnelles dans l'application Aegis.",
    robots: "noindex, follow",
  },
  {
    route: "/legal/terms",
    title: "Conditions générales | Protocole Nomos",
    description:
      "Conditions générales d'utilisation et de vente de l'application Aegis, éditée par Protocole Nomos.",
    robots: "noindex, follow",
  },
  {
    route: "/legal/refund",
    title: "Politique de remboursement et d'annulation | Protocole Nomos",
    description:
      "Rétractation de 30 jours, puis annulation sans remboursement — conditions Aegis de Protocole Nomos.",
    robots: "noindex, follow",
  },
  {
    route: "/legal/mentions",
    title: "Mentions légales | Protocole Nomos",
    description: "Informations légales sur l'éditeur du service Aegis (Protocole Nomos).",
    robots: "noindex, follow",
  },
  {
    route: "/privacy",
    title: "Politique de confidentialité | Protocole Nomos",
    description:
      "Comment Protocole Nomos collecte, utilise et protège vos données personnelles dans l'application Aegis.",
    robots: "noindex, follow",
  },
  {
    route: "/terms",
    title: "Conditions générales | Protocole Nomos",
    description:
      "Conditions générales d'utilisation et de vente de l'application Aegis, éditée par Protocole Nomos.",
    robots: "noindex, follow",
  },
  {
    route: "/refund",
    title: "Politique de remboursement et d'annulation | Protocole Nomos",
    description:
      "Rétractation de 30 jours, puis annulation sans remboursement — conditions Aegis de Protocole Nomos.",
    robots: "noindex, follow",
  },
  { route: "/visitor", title: "Visiteur AEGIS", description: "Espace visiteur AEGIS.", robots: "noindex, nofollow" },
  { route: "/redeem", title: "AEGIS · AppSumo", description: "Activation AppSumo.", robots: "noindex, nofollow" },
  { route: "/intro", title: "Intro AEGIS", description: "Introduction produit.", robots: "noindex, nofollow" },
  { route: "/reset-password", title: "Réinitialisation mot de passe", description: "Réinitialisation du mot de passe AEGIS.", robots: "noindex, nofollow" },
  { route: "/create-password", title: "Créer un mot de passe", description: "Création du mot de passe AEGIS.", robots: "noindex, nofollow" },
  { route: "/account-deleted", title: "Compte supprimé", description: "Confirmation de suppression de compte.", robots: "noindex, nofollow" },
  { route: "/checkout/success", title: "Paiement confirmé", description: "Confirmation de paiement Stripe.", robots: "noindex, nofollow" },
  { route: "/tools/profile", title: "Profil dirigeant — outils", description: "Calibration du profil pour les outils AEGIS.", robots: "noindex, nofollow" },
  { route: "/install-android", title: "Installer AEGIS Android", description: "Installation de l'application Android AEGIS.", robots: "noindex, nofollow" },
];

export function buildNoindexPrerenderBody(
  route: string,
  title: string,
  description?: string,
): string {
  const intro =
    description ??
    `Page utilitaire AEGIS (${route}).`;
  return `<main data-seo-noindex="true"><h1>${title}</h1><p>${intro}</p></main>`;
}

export function getStaticIndexablePages(): SeoPageRecord[] {
  return [
    {
      route: "/",
      indexable: true,
      title: HOME_SEO_COPY.title,
      description: HOME_SEO_COPY.description,
      ogTitle: HOME_SEO_COPY.ogTitle,
      h1: HOME_SEO_COPY.h1,
      canonical: seoCanonical("/"),
      ogLocale: SEO_DEFAULT_LOCALE,
      ogImage: SEO_OG_IMAGE,
      prerenderBody: buildHomePrerenderBody(),
      faq: HOME_FAQ,
    },
    {
      route: "/entreprise",
      indexable: true,
      title: ENTREPRISE_SEO_COPY.title,
      description: ENTREPRISE_SEO_COPY.description,
      ogTitle: ENTREPRISE_SEO_COPY.ogTitle,
      h1: ENTREPRISE_SEO_COPY.h1,
      canonical: seoCanonical("/entreprise"),
      ogLocale: SEO_DEFAULT_LOCALE,
      ogImage: SEO_OG_IMAGE,
      prerenderBody: buildEntreprisePrerenderBody(),
    },
    {
      route: PRICING_SEO.route,
      indexable: true,
      title: PRICING_SEO.title,
      description: PRICING_SEO.description,
      ogTitle: PRICING_SEO.title,
      h1: PRICING_SEO.h1,
      canonical: seoCanonical(PRICING_SEO.route),
      ogLocale: SEO_DEFAULT_LOCALE,
      ogImage: SEO_OG_IMAGE,
      prerenderBody: PRICING_SEO.body,
    },
    {
      route: GUIDE_CEO_7D_CONDENSED_SEO.route,
      indexable: true,
      title: GUIDE_CEO_7D_CONDENSED_SEO.title,
      description: GUIDE_CEO_7D_CONDENSED_SEO.description,
      ogTitle: GUIDE_CEO_7D_CONDENSED_SEO.title,
      h1: GUIDE_CEO_7D_CONDENSED_SEO.h1,
      canonical: seoCanonical(GUIDE_CEO_7D_CONDENSED_SEO.route),
      ogLocale: SEO_DEFAULT_LOCALE,
      ogImage: SEO_OG_IMAGE,
      lastmod: "2026-12-03",
      prerenderBody: `<main><h1>${GUIDE_CEO_7D_CONDENSED_SEO.h1}</h1><p>${GUIDE_CEO_7D_CONDENSED_SEO.description}</p><p><a href="/guides/ceo-decision-fatigue-7-day-reset-condensed?download=1">Télécharger le PDF condensé</a> · <a href="/blog/7-jours-reprendre-main-arbitrages-du-soir">Article complet</a> · <a href="/tools/ceo-decision-fatigue-index/run">Calculateur fatigue CEO</a></p><p><a href="/comparatifs">Comparatifs AEGIS</a> · <a href="/guides/cout-reel-coaching-dirigeant-annuel-condensed">Guide coaching (PDF)</a> · <a href="/guides/matrice-dire-non-fondateur-condensed">Guide dire non (PDF)</a> · <a href="/guides/cout-un-mois-decision-reportee-condensed">Guide coût du report (PDF)</a></p></main>`,
    },
    {
      route: GUIDE_DELAY_1M_CONDENSED_SEO.route,
      indexable: true,
      title: GUIDE_DELAY_1M_CONDENSED_SEO.title,
      description: GUIDE_DELAY_1M_CONDENSED_SEO.description,
      ogTitle: GUIDE_DELAY_1M_CONDENSED_SEO.title,
      h1: GUIDE_DELAY_1M_CONDENSED_SEO.h1,
      canonical: seoCanonical(GUIDE_DELAY_1M_CONDENSED_SEO.route),
      ogLocale: SEO_DEFAULT_LOCALE,
      ogImage: SEO_OG_IMAGE,
      lastmod: "2026-12-03",
      prerenderBody: `<main><h1>${GUIDE_DELAY_1M_CONDENSED_SEO.h1}</h1><p>${GUIDE_DELAY_1M_CONDENSED_SEO.description}</p><p><a href="/guides/cout-un-mois-decision-reportee-condensed?download=1">Télécharger le PDF condensé</a> · <a href="/blog/cout-un-mois-decision-reportee">Article complet</a> · <a href="/tools/cost-of-delayed-decision-calculator/run">Calculateur coût du report</a></p><p><a href="/comparatifs">Comparatifs AEGIS</a> · <a href="/guides/ceo-decision-fatigue-7-day-reset-condensed">Guide fatigue CEO (PDF)</a> · <a href="/guides/cout-reel-coaching-dirigeant-annuel-condensed">Guide coaching (PDF)</a> · <a href="/guides/matrice-dire-non-fondateur-condensed">Guide dire non (PDF)</a></p></main>`,
    },
    {
      route: GUIDE_DIRE_NON_CONDENSED_SEO.route,
      indexable: true,
      title: GUIDE_DIRE_NON_CONDENSED_SEO.title,
      description: GUIDE_DIRE_NON_CONDENSED_SEO.description,
      ogTitle: GUIDE_DIRE_NON_CONDENSED_SEO.title,
      h1: GUIDE_DIRE_NON_CONDENSED_SEO.h1,
      canonical: seoCanonical(GUIDE_DIRE_NON_CONDENSED_SEO.route),
      ogLocale: SEO_DEFAULT_LOCALE,
      ogImage: SEO_OG_IMAGE,
      lastmod: "2026-12-03",
      prerenderBody: `<main><h1>${GUIDE_DIRE_NON_CONDENSED_SEO.h1}</h1><p>${GUIDE_DIRE_NON_CONDENSED_SEO.description}</p><p><a href="/guides/matrice-dire-non-fondateur-condensed?download=1">Télécharger le PDF condensé</a> · <a href="/blog/matrice-dire-non-fondateur">Article complet</a> · <a href="/tools/founder-prioritization-matrix/run">Founder Prioritization Matrix</a></p><p><a href="/comparatifs">Comparatifs AEGIS</a> · <a href="/guides/ceo-decision-fatigue-7-day-reset-condensed">Guide fatigue CEO (PDF)</a> · <a href="/guides/cout-reel-coaching-dirigeant-annuel-condensed">Guide coaching (PDF)</a> · <a href="/guides/cout-un-mois-decision-reportee-condensed">Guide coût du report (PDF)</a></p></main>`,
    },
    {
      route: GUIDE_COACHING_REEL_CONDENSED_SEO.route,
      indexable: true,
      title: GUIDE_COACHING_REEL_CONDENSED_SEO.title,
      description: GUIDE_COACHING_REEL_CONDENSED_SEO.description,
      ogTitle: GUIDE_COACHING_REEL_CONDENSED_SEO.title,
      h1: GUIDE_COACHING_REEL_CONDENSED_SEO.h1,
      canonical: seoCanonical(GUIDE_COACHING_REEL_CONDENSED_SEO.route),
      ogLocale: SEO_DEFAULT_LOCALE,
      ogImage: SEO_OG_IMAGE,
      lastmod: "2026-12-03",
      prerenderBody: `<main><h1>${GUIDE_COACHING_REEL_CONDENSED_SEO.h1}</h1><p>${GUIDE_COACHING_REEL_CONDENSED_SEO.description}</p><p><a href="/guides/cout-reel-coaching-dirigeant-annuel-condensed?download=1">Télécharger le PDF condensé</a> · <a href="/blog/cout-reel-coaching-dirigeant-annuel">Article complet</a> · <a href="/tools/executive-coaching-cost-calculator/run">Calculateur coaching</a> · <a href="/vs/executive-coaching">Coaching vs LOGOS</a></p><p><a href="/comparatifs">Comparatifs AEGIS</a> · <a href="/guides/ceo-decision-fatigue-7-day-reset-condensed">Guide fatigue CEO (PDF)</a> · <a href="/guides/matrice-dire-non-fondateur-condensed">Guide dire non (PDF)</a> · <a href="/guides/cout-un-mois-decision-reportee-condensed">Guide coût du report (PDF)</a></p></main>`,
    },
    mbtiAlternativeSeoRecord(),
  ];
}

export function buildToolsHubPageRecord(toolListHtml: string): SeoPageRecord {
  return {
    route: "/tools",
    indexable: true,
    title: TOOLS_HUB_SEO_COPY.title,
    description: TOOLS_HUB_SEO_COPY.description,
    ogTitle: TOOLS_HUB_SEO_COPY.title,
    h1: TOOLS_HUB_SEO_COPY.h1,
    canonical: seoCanonical("/tools"),
    ogLocale: SEO_DEFAULT_LOCALE,
    ogImage: SEO_OG_IMAGE,
    faq: TOOLS_HUB_FAQ,
    prerenderBody: `<main>
<h1>${TOOLS_HUB_SEO_COPY.h1}</h1>
<blockquote><p>${TOOLS_HUB_SEO_COPY.tldr}</p></blockquote>
<p>${TOOLS_HUB_SEO_COPY.intro}</p>
<p><a href="/quiz">Passer le diagnostic AEGIS</a> · <a href="/comparatifs">Comparatifs</a> · <a href="/">Accueil</a></p>
<ul>${toolListHtml}</ul>
<section><h2>Questions fréquentes</h2>
${TOOLS_HUB_FAQ.map((f) => `<h3>${f.question}</h3><p>${f.answer}</p>`).join("")}
</section>
</main>`,
  };
}

/** Prerender noindex for login-required prefixes not already in NOINDEX_STATIC_ROUTES. */
const NOINDEX_PRERENDER_SKIP = new Set<string>(["/checkout/", "/invite/"]);

export function buildLoginRequiredNoindexRecords(): SeoPageRecord[] {
  const covered = new Set(NOINDEX_STATIC_ROUTES.map((p) => p.route));
  return CRAWLER_DISALLOW_PREFIXES.filter(
    (route) => !NOINDEX_PRERENDER_SKIP.has(route) && !covered.has(route),
  ).map((route) => ({
    route,
    indexable: false,
    noindex: true,
    robots: "noindex, nofollow" as const,
    title: "Espace privé AEGIS",
    description: "Contenu réservé aux utilisateurs connectés.",
    ogTitle: "Espace privé AEGIS",
    h1: "Espace privé",
    canonical: seoCanonical(route),
    ogLocale: SEO_DEFAULT_LOCALE,
    ogImage: SEO_OG_IMAGE,
    prerenderBody: buildNoindexPrerenderBody(route, "Espace privé AEGIS"),
  }));
}

export function buildNoindexPageRecords(toolRunRoutes: string[]): SeoPageRecord[] {
  const staticPages = NOINDEX_STATIC_ROUTES.map((p) => ({
    route: p.route,
    indexable: false,
    noindex: true,
    robots: p.robots,
    title: p.title,
    description: p.description,
    ogTitle: p.title,
    h1: p.title,
    canonical: seoCanonical(p.route),
    ogLocale: SEO_DEFAULT_LOCALE,
    ogImage: SEO_OG_IMAGE,
    prerenderBody: buildNoindexPrerenderBody(p.route, p.title, p.description),
  }));
  const runPages = toolRunRoutes.map((route) => ({
    route,
    indexable: false,
    noindex: true,
    robots: "noindex, follow" as const,
    title: "Calculateur AEGIS",
    description: "Session interactive d'un outil décisionnel AEGIS.",
    ogTitle: "Calculateur AEGIS",
    h1: "Calculateur AEGIS",
    canonical: seoCanonical(route),
    ogLocale: SEO_DEFAULT_LOCALE,
    ogImage: SEO_OG_IMAGE,
    prerenderBody: buildNoindexPrerenderBody(route, "Calculateur AEGIS"),
  }));
  return [...staticPages, ...runPages];
}