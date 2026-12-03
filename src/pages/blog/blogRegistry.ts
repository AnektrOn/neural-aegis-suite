import type { BlogArticleMeta } from "./types";
import { renderCoachIaDirigeantsBody } from "./articles/coachIaDirigeants";
import { renderConflitEntreAssociesBody } from "./articles/conflitEntreAssocies";
import { renderCoutCoachingDirigeant2026Body } from "./articles/coutCoachingDirigeant2026";
import { renderReprendreMainArbitragesDuSoirBody } from "./articles/reprendreMainArbitragesDuSoir";
import { renderCoutUnMoisDecisionReporteeBody } from "./articles/coutUnMoisDecisionReportee";
import { renderMatriceDireNonFondateurBody } from "./articles/matriceDireNonFondateur";
import { renderCoutReelCoachingDirigeantAnnuelBody } from "./articles/coutReelCoachingDirigeantAnnuel";

const articles: BlogArticleMeta[] = [
  {
    id: "cout-reel-coaching-dirigeant-annuel",
    path: "/blog/cout-reel-coaching-dirigeant-annuel",
    publishedAt: "2026-12-03T20:00:00.000Z",
    readingMinutes: 14,
    category: {
      fr: "Coûts & arbitrage",
      en: "Costs & arbitration",
    },
    kicker: {
      fr: "🦅 · 7 jours · Coût réel coaching",
      en: "🦅 · 7 days · Real coaching cost",
    },
    title: {
      fr: "Auditez votre coaching dirigeant en 7 jours : calculez son coût réel (et les heures d'arbitrage couvertes)",
      en: "Audit your executive coach in 7 days: real annual cost and arbitration hours covered",
    },
    excerpt: {
      fr: "Calculez le coût réel de votre coaching dirigeant en 7 jours : audit 10 points (sessions, €/h, déplacements), run-rate 24–72 k€/an et trace décisionnelle.",
      en: "Calculate real executive coaching cost in 7 days: 10-point audit, €24–72k run-rate, and decision trace.",
    },
    seo: {
      fr: {
        title: "Coût réel coaching dirigeant : audit annuel en 7 jours",
        description:
          "Calculez le coût réel de votre coaching dirigeant en 7 jours : audit 10 points (sessions, €/h, déplacements), run-rate 24–72 k€/an et trace décisionnelle.",
      },
      en: {
        title: "Real executive coaching cost: 7-day annual audit",
        description:
          "10-point audit, hidden travel time, €24–72k run-rate, and hours of real arbitration covered vs AEGIS trace.",
      },
    },
    renderBody: renderCoutReelCoachingDirigeantAnnuelBody,
  },
  {
    id: "matrice-dire-non-fondateur",
    path: "/blog/matrice-dire-non-fondateur",
    publishedAt: "2026-12-03T16:00:00.000Z",
    readingMinutes: 14,
    category: {
      fr: "Business & opérations",
      en: "Business & operations",
    },
    kicker: {
      fr: "🦅 · 7 jours · Dire non",
      en: "🦅 · 7 days · Saying no",
    },
    title: {
      fr: "Protégez 78 % de votre bande passante en 7 jours : la matrice pour dire non sans fermer de portes",
      en: "Protect 78% of your bandwidth in 7 days: a matrix to say no without burning bridges",
    },
    excerpt: {
      fr: "Installez une matrice pour dire non en 7 jours : quota de 3 « oui »/trimestre, scripts de refus prêts à l'emploi et cas podcast et partenariat.",
      en: "Install a 7-day say-no matrix: 3 yeses per quarter, copy-paste decline scripts, podcast and partnership cases.",
    },
    seo: {
      fr: {
        title: "Dire non fondateur : matrice de priorisation en 7 jours",
        description:
          "Installez une matrice pour dire non en 7 jours : quota de 3 « oui »/trimestre, scripts de refus prêts à l'emploi et cas podcast et partenariat.",
      },
      en: {
        title: "Founder prioritization: say no in 7 days",
        description:
          "Quarterly yes quota, refusal scripts, and costed podcast/partnership cases for founders.",
      },
    },
    renderBody: renderMatriceDireNonFondateurBody,
  },
  {
    id: "cout-un-mois-decision-reportee",
    path: "/blog/cout-un-mois-decision-reportee",
    publishedAt: "2026-12-03T14:00:00.000Z",
    readingMinutes: 14,
    category: {
      fr: "Business & opérations",
      en: "Business & operations",
    },
    kicker: {
      fr: "🦅 · 7 jours · Coût du report",
      en: "🦅 · 7 days · Cost of delay",
    },
    title: {
      fr: "Chiffrez le coût d'un mois de décision reportée : reprenez le contrôle en 7 jours (sans attendre « plus de certitude »)",
      en: "Quantify one month of delayed decisions: regain control in 7 days (without waiting for “more certainty”)",
    },
    excerpt: {
      fr: "Combien coûte 1 mois d'inaction ? Chiffrez les 4 composantes du retard, posez une date butoir en 7 jours et comparez les scénarios de 1 à 3 mois.",
      en: "What does one month of inaction cost? Quantify four delay components, set a 7-day deadline, and compare 1–3 month scenarios.",
    },
    seo: {
      fr: {
        title: "Coût décision reportée dirigeant : chiffrer 1 mois d'inaction en 7 jours",
        description:
          "Combien coûte 1 mois d'inaction ? Chiffrez les 4 composantes du retard, posez une date butoir en 7 jours et comparez les scénarios de 1 à 3 mois.",
      },
      en: {
        title: "Cost of delayed executive decisions: quantify one month of inaction in 7 days",
        description:
          "What does one month of delay cost? Four components, a 7-day deadline checklist, and 1–3 month scenarios for CEOs.",
      },
    },
    renderBody: renderCoutUnMoisDecisionReporteeBody,
  },
  {
    id: "7-jours-reprendre-main-arbitrages-du-soir",
    path: "/blog/7-jours-reprendre-main-arbitrages-du-soir",
    publishedAt: "2026-12-03T10:00:00.000Z",
    readingMinutes: 14,
    category: {
      fr: "Business & opérations",
      en: "Business & operations",
    },
    kicker: {
      fr: "🦅 · 7 jours · Arbitrage",
      en: "🦅 · 7 days · Arbitration",
    },
    title: {
      fr: "7 jours pour reprendre la main sur vos arbitrages du soir (sans travailler plus)",
      en: "7 days to take back control of your evening decisions (without working longer)",
    },
    excerpt: {
      fr: "7 jours pour reprendre la main sur vos arbitrages du soir : checklist 12 points, index 55–75, registre P1–P5 et gouvernance sur 4 semaines.",
      en: "Seven days to regain control of evening arbitrations: 12-point checklist, 55–75 index, P1–P5 registry, and four-week governance.",
    },
    seo: {
      fr: {
        title: "Fatigue décisionnelle dirigeant : 7 jours pour vos arbitrages du soir",
        description:
          "7 jours pour reprendre la main sur vos arbitrages du soir : checklist 12 points, index 55–75, registre P1–P5 et gouvernance sur 4 semaines.",
      },
      en: {
        title: "Executive decision fatigue: 7 days to fix evening arbitrations",
        description:
          "Seven-day protocol for CEOs: 12 levers, 55–75 fatigue index, P1–P5 registry, and four-week trend — without working longer.",
      },
    },
    renderBody: renderReprendreMainArbitragesDuSoirBody,
  },
  {
    id: "coach-ia-dirigeants-sparring-vocal",
    path: "/blog/coach-ia-dirigeants-sparring-vocal",
    publishedAt: "2026-11-20T10:00:00.000Z",
    readingMinutes: 11,
    category: {
      fr: "Décision & leadership",
      en: "Decision & leadership",
    },
    kicker: {
      fr: "Coach IA · Arbitrage",
      en: "AI coaching · Arbitration",
    },
    title: {
      fr: "Coach IA pour dirigeants : pourquoi votre prochain sparring partner ne devrait être ni un humain à 500 €/h, ni un chatbot complaisant",
      en: "AI coach for executives: why your next sparring partner should be neither a €500/h human nor a flattering chatbot",
    },
    excerpt: {
      fr: "Coaching exécutif trop tardif, chatbots trop mielleux : l’alternative est un sparring vocal souverain (LOGOS + AEGIS) — confrontation, voix et données sanctuarisées.",
      en: "Late executive coaching and sugary chatbots leave a gap: sovereign voice sparring (LOGOS + AEGIS) — confrontation, speech, and sealed data.",
    },
    seo: {
      fr: {
        title:
          "Coach IA pour dirigeants : sparring vocal vs coaching à 500 €/h",
        description:
          "Pourquoi le coaching exécutif classique et les chatbots IA échouent face aux crises de gouvernance — et comment un coach IA vocal souverain (LOGOS + AEGIS) change l’arbitrage.",
      },
      en: {
        title: "AI coach for executives: sovereign voice sparring vs €500/h coaching",
        description:
          "Why traditional executive coaching and generic AI chatbots fail on governance crises — and how sovereign voice sparring (LOGOS + AEGIS) reframes arbitration.",
      },
    },
    renderBody: renderCoachIaDirigeantsBody,
  },
  {
    id: "conflit-associes-startup-non-dits",
    path: "/blog/conflit-associes-startup-non-dits",
    publishedAt: "2026-11-24T09:00:00.000Z",
    readingMinutes: 9,
    category: {
      fr: "Gouvernance & fondateurs",
      en: "Governance & founders",
    },
    kicker: {
      fr: "Pacte d'associés · Arbitrage",
      en: "Co-founder conflict · Arbitration",
    },
    title: {
      fr: "Conflit entre associés : pourquoi 65 % des startups meurent de leurs non-dits (et comment arbitrer avant les avocats)",
      en: "Co-founder conflict: why 65% of startups die from unspoken fractures (and how to arbitrate before lawyers)",
    },
    excerpt: {
      fr: "Dimanche 23 h, le brouillon incendiaire. Les non-dits qui nourrissent l'implosion fondatrice — et la méthode du miroir systémique avant que les honoraires ne brûlent la valeur.",
      en: "Sunday night, the angry draft. Unspoken fractures that kill founder teams — and systemic mirror arbitration before legal fees burn enterprise value.",
    },
    seo: {
      fr: {
        title: "Conflit entre associés : 65 % des startups et les non-dits",
        description:
          "Harvard / Wasserman : la fracture fondatrice tue avant le cash. Victime, marchandage, sabotage — cartographie, faits bruts et arbitrage formel avant l'avocat.",
      },
      en: {
        title: "Co-founder conflict: 65% of startups and unspoken fractures",
        description:
          "Founder-team implosion often precedes cash death. Map relations, force formal arbitration, audit your decision reflexes with AEGIS before lawyers.",
      },
    },
    renderBody: renderConflitEntreAssociesBody,
  },
  {
    id: "cout-coaching-dirigeant-2026-roi",
    path: "/blog/cout-coaching-dirigeant-2026-roi",
    publishedAt: "2026-12-01T08:00:00.000Z",
    readingMinutes: 10,
    category: {
      fr: "Coûts & arbitrage",
      en: "Costs & arbitration",
    },
    kicker: {
      fr: "Coaching exécutif · ROI",
      en: "Executive coaching · ROI",
    },
    title: {
      fr: "Combien coûte un coaching de dirigeant en 2026 ? Tarifs réels, ROI et alternatives d'arbitrage",
      en: "How much does executive coaching cost in 2026? Real rates, ROI and arbitration alternatives",
    },
    excerpt: {
      fr: "Fourchettes 2026, coût horaire effectif, piège Vistage/YPO et comparatif coaching vs exocortex — avec sources et simulateur.",
      en: "2026 ranges, effective hourly cost, peer-circle trap, coaching vs exocortex — sources and calculator.",
    },
    seo: {
      fr: {
        title: "Coût coaching dirigeant 2026 : tarifs, ROI et alternatives",
        description:
          "Combien coûte un coaching de dirigeant en 2026 ? Forfaits 18–60 k€, Vistage/YPO, asynchronisme et comparatif avec registre d'arbitrage. Calculateur inclus.",
      },
      en: {
        title: "Executive coaching cost 2026: rates, ROI, alternatives",
        description:
          "Real 2026 executive coaching costs, peer networks, async gaps, and exocortex comparison. Includes AEGIS calculator.",
      },
    },
    renderBody: renderCoutCoachingDirigeant2026Body,
  },
];

const byPath = new Map(articles.map((a) => [a.path, a]));
const byId = new Map(articles.map((a) => [a.id, a]));

export function getBlogArticleByPath(pathname: string): BlogArticleMeta | undefined {
  return byPath.get(pathname);
}

export function getBlogArticleBySlug(slug: string): BlogArticleMeta | undefined {
  return byId.get(slug);
}

export function listBlogArticles(): BlogArticleMeta[] {
  return [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function isPublicBlogPath(pathname: string): boolean {
  return pathname === "/blog" || pathname.startsWith("/blog/");
}