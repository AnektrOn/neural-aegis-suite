/**
 * Single source of truth for public SEO copy, prerender bodies, sitemap eligibility and noindex routes.
 * FR is the primary metadata language (V1: one URL, toggle EN in-app — no hreflang).
 */

import { CRAWLER_DISALLOW_PREFIXES } from "./crawlerPrivatePaths";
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
  /** Blog article metadata for BlogPosting structured data */
  blogPosting?: {
    headline: string;
    datePublished: string;
    inLanguage: string;
  };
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
<p><a href="/tools">Outils décisionnels</a> · <a href="/pricing">Tarifs</a> · <a href="/entreprise">AEGIS Entreprise</a> · <a href="/quiz">Diagnostic</a></p>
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
  "decision-bias-reframe-tool": {
    path: "/blog/conflit-associes-startup-non-dits",
    label: "Lire : conflit d'associés et non-dits",
  },
  "executive-coaching-cost-calculator": {
    path: "/blog/cout-coaching-dirigeant-2026-roi",
    label: "Lire : tarifs coaching dirigeant 2026",
  },
  "founder-prioritization-matrix": {
    path: "/blog/conflit-associes-startup-non-dits",
    label: "Lire : conflit d'associés et priorités fondateur",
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

<section>
<h2>Le problème</h2>
<p>Votre comité prend des décisions chaque semaine. Les arbitrages se multiplient, les signaux faibles se perdent, 
les non-dits s'accumulent. Les minutes capturent les conclusions, rarement les motifs, les écarts ou les angles morts.</p>
<p>Au prochain board, vous découvrez que l'organisation a dérivé — mais personne n'avait détecté le moment où 
la trajectoire s'est écartée de celle que vous aviez choisie.</p>
</section>

<section>
<h2>La solution AEGIS Entreprise</h2>
<p>AEGIS lit chaque semaine ce que l'organisation fait réellement :</p>
<ul>
<li>Registre partagé des décisions critiques du comité</li>
<li>Cartographie des motifs récurrents et des écarts de trajectoire</li>
<li>Détection des angles morts avant qu'ils deviennent des crises</li>
<li>Synthèses hebdomadaires pour le comité de direction</li>
<li>Vision unifiée pour 5 à 20 membres du COMEX</li>
</ul>
</section>

<section>
<h2>Pour qui</h2>
<p>Comités de direction, comités exécutifs (COMEX), équipes de pilotage stratégique et boards de startups 
en croissance rapide. Idéal pour les organisations où les décisions critiques sont prises collectivement 
mais où la lisibilité des arbitrages et la détection des dérives restent difficiles.</p>
</section>

<section>
<h2>Tarifs Entreprise</h2>
<p>Déploiement : 5 000 € HT (installation, formation, intégration).</p>
<p>Abonnement : à partir de 20 € HT par utilisateur et par mois (plateforme seule).</p>
<p>Option LOGOS vocal : 80 € HT par utilisateur et par mois (sparring vocal 24/7 pour chaque membre du comité).</p>
<p>Engagement minimum : 5 utilisateurs. Facturation annuelle recommandée.</p>
</section>

<section>
<h2>Demander une démonstration</h2>
<p>Contactez-nous pour découvrir comment AEGIS peut rendre visible ce que votre comité décide réellement, 
avant que le board ne découvre les écarts.</p>
<p><a href="mailto:contact@protocolenomos.com">contact@protocolenomos.com</a></p>
</section>

<p><a href="/">Offre individuelle</a> · <a href="/pricing">Tarifs</a> · <a href="/tools">Outils gratuits</a></p>
</main>`;
}

export const PRICING_SEO = {
  route: "/pricing",
  title: "Forfaits AEGIS — Tarifs Solo, LOGOS et Fondateurs",
  description:
    "Tarifs AEGIS : Solo à 35 € HT/mois, Solo + LOGOS à 130 € HT/mois, offre Fondateurs à 350 € HT à vie (20 places). Paiement sécurisé par Stripe.",
  h1: "Forfaits AEGIS",
} as const;

function buildPricingPrerenderBody(): string {
  return `<main>
<h1>Forfaits AEGIS</h1>
<p>Choisissez votre accès à la suite décisionnelle AEGIS. Tarifs HT, TVA calculée au paiement selon votre pays (Stripe Tax).</p>

<section>
<h2>Initiation — Gratuit</h2>
<p>Accès découverte : questionnaire de 30 questions et profil parmi 16 archétypes.</p>
<p><a href="/quiz">Faire le questionnaire</a></p>
</section>

<section>
<h2>AEGIS Solo — 35 € HT / mois</h2>
<p>Plateforme décisionnelle complète pour dirigeants et fondateurs :</p>
<ul>
<li>Bilan d'onboarding archétypal inclus</li>
<li>Dashboard de pilotage</li>
<li>People Board 3D</li>
<li>Registre des décisions</li>
<li>12 toolbox items par semaine</li>
<li>12 cartes Pulse actives</li>
<li>50 interactions RAG / semaine (minimum)</li>
</ul>
</section>

<section>
<h2>AEGIS + LOGOS Solo — 130 € HT / mois</h2>
<p>Plateforme complète + sparring vocal 24/7 :</p>
<ul>
<li>Tout AEGIS Solo</li>
<li>Agent vocal IA LOGOS intégré</li>
<li>Débriefing oral et préparation vocale</li>
<li>Connexion Vault et historique décisionnel</li>
<li>24 toolbox items par semaine (×2 Solo)</li>
<li>24 cartes Pulse actives (×2 Solo)</li>
<li>50 interactions RAG / semaine (minimum)</li>
</ul>
</section>

<section>
<h2>Membres Fondateurs — 350 € HT (paiement unique)</h2>
<p>Accès à vie à AEGIS Solo — 20 places disponibles :</p>
<ul>
<li>Accès à vie à AEGIS Solo</li>
<li>Rapport d'onboarding inclus</li>
<li>Mises à jour majeures incluses</li>
<li>Équivalent ~10 mois d'abonnement</li>
<li>12 toolbox items par semaine</li>
<li>12 cartes Pulse actives</li>
<li>50 interactions RAG / semaine (minimum)</li>
</ul>
<p>Garantie sérénité 30 jours. LOGOS en option (abonnement séparé).</p>
</section>

<section>
<h2>Entreprise — COMEX & comités de pilotage</h2>
<p>5 000 € HT déploiement · dès 20 € HT / utilisateur / mois (80 € avec LOGOS vocal).</p>
<p><a href="mailto:contact@protocolenomos.com">Demander un accès entreprise</a></p>
</section>

<p><a href="/">Retour à l'accueil</a> · <a href="/tools">Outils gratuits</a></p>
</main>`;
}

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
  { route: "/quiz", title: "Questionnaire AEGIS", description: "Diagnostic gratuit — 30 questions sur la façon dont vous décidez.", robots: "noindex, follow" },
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

export function buildNoindexPrerenderBody(route: string, title: string): string {
  return `<main data-seo-noindex="true"><h1>${title}</h1><p>Page utilitaire AEGIS (${route}).</p></main>`;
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
      prerenderBody: buildPricingPrerenderBody(),
    },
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
<p><a href="/quiz">Passer le diagnostic AEGIS</a> · <a href="/">Accueil</a></p>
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
    prerenderBody: buildNoindexPrerenderBody(p.route, p.title),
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