import type { ComparativePageMeta } from "./types";
import { COMPARATIVES_HUB_SEO } from "./comparativeHubCopy";

export const comparativePageCatalog: Omit<ComparativePageMeta, "renderBody">[] = [
  {
    id: "rewind-limitless",
    path: "/alternatives/rewind-limitless",
    format: "alternative",
    priority: "P0",
    publishedAt: "2026-12-03T18:00:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "rewind ai alternative",
      en: "rewind ai alternative",
    },
    title: {
      fr: "Au-delà de l'enregistrement passif : alternative souveraine à Rewind & Limitless",
      en: "Beyond passive lifelogging: sovereign alternative to Rewind & Limitless",
    },
    excerpt: {
      fr: "Fatigué de la capture cloud passive et des risques de confidentialité ? Comment AEGIS transforme mémoire et voix en décisions souveraines.",
      en: "Tired of passive cloud capture and confidentiality risk? How AEGIS turns memory and voice into sovereign decisions.",
    },
    takeaways: {
      fr: [
        "Rewind/Limitless : excellent pour archiver, insuffisant pour arbitrer sous pression.",
        "Risque gouvernance : secrets d'affaires sur cloud mutualisé.",
        "AEGIS : Vault souverain + LOGOS + registre d'arbitrages.",
      ],
      en: [
        "Rewind/Limitless: great archives, weak under-pressure arbitration.",
        "Governance risk: trade secrets on shared cloud.",
        "AEGIS: sovereign vault + LOGOS + arbitration registry.",
      ],
    },
    seo: {
      fr: {
        title: "Alternative Souveraine à Rewind & Limitless AI : l'exocortex privé dirigeant",
        description:
          "Fatigué de la capture cloud passive et des risques de confidentialité ? Découvrez comment AEGIS transforme la mémoire orale et textuelle en décisions souveraines sur serveur dédié.",
      },
      en: {
        title: "Sovereign alternative to Rewind & Limitless AI for executives",
        description:
          "Passive lifelogging vs sovereign executive memory: confidentiality, arbitration registry, and LOGOS voice sparring.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · arbitrage dirigeant",
        en: "Weighted score · executive fit",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 9.1,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: "Limitless",
          shortLabel: "Li",
          score: 6.7,
          iconBg: "#2d3748",
        },
        {
          name: "Rewind",
          shortLabel: "Rw",
          score: 6.0,
          iconBg: "#374151",
        },
        {
          name: "Granola",
          shortLabel: "Gr",
          score: 5.8,
          iconBg: "#3f3f46",
        },
        {
          name: "Notion AI",
          shortLabel: "N",
          score: 5.2,
          iconBg: "#404040",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : souveraineté, lift décisionnel sous stress, coût caché d'exploitation (déc. 2026).",
        en: "We are one of the vendors scored. Weights: sovereignty, decision lift under stress, hidden ops cost (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/cloud-ai-privacy-risk-checker/run",
      label: {
        fr: "Diagnostic risque IA cloud",
        en: "Cloud AI privacy checker",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "Au-delà de la capture passive" },
        { id: "paysage", label: "Rewind → Limitless → Meta" },
        { id: "marche", label: "Panorama alternatives" },
        { id: "comparison", label: "Tableau de confrontation" },
        { id: "angles-morts", label: "Angles morts structurels" },
        { id: "gouvernance", label: "Gouvernance & consentement" },
        { id: "quand-utiliser", label: "Quand garder / basculer" },
        { id: "migration", label: "Migration pragmatique" },
        { id: "sources", label: "Sources" },
      ],
      en: [
        { id: "accroche", label: "Beyond passive recording" },
        { id: "paysage", label: "Rewind → Limitless → Meta" },
        { id: "marche", label: "Memory-tool panorama" },
        { id: "comparison", label: "Comparison table" },
        { id: "angles-morts", label: "Structural blind spots" },
        { id: "gouvernance", label: "Governance & consent" },
        { id: "quand-utiliser", label: "When to keep / switch" },
        { id: "migration", label: "Pragmatic migration" },
        { id: "sources", label: "Sources" },
      ],
    },
    faq: {
      fr: [
        {
          question: "Puis-je encore utiliser Limitless pour des notes personnelles ?",
          answer:
            "Oui pour du non stratégique. Dès qu'un échange engage secrets d'affaires ou arbitrages C-Level, AEGIS reste le périmètre souverain.",
        },
        {
          question: "AEGIS enregistre-t-il mon écran en continu ?",
          answer:
            "Non. AEGIS structure mémoire, relations et arbitrages — pas un lifelogging omniscient. LOGOS s'active quand vous choisissez de confronter un angle mort.",
        },
        {
          question: "Mes données entraînent-elles un modèle public ?",
          answer:
            "Non — Vault individuel, zéro rétention sur modèles grand public, architecture documentée pour dirigeants.",
        },
        {
          question: "Limitless est racheté par Meta : que faire en UE ?",
          answer:
            "Exportez vos données avant extinction régionale si vous étiez concerné fin 2025 ; pour tout arbitrage ComEx futur, isolez le périmètre souverain et documentez les sous-traitants IA.",
        },
      ],
      en: [
        {
          question: "Can I keep using Limitless for personal notes?",
          answer:
            "Yes for non-strategic content. For trade secrets and C-level calls, use AEGIS sovereign scope.",
        },
        {
          question: "Does AEGIS record my screen 24/7?",
          answer: "No. It structures memory, people, and arbitrations — not omniscient lifelogging.",
        },
        {
          question: "Do my data train public models?",
          answer: "No — individual vault, zero retention on public LLM training.",
        },
        {
          question: "Limitless was acquired by Meta — what should EU users do?",
          answer:
            "Export before regional sunset if you were affected in late 2025; for future board calls, isolate sovereign scope and document AI subprocessors.",
        },
      ],
    },
  },
  {
    id: "executive-coaching",
    path: "/vs/executive-coaching",
    format: "vs",
    priority: "P0",
    publishedAt: "2026-12-03T18:05:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "coaching de dirigeant vs ia",
      en: "executive coaching vs ai",
    },
    title: {
      fr: "Coaching exécutif vs LOGOS : le sparring décisionnel souverain 24/7",
      en: "Executive coaching vs LOGOS: sovereign 24/7 decision sparring",
    },
    excerpt: {
      fr: "Pourquoi payer 28 000 €/an pour des séances bimensuelles ? LOGOS et AEGIS : confrontation socratique dès 110 €/mois.",
      en: "Why pay €28k/year for biweekly sessions? LOGOS and AEGIS from €110/month with instant socratic sparring.",
    },
    takeaways: {
      fr: [
        "Coaching humain : latence J+7–15, complaisance possible.",
        "LOGOS : vocal immédiat, zéro flagornerie, registre d'arbitrages.",
        "ROI 10×–14× vs budget coaching / Vistage.",
      ],
      en: [
        "Human coaching: 7–15 day latency, politeness bias.",
        "LOGOS: instant voice, no flattery, arbitration registry.",
        "10–14× ROI vs coaching / peer-circle fees.",
      ],
    },
    seo: {
      fr: {
        title: "Coaching Exécutif vs LOGOS : Sparring Partner Décisionnel Souverain 24/7",
        description:
          "Pourquoi payer 28 000 €/an pour des séances bimensuelles confortables ? Découvrez comment LOGOS et AEGIS offrent une confrontation socratique instantanée dès 110 €/mois.",
      },
      en: {
        title: "Executive coaching vs LOGOS: 24/7 sovereign sparring",
        description:
          "Compare coaching latency, cost, and politeness bias with LOGOS voice sparring and the AEGIS cockpit.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · arbitrage sous stress",
        en: "Weighted score · crisis readiness",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 9.0,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: { fr: "Coaching exécutif", en: "Executive coaching" },
          shortLabel: "Co",
          score: 6.5,
          iconBg: "#3d4f5f",
        },
        {
          name: "Vistage / YPO",
          shortLabel: "Vi",
          score: 6.2,
          iconBg: "#374151",
        },
        {
          name: "ChatGPT / Claude",
          shortLabel: "AI",
          score: 4.8,
          iconBg: "#404040",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : latence, posture (sans complaisance), coût annuel, livrable gouvernance (déc. 2026).",
        en: "We are one of the vendors scored. Weights: latency, no-flattery posture, annual cost, governance deliverable (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/executive-coaching-cost-calculator/run",
      label: {
        fr: "Calculateur coût coaching",
        en: "Executive coaching cost calculator",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "Ni 500 €/h ni chatbot" },
        { id: "peers", label: "Coach vs cercles de pairs" },
        { id: "logos-paradigme", label: "Paradigme LOGOS" },
        { id: "comparison", label: "Tableau de confrontation" },
        { id: "scenarios", label: "Trois scénarios" },
        { id: "hybride", label: "Modèle hybride" },
        { id: "preuve-roi", label: "Preuve de remplacement" },
        { id: "tableau-coaching", label: "Coach vs chatbot vs LOGOS" },
      ],
      en: [
        { id: "accroche", label: "Neither €500/h nor chatbot" },
        { id: "peers", label: "Coach vs peer circles" },
        { id: "logos-paradigme", label: "LOGOS paradigm" },
        { id: "comparison", label: "Comparison table" },
        { id: "scenarios", label: "Three scenarios" },
        { id: "hybride", label: "Hybrid model" },
        { id: "preuve-roi", label: "Replacement proof" },
        { id: "tableau-coaching", label: "Coach vs chatbot vs LOGOS" },
      ],
    },
    faq: {
      fr: [
        {
          question: "En quoi LOGOS diffère-t-il d'un coach exécutif humain ?",
          answer:
            "Un coach intervient par séances à 350–1 500 €/h avec latence d'agenda. LOGOS est disponible 24/7 à la voix, sans complaisance, et consigne vos arbitrages dans un registre sécurisé.",
        },
        {
          question: "LOGOS remplace-t-il un thérapeute ou un avocat ?",
          answer:
            "Non. LOGOS est une aide à l'arbitrage sous stress pour dirigeants — pas un soin ni un conseil juridique.",
        },
        {
          question: "Mes secrets d'affaires sont-ils protégés ?",
          answer:
            "Oui — Vault chiffré individuel, zéro rétention sur modèles publics, contrairement aux chatbots cloud grand public.",
        },
      ],
      en: [
        {
          question: "How is LOGOS different from a human executive coach?",
          answer:
            "Coaches bill €350–1,500/h on a calendar. LOGOS is 24/7 voice sparring with no flattery and a secure arbitration log.",
        },
        {
          question: "Does LOGOS replace therapy or legal counsel?",
          answer: "No. It supports high-stakes executive arbitration, not clinical or legal advice.",
        },
        {
          question: "Are trade secrets protected?",
          answer: "Yes — individual encrypted vault, zero retention on public models.",
        },
      ],
    },
  },
  {
    id: "vistage-ypo",
    path: "/alternatives/vistage-ypo",
    format: "alternative",
    priority: "P1",
    publishedAt: "2026-12-03T20:00:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "vistage alternative",
      en: "vistage alternative peer ceo group",
    },
    title: {
      fr: "Au-delà des cercles de pairs : alternative Vistage, YPO et arbitrage confidentiel",
      en: "Beyond peer circles: Vistage & YPO alternative for confidential arbitration",
    },
    excerpt: {
      fr: "Vistage et YPO offrent confrontation et réseau — mais latence mensuelle, coût réel 55–120 k€/an et audience limitée sur les dossiers sensibles. Complétez avec un registre souverain.",
      en: "Vistage and YPO excel at peers and network — monthly latency, €55–120k all-in, and no room for the most sensitive calls. Add a sovereign arbitration registry.",
    },
    takeaways: {
      fr: [
        "Cotisation publiée Benelux ~17–18 k€/an HT ; US souvent ~16,5 k$/an (devis requis).",
        "Coût réel : journées CEO + déplacements — souvent le double du prix affiché.",
        "AEGIS : arbitrage confidentiel 24/7 entre deux réunions de pairs.",
      ],
      en: [
        "Benelux CEO dues ~€17–18k/yr ex VAT; US often ~$16.5k (written quote required).",
        "True cost: CEO days + travel — often 2× the membership line.",
        "AEGIS: confidential 24/7 arbitration between peer sessions.",
      ],
    },
    seo: {
      fr: {
        title: "Alternative Vistage & YPO : pairs vs registre d'arbitrage souverain AEGIS",
        description:
          "Fatigué du coût réel Vistage/YPO et de la latence mensuelle ? Comparez cercles de pairs, Chatham House et cockpit AEGIS + LOGOS pour arbitrages confidentiels.",
      },
      en: {
        title: "Vistage & YPO alternative: peer circles vs AEGIS sovereign registry",
        description:
          "Compare Vistage/YPO membership, hidden CEO time cost, and AEGIS + LOGOS for confidential between-meeting arbitration.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · arbitrage confidentiel",
        en: "Weighted score · confidential arbitration",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 8.8,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: "Vistage",
          shortLabel: "Vi",
          score: 7.0,
          iconBg: "#2f4a5c",
        },
        {
          name: "YPO",
          shortLabel: "YPO",
          score: 6.6,
          iconBg: "#374151",
        },
        {
          name: "EO",
          shortLabel: "EO",
          score: 6.3,
          iconBg: "#3f3f46",
        },
        {
          name: "CJD / APM",
          shortLabel: "Fr",
          score: 6.0,
          iconBg: "#404040",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : confidentialité arbitrage, latence, coût total CEO, livrable gouvernance (déc. 2026).",
        en: "We are one of the vendors scored. Weights: arbitration confidentiality, latency, CEO all-in cost, governance output (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/peer-network-roi-calculator/run",
      label: {
        fr: "Calculateur ROI cercles de pairs",
        en: "Peer network ROI calculator",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "Au-delà de Vistage & YPO" },
        { id: "paysage", label: "Structure du modèle 2026" },
        { id: "limites", label: "Limites des pairs" },
        { id: "comparison", label: "Tableau de confrontation" },
        { id: "complement", label: "Pairs + AEGIS" },
        { id: "cas", label: "Trois profils" },
        { id: "migration", label: "Checklist avant adhésion" },
      ],
      en: [
        { id: "accroche", label: "Beyond Vistage & YPO" },
        { id: "paysage", label: "2026 model structure" },
        { id: "limites", label: "Peer limits" },
        { id: "comparison", label: "Comparison table" },
        { id: "complement", label: "Peers + AEGIS" },
        { id: "cas", label: "Three profiles" },
        { id: "migration", label: "Before joining checklist" },
      ],
    },
    faq: {
      fr: [
        {
          question: "AEGIS remplace-t-il Vistage ou YPO ?",
          answer:
            "Non pour le réseau et la confrontation collective. Oui pour l'arbitrage confidentiel que vous ne partagerez jamais en plénière — entre deux sessions de pairs.",
        },
        {
          question: "Combien coûte Vistage en France en 2026 ?",
          answer:
            "Pas d'implantation Vistage confirmée publiquement en France ; Benelux publie ~17–18 k€/an HT CEO + inscription. Demandez un devis écrit pour votre pays.",
        },
        {
          question: "Chatham House suffit-elle pour les litiges d'associés ?",
          answer:
            "La règle protège la diffusion externe, pas votre confort à exposer un conflit devant 15 pairs. Les dossiers M&A, RH et famille méritent un périmètre sans audience.",
        },
        {
          question: "Comment chiffrer le coût réel des pairs ?",
          answer:
            "Utilisez le calculateur ROI cercles de pairs : cotisation + trajets + préparation + valeur horaire CEO sur 12 journées annuelles.",
        },
      ],
      en: [
        {
          question: "Does AEGIS replace Vistage or YPO?",
          answer:
            "Not for network and peer confrontation. Yes for confidential arbitration you will never bring to a monthly peer day.",
        },
        {
          question: "What does Vistage cost?",
          answer:
            "US pricing is often quote-only (~$16.5k/yr cited by third parties). Netherlands publishes ~€1.35–1.4k/month ex VAT for the CEO programme in 2026.",
        },
        {
          question: "Is Chatham House enough for co-founder disputes?",
          answer:
            "It protects external disclosure, not your comfort airing a conflict before 15 peers. M&A, HR and family dossiers need a scope without an audience.",
        },
        {
          question: "How do I model all-in peer cost?",
          answer: "Use the peer network ROI calculator for dues, travel, prep, and CEO day rates.",
        },
      ],
    },
  },
  {
    id: "notion-second-brain",
    path: "/vs/notion-second-brain",
    format: "vs",
    priority: "P1",
    publishedAt: "2026-12-03T20:10:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "notion second brain",
      en: "notion second brain alternative",
    },
    title: {
      fr: "Notion second brain vs registre d'arbitrage AEGIS",
      en: "Notion second brain vs AEGIS decision registry",
    },
    excerpt: {
      fr: "Notion capture tout — mais le dirigeant étouffe dans le cimetière de notes. AEGIS privilégie verdicts datés, People Board et sparring LOGOS.",
      en: "Notion captures everything — executives drown in note graveyards. AEGIS favors dated verdicts, People Board, and LOGOS sparring.",
    },
    takeaways: {
      fr: [
        "Symptôme : capture facile, retrieval quasi impossible sous stress.",
        "Coût caché : 2–4 h/semaine de curation sans levier décisionnel.",
        "AEGIS : registre P1–P5 + LOGOS vocal entre les réunions.",
      ],
      en: [
        "Symptom: easy capture, poor retrieval under stress.",
        "Hidden cost: 2–4h/week curating without decision lift.",
        "AEGIS: P1–P5 registry + voice LOGOS between meetings.",
      ],
    },
    seo: {
      fr: {
        title: "Notion Second Brain vs AEGIS : PKM vs exocortex décisionnel dirigeant",
        description:
          "Votre workspace Notion grossit mais vos arbitrages stagnent ? Comparez second brain, Notion AI et cockpit AEGIS pour trancher sous pression.",
      },
      en: {
        title: "Notion second brain vs AEGIS for executives",
        description:
          "Compare Notion PKM, Notion AI, and AEGIS arbitration registry when capture outruns decision quality.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · décision sous pression",
        en: "Weighted score · pressure decisions",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 8.9,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: "Notion + AI",
          shortLabel: "No",
          score: 6.4,
          iconBg: "#2d2d2d",
        },
        {
          name: "Obsidian",
          shortLabel: "Ob",
          score: 6.1,
          iconBg: "#3f3f46",
        },
        {
          name: "Reflect",
          shortLabel: "Re",
          score: 5.7,
          iconBg: "#374151",
        },
        {
          name: "Apple Notes",
          shortLabel: "",
          score: 4.5,
          iconBg: "#404040",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : retrieval sous stress, gouvernance ComEx, coût maintenance, livrable t+90 (déc. 2026).",
        en: "We are one of the vendors scored. Weights: stress retrieval, exec confidentiality, maintenance cost, t+90 deliverable (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/second-brain-waste-audit/run",
      label: {
        fr: "Audit gaspillage second brain",
        en: "Second brain waste audit",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "PKM vs arbitrage" },
        { id: "symptomes", label: "Symptômes Notion" },
        { id: "limites-enterprise", label: "Limites à l'échelle" },
        { id: "comparison", label: "Tableau de confrontation" },
        { id: "notion-utile", label: "Quand garder Notion" },
        { id: "architecture", label: "Architecture AEGIS" },
        { id: "migration", label: "Migration sans big-bang" },
        { id: "comparatif-pkm", label: "Panorama PKM 2026" },
      ],
      en: [
        { id: "accroche", label: "PKM vs arbitration" },
        { id: "symptomes", label: "Notion symptoms" },
        { id: "limites-enterprise", label: "Scale limits" },
        { id: "comparison", label: "Comparison table" },
        { id: "notion-utile", label: "When to keep Notion" },
        { id: "architecture", label: "AEGIS architecture" },
        { id: "migration", label: "Migration without big-bang" },
        { id: "comparatif-pkm", label: "PKM panorama 2026" },
      ],
    },
    faq: {
      fr: [
        {
          question: "Dois-je quitter Notion pour utiliser AEGIS ?",
          answer:
            "Non. Gardez Notion pour playbooks collaboratifs ; utilisez AEGIS pour arbitrages C-Level, People Board et relectures t+30/t+90.",
        },
        {
          question: "Notion AI remplace-t-il LOGOS ?",
          answer:
            "Notion AI accélère la saisie et la synthèse sur un corpus déjà classé. LOGOS confronte votre angle mort à la voix quand la décision est chaude.",
        },
        {
          question: "Comment savoir si mon second brain est un gaspillage ?",
          answer:
            "Passez l'audit waste : si moins de 30 % des notes sont relues en 90 jours, vous payez surtout du stockage cognitif.",
        },
        {
          question: "Obsidian est-il mieux pour un dirigeant ?",
          answer:
            "Obsidian gagne en souveraineté locale, mais sans registre P1–P5 imposé vous retombez dans la même taxe de classement.",
        },
      ],
      en: [
        {
          question: "Should I leave Notion for AEGIS?",
          answer:
            "No. Keep Notion for team playbooks; use AEGIS for C-level arbitrations and People Board.",
        },
        {
          question: "Does Notion AI replace LOGOS?",
          answer:
            "Notion AI speeds writing on organized notes. LOGOS spars voice-on when the decision is hot.",
        },
        {
          question: "How do I measure second-brain waste?",
          answer: "Run the second brain waste audit — under 30% notes reread in 90 days is a red flag.",
        },
        {
          question: "Is Obsidian better for a CEO?",
          answer:
            "Obsidian wins on local sovereignty, but without an enforced P1–P5 registry you pay the same classification tax.",
        },
      ],
    },
  },
  {
    id: "co-founder-dispute-resolution",
    path: "/solutions/co-founder-dispute-resolution",
    format: "solution",
    priority: "P2",
    publishedAt: "2026-12-03T22:00:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "conflit associés arbitrage",
      en: "co-founder dispute resolution",
    },
    title: {
      fr: "Conflit entre associés : résolution avant l'avocat (protocole P1–P5 + LOGOS)",
      en: "Co-founder dispute resolution before lawyers (P1–P5 + LOGOS protocol)",
    },
    excerpt: {
      fr: "Dimanche 23 h, le brouillon incendiaire. Cartographie People Board, faits bruts et verdict consigné — pas une guerre d'honoraires.",
      en: "Sunday night, the angry draft. People Board map, raw facts, dated verdict — not a billing war.",
    },
    takeaways: {
      fr: [
        "~65 % des fractures fondateur évitables avant cash-out.",
        "Avocat = position ; AEGIS = mandat arbitré pré-procès.",
        "Checklist sans envoyer le mail à minuit.",
      ],
      en: [
        "~65% of founder fractures precede cash death.",
        "Lawyers defend positions; AEGIS arbitrates mandates pre-lawsuit.",
        "Checklist without sending the midnight email.",
      ],
    },
    seo: {
      fr: {
        title: "Conflit associés : résolution & arbitrage avant avocat (guide 2026)",
        description:
          "Co-founder dispute resolution pour dirigeants : protocole 72 h, People Board, LOGOS vocal, registre P1–P5 avant honoraires et perte de valeur.",
      },
      en: {
        title: "Co-founder dispute resolution before lawyers (2026 guide)",
        description:
          "Founder conflict protocol: People Board, voice LOGOS, P1–P5 registry before legal fees burn enterprise value.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · préservation valeur",
        en: "Weighted score · value preservation",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 9.2,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: { fr: "Médiation pros", en: "Professional mediation" },
          shortLabel: "Md",
          score: 7.8,
          iconBg: "#3d4f5f",
        },
        {
          name: { fr: "Coach exécutif", en: "Executive coach" },
          shortLabel: "Co",
          score: 5.9,
          iconBg: "#374151",
        },
        {
          name: { fr: "Pairs Vistage/YPO", en: "Vistage / YPO peers" },
          shortLabel: "Vi",
          score: 4.5,
          iconBg: "#404040",
        },
        {
          name: { fr: "Avocat (précoce)", en: "Lawyer (early)" },
          shortLabel: "Av",
          score: 6.0,
          iconBg: "#2d3748",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : vitesse pré-procès, dépersonnalisation, coût évité, livrable revue (déc. 2026).",
        en: "We are one of the vendors scored. Weights: pre-lawsuit speed, depersonalization, avoided cost, review deliverable (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/founder-prioritization-matrix/run",
      label: {
        fr: "Matrice P1–P5 fondateur",
        en: "Founder prioritization matrix",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "Avant l'avocat" },
        { id: "echec", label: "Échecs classiques" },
        { id: "protocole", label: "Protocole AEGIS" },
        { id: "comparison", label: "Tableau de confrontation" },
        { id: "cas", label: "Scénarios" },
        { id: "checklist", label: "Checklist dimanche" },
        { id: "liens", label: "Ressources" },
      ],
      en: [
        { id: "accroche", label: "Before lawyers" },
        { id: "echec", label: "Classic failures" },
        { id: "protocole", label: "AEGIS protocol" },
        { id: "comparison", label: "Comparison table" },
        { id: "cas", label: "Scenarios" },
        { id: "checklist", label: "Sunday checklist" },
        { id: "liens", label: "Resources" },
      ],
    },
    faq: {
      fr: [
        {
          question: "AEGIS remplace-t-il un avocat en conflit d'associés ?",
          answer:
            "Non. Il structure l'arbitrage de mandat et les faits avant engagement juridique — pour réduire polarisation et honoraires inutiles.",
        },
        {
          question: "Puis-je utiliser LOGOS avec mon associé présent ?",
          answer:
            "LOGOS est d'abord un miroir individuel. Le verdict partagé vient après dépersonnalisation — pas en séance commune sous ego.",
        },
        {
          question: "Que faire si une clause de sortie est déjà déclenchée ?",
          answer:
            "Stoppez l'email émotionnel, consignez trois faits bruts, ouvrez un P1 avec revue t+30, puis seulement médiation ou avocat avec dossier factuel.",
        },
        {
          question: "Où lire l'analyse longue sur les non-dits fondateur ?",
          answer:
            "Article blog conflit entre associés — 65 % des fractures et archétypes Victime / Marchandage / Sabotage.",
        },
      ],
      en: [
        {
          question: "Does AEGIS replace a lawyer?",
          answer: "No — it structures pre-legal arbitration and facts before counsel.",
        },
        {
          question: "Can I use LOGOS with my co-founder in the room?",
          answer:
            "LOGOS is an individual mirror first. A shared verdict comes after depersonalization — not a joint session under ego pressure.",
        },
        {
          question: "What if a buy-sell clause is already triggered?",
          answer: "Freeze the emotional email, log three raw facts, open P1 with t+30 review, then escalate formally.",
        },
        {
          question: "Where is the long read on founder non-say?",
          answer:
            "Blog: co-founder conflict — 65% fracture patterns and Victim / Bargaining / Sabotage archetypes.",
        },
      ],
    },
  },
  {
    id: "best-pkm-second-brain",
    path: "/comparatif/best-pkm-second-brain",
    format: "roundup",
    priority: "P2",
    publishedAt: "2026-12-03T22:15:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "meilleur second brain 2026",
      en: "best pkm second brain 2026",
    },
    title: {
      fr: "Best PKM & second brain 2026 : classement honnête pour dirigeants",
      en: "Best PKM & second brain 2026: honest ranking for executives",
    },
    excerpt: {
      fr: "Notion, Obsidian, Mem, Reflect ou AEGIS ? Nous classons les stacks sur retrieval sous stress, gouvernance ComEx et coût cognitif — pas sur les templates.",
      en: "Notion, Obsidian, Mem, Reflect, or AEGIS? Ranked by stress retrieval, exec confidentiality, and cognitive tax — not templates.",
    },
    takeaways: {
      fr: [
        "Notion = collaboration ; Obsidian = local — aucun ne impose des verdicts datés.",
        "Stack hybride : wiki équipe + registre arbitrage CEO.",
        "Waste audit avant d'ajouter un 7ᵉ outil.",
      ],
      en: [
        "Notion = collaboration; Obsidian = local — neither enforces dated verdicts.",
        "Hybrid stack: team wiki + CEO arbitration registry.",
        "Run waste audit before a 7th tool.",
      ],
    },
    seo: {
      fr: {
        title: "Best PKM second brain 2026 : Notion, Obsidian, Mem vs registre AEGIS",
        description:
          "Comparatif 2026 des meilleurs second brain et PKM pour CEOs : notes pondérées, anti-patterns, stack hybride Notion + AEGIS.",
      },
      en: {
        title: "Best PKM second brain 2026 for executives",
        description:
          "Rank Notion, Obsidian, Mem, Reflect vs AEGIS decision registry for stressed executive retrieval.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · décision sous stress",
        en: "Weighted score · stress decisions",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 8.7,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: "Notion + AI",
          shortLabel: "No",
          score: 6.4,
          iconBg: "#2d2d2d",
        },
        {
          name: "Obsidian",
          shortLabel: "Ob",
          score: 6.1,
          iconBg: "#3f3f46",
        },
        {
          name: "Mem",
          shortLabel: "Me",
          score: 5.9,
          iconBg: "#374151",
        },
        {
          name: "Reflect",
          shortLabel: "Re",
          score: 5.7,
          iconBg: "#404040",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : retrieval sous 60 s, gouvernance, maintenance CEO, revue t+90 (déc. 2026).",
        en: "We are one of the vendors scored. Weights: sub-60s retrieval, governance, CEO maintenance, t+90 review (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/second-brain-waste-audit/run",
      label: {
        fr: "Audit gaspillage second brain",
        en: "Second brain waste audit",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "Classement 2026" },
        { id: "critères", label: "Grille de notation" },
        { id: "comparison", label: "Synthèse AEGIS vs PKM" },
        { id: "notion", label: "Notion" },
        { id: "obsidian", label: "Obsidian" },
        { id: "mem-reflect", label: "Mem & Reflect" },
        { id: "stack", label: "Stack hybride" },
        { id: "anti-patterns", label: "Anti-patterns" },
        { id: "achat", label: "Choisir en 15 min" },
      ],
      en: [
        { id: "accroche", label: "2026 ranking" },
        { id: "critères", label: "Scoring grid" },
        { id: "comparison", label: "AEGIS vs PKM summary" },
        { id: "notion", label: "Notion" },
        { id: "obsidian", label: "Obsidian" },
        { id: "mem-reflect", label: "Mem & Reflect" },
        { id: "stack", label: "Hybrid stack" },
        { id: "anti-patterns", label: "Anti-patterns" },
        { id: "achat", label: "Choose in 15 min" },
      ],
    },
    faq: {
      fr: [
        {
          question: "Quel est le meilleur second brain en 2026 ?",
          answer:
            "Pour une équipe : Notion reste fort en wiki. Pour un CEO qui doit trancher : AEGIS + LOGOS sur registre P1–P5 — le PKM seul ne suffit pas.",
        },
        {
          question: "Obsidian ou Notion pour un fondateur ?",
          answer:
            "Obsidian si souveraineté locale ; Notion si documentation partagée. Les deux demandent discipline — sans verdict daté, le coût cognitif reste élevé.",
        },
        {
          question: "Notion AI suffit-il comme coach décisionnel ?",
          answer:
            "Il synthétise des notes existantes. Il ne confronte pas votre angle mort ni ne gère People Board et revues t+30.",
        },
        {
          question: "Comment éviter l'empilement d'outils PKM ?",
          answer:
            "Audit waste : si > 50 % notes mortes, geler nouveaux templates et ouvrir 3 arbitrages P1 dans AEGIS.",
        },
      ],
      en: [
        {
          question: "What is the best second brain in 2026?",
          answer:
            "Notion for team wikis; AEGIS + LOGOS for executive verdicts — PKM alone rarely fixes decision latency.",
        },
        {
          question: "Obsidian or Notion for a founder?",
          answer:
            "Obsidian for local sovereignty; Notion for shared docs. Both need discipline — without dated verdicts, cognitive cost stays high.",
        },
        {
          question: "Is Notion AI enough as a decision coach?",
          answer:
            "It summarizes existing notes. It does not confront blind spots or run People Board and t+30 reviews.",
        },
        {
          question: "How do I stop stacking PKM tools?",
          answer: "Waste audit: if >50% notes are dead, freeze new templates and open 3 P1 arbitrations in AEGIS.",
        },
      ],
    },
  },
  {
    id: "best-executive-ai-assistants",
    path: "/comparatif/best-executive-ai-assistants",
    format: "roundup",
    priority: "P2",
    publishedAt: "2026-12-03T23:00:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "meilleur assistant ia dirigeant",
      en: "best executive ai assistant 2026",
    },
    title: {
      fr: "Best assistants IA dirigeant 2026 : ChatGPT, Claude, Copilot vs LOGOS",
      en: "Best executive AI assistants 2026: ChatGPT, Claude, Copilot vs LOGOS",
    },
    excerpt: {
      fr: "Classement governance-first : confidentialité ComEx, posture non complaisante et registre d'arbitrage — pas seulement la qualité de rédaction.",
      en: "Governance-first ranking: executive confidentiality, non-flattery posture, arbitration registry — not just writing quality.",
    },
    takeaways: {
      fr: [
        "LLM cloud = draft — pas registre P1 ni People Board.",
        "LOGOS = sparring vocal souverain 24/7.",
        "Stack : M365/Copilot ops + AEGIS arbitrages.",
      ],
      en: [
        "Cloud LLMs = drafts — no P1 registry or People Board.",
        "LOGOS = sovereign 24/7 voice sparring.",
        "Stack: M365/Copilot ops + AEGIS arbitrations.",
      ],
    },
    seo: {
      fr: {
        title: "Meilleur assistant IA dirigeant 2026 : comparatif ChatGPT, Claude, AEGIS",
        description:
          "Best executive AI assistant : notes confidentialité, confrontation et registre. ChatGPT Enterprise, Claude, Copilot vs LOGOS et Vault AEGIS.",
      },
      en: {
        title: "Best executive AI assistant 2026: ChatGPT, Claude, Copilot vs AEGIS",
        description:
          "Executive AI assistant roundup with privacy, confrontation, and arbitration registry vs generic cloud LLMs.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · gouvernance ComEx",
        en: "Weighted score · exec governance",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 8.9,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: "Claude workspace",
          shortLabel: "Cl",
          score: 5.8,
          iconBg: "#3d4f5f",
        },
        {
          name: "ChatGPT Enterprise",
          shortLabel: "GPT",
          score: 5.5,
          iconBg: "#2d3748",
        },
        {
          name: "Copilot 365",
          shortLabel: "Cp",
          score: 5.6,
          iconBg: "#374151",
        },
        {
          name: "Perplexity",
          shortLabel: "Px",
          score: 5.2,
          iconBg: "#404040",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : confidentialité 30 %, confrontation 25 %, registre 25 %, latence crise 20 % (déc. 2026).",
        en: "We are one of the vendors scored. Weights: confidentiality 30%, confrontation 25%, registry 25%, crisis latency 20% (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/cloud-ai-privacy-risk-checker/run",
      label: {
        fr: "Risque confidentialité IA cloud",
        en: "Cloud AI privacy checker",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "Classement 2026" },
        { id: "grille", label: "Tableau assistants" },
        { id: "comparison", label: "Synthèse vs AEGIS" },
        { id: "quand-chatgpt", label: "ChatGPT / Claude" },
        { id: "quand-aegis", label: "LOGOS + AEGIS" },
        { id: "stack", label: "Stack hybride" },
        { id: "anti", label: "Anti-patterns" },
      ],
      en: [
        { id: "accroche", label: "2026 ranking" },
        { id: "grille", label: "Assistant table" },
        { id: "comparison", label: "Summary vs AEGIS" },
        { id: "quand-chatgpt", label: "ChatGPT / Claude" },
        { id: "quand-aegis", label: "LOGOS + AEGIS" },
        { id: "stack", label: "Hybrid stack" },
        { id: "anti", label: "Anti-patterns" },
      ],
    },
    faq: {
      fr: [
        {
          question: "ChatGPT Enterprise est-il sûr pour un board pack ?",
          answer:
            "Plus sûr qu'un compte gratuit grâce aux contrôles IT — mais ce n'est ni un vault souverain individuel ni un registre d'arbitrage avec revue t+30.",
        },
        {
          question: "Claude ou ChatGPT pour un CEO ?",
          answer:
            "Qualité rédactionnelle comparable selon cas. Pour arbitrage sensible, isolez le périmètre : LLM pour brouillon public, AEGIS pour secret stratégique.",
        },
        {
          question: "Copilot remplace-t-il LOGOS ?",
          answer:
            "Copilot accélère M365. LOGOS confronte votre angle mort à la voix sur dossiers P1 — intentions différentes.",
        },
        {
          question: "Comment auditer mon shadow AI ?",
          answer:
            "Passez le cloud AI privacy risk checker et listez les prompts où vous avez déjà collé cap table, RH ou litige.",
        },
      ],
      en: [
        {
          question: "Is ChatGPT Enterprise safe for board packs?",
          answer:
            "Safer than free tiers with IT controls — still not an individual sovereign vault or arbitration registry.",
        },
        {
          question: "Claude or ChatGPT for a CEO?",
          answer:
            "Draft quality is case-dependent. For sensitive arbitration, split scope: LLM for public drafts, AEGIS for strategic secrets.",
        },
        {
          question: "Does Copilot replace LOGOS?",
          answer: "Copilot accelerates M365. LOGOS voice-confronts blind spots on P1 dossiers — different intent.",
        },
        {
          question: "How do I audit shadow AI?",
          answer:
            "Run the cloud AI privacy risk checker and list prompts where you already pasted cap table, HR or litigation content.",
        },
      ],
    },
  },
  {
    id: "eu-lifelogging-2027",
    path: "/alternatives/eu-lifelogging-2027",
    format: "alternative",
    priority: "P2",
    publishedAt: "2026-12-04T08:00:00.000Z",
    lastVerified: "2026-12-03",
    primaryKeyword: {
      fr: "limitless europe alternative",
      en: "eu lifelogging alternative 2027",
    },
    title: {
      fr: "Lifelogging UE après Meta/Limitless : alternatives souveraines 2027",
      en: "EU lifelogging after Meta/Limitless: sovereign alternatives 2027",
    },
    excerpt: {
      fr: "Limitless coupé en UE le 5 déc. 2025, Rewind en sunset — ne pas remplacer par un autre enregistreur omniscient. Migrer vers registre d'arbitrage et export contrôlé.",
      en: "Limitless EU shutdown Dec 2025, Rewind sunset — don't swap in another omniscient recorder. Move to arbitration registry and controlled export.",
    },
    takeaways: {
      fr: [
        "Export UE : fenêtre clôturée 19 déc. 2025 — reconstruire les P1 ouverts.",
        "Bots meeting ≠ gouvernance ComEx secrète.",
        "AEGIS : arbitrage sans lifelogging 24/7.",
      ],
      en: [
        "EU export window closed 19 Dec 2025 — rebuild open P1s.",
        "Meeting bots ≠ secret board governance.",
        "AEGIS: arbitration without omniscient lifelogging.",
      ],
    },
    seo: {
      fr: {
        title: "Limitless Europe alternative 2027 : après Meta, lifelogging UE & AEGIS",
        description:
          "Rewind/Limitless indisponible en UE : chronologie Meta, risques GDPR, migration 7 jours vers registre d'arbitrage souverain AEGIS.",
      },
      en: {
        title: "Limitless Europe alternative: EU lifelogging shutdown & AEGIS",
        description:
          "EU Limitless shutdown timeline, GDPR risks, 7-day migration to sovereign AEGIS arbitration registry.",
      },
    },
    comparisonRows: [],
    scoreBoard: {
      axisLabel: {
        fr: "Score pondéré · continuité UE",
        en: "Weighted score · EU continuity",
      },
      vendors: [
        {
          name: "AEGIS & LOGOS",
          shortLabel: "AE",
          score: 9.0,
          highlight: true,
          iconBg: "hsl(41,60%,35%)",
        },
        {
          name: "Limitless (legacy)",
          shortLabel: "Li",
          score: 3.0,
          iconBg: "#2d3748",
        },
        {
          name: "Otter / Fireflies",
          shortLabel: "Ot",
          score: 5.4,
          iconBg: "#374151",
        },
        {
          name: "Notion + AI",
          shortLabel: "No",
          score: 5.0,
          iconBg: "#404040",
        },
        {
          name: { fr: "Nouveau lifelogger", en: "New lifelogger" },
          shortLabel: "?",
          score: 4.2,
          iconBg: "#3f3f46",
        },
      ],
      methodologyNote: {
        fr: "Nous sommes l'un des acteurs évalués. Pondération : disponibilité UE, souveraineté, livrable arbitrage, risque rachat (déc. 2026).",
        en: "We are one of the vendors scored. Weights: EU availability, sovereignty, arbitration output, acquisition risk (Dec 2026).",
      },
    },
    relatedTool: {
      path: "/tools/cloud-ai-privacy-risk-checker/run",
      label: {
        fr: "Risque confidentialité IA cloud",
        en: "Cloud AI privacy checker",
      },
    },
    toc: {
      fr: [
        { id: "accroche", label: "Après Meta en UE" },
        { id: "timeline", label: "Chronologie" },
        { id: "risques", label: "Risques GDPR" },
        { id: "comparison", label: "Tableau de confrontation" },
        { id: "migration", label: "Migration 7 jours" },
        { id: "alternatives", label: "Par intention" },
        { id: "2027", label: "Feuille de route 2027" },
      ],
      en: [
        { id: "accroche", label: "After Meta in EU" },
        { id: "timeline", label: "Timeline" },
        { id: "risques", label: "GDPR risks" },
        { id: "comparison", label: "Comparison table" },
        { id: "migration", label: "7-day migration" },
        { id: "alternatives", label: "By intent" },
        { id: "2027", label: "2027 outlook" },
      ],
    },
    faq: {
      fr: [
        {
          question: "Limitless fonctionne-t-il encore en France en 2026 ?",
          answer:
            "Non pour les nouveaux comptes UE : service arrêté 5 déc. 2025 avec suppression des données après la fenêtre d'export. Vérifiez les annonces officielles pour tout changement.",
        },
        {
          question: "Puis-je remplacer Limitless par Otter ?",
          answer:
            "Pour des réunions d'équipe avec consentement, oui. Pour secrets ComEx et litiges d'associés, non — privilégiez registre souverain sans bot invité.",
        },
        {
          question: "Que faire si j'ai manqué l'export du 19 décembre ?",
          answer:
            "Considérez les transcripts perdus ; reconstruisez les arbitrages ouverts via People Board, faits bruts et LOGOS — pas un nouveau lifelogger.",
        },
        {
          question: "AEGIS enregistre-t-il comme Rewind ?",
          answer:
            "Non. Pas de capture écran/voix continue : structure décisions, relations et débriefs choisis.",
        },
      ],
      en: [
        {
          question: "Does Limitless still work in the EU?",
          answer: "No for EU accounts after the Dec 2025 shutdown and deletion window.",
        },
        {
          question: "Can I replace Limitless with Otter?",
          answer:
            "For team meetings with consent, yes. For board secrets and co-founder disputes, no — prefer sovereign registry without a guest bot.",
        },
        {
          question: "What if I missed the December export window?",
          answer:
            "Treat lost transcripts as gone; rebuild open arbitrations via People Board, raw facts and LOGOS — not a new lifelogger.",
        },
        {
          question: "Is AEGIS like Rewind?",
          answer: "No omniscient capture — structured arbitrations and optional voice debriefs.",
        },
      ],
    },
  },
];

export function listComparativeCatalogPages(): Omit<ComparativePageMeta, "renderBody">[] {
  return [...comparativePageCatalog].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export { COMPARATIVES_HUB_SEO };
