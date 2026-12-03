import { compareRow } from "./compareRowI18n";
import type { CompareRow } from "./types";

export const EXECUTIVE_COACHING_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Disponibilité",
      incumbent: "1–2 séances/mois · latence 7–15 j",
      aegis: "LOGOS vocal 24/7 · débrief ~10 min",
    },
    {
      criterion: "Availability",
      incumbent: "1–2 sessions/mo · 7–15 day lag",
      aegis: "24/7 voice LOGOS · ~10 min debrief",
    },
  ),
  compareRow(
    {
      criterion: "Posture",
      incumbent: "Retenue polie, mandat à renouveler",
      aegis: "Sparring socratique sans flagornerie",
    },
    {
      criterion: "Posture",
      incumbent: "Polite restraint, renewed mandate",
      aegis: "Socratic sparring, no flattery",
    },
  ),
  compareRow(
    {
      criterion: "Run-rate annuel réel",
      incumbent: "24 000 € – 72 000 € (temps + honoraires)",
      aegis: "~1 560 € – 14 400 € (Solo / Matrice + LOGOS)",
    },
    {
      criterion: "True annual run-rate",
      incumbent: "€24k–72k (time + fees)",
      aegis: "~€1.56k–14.4k (Solo / Matrix + LOGOS)",
    },
  ),
  compareRow(
    {
      criterion: "Heures d'arbitrage couvertes",
      incumbent: "8–24 h/an effectives",
      aegis: "Continu — registre P1–P5 + voix à la demande",
    },
    {
      criterion: "Arbitration hours covered",
      incumbent: "8–24 effective h/yr",
      aegis: "Ongoing — P1–P5 registry + voice on demand",
    },
  ),
  compareRow(
    {
      criterion: "Livrable gouvernance",
      incumbent: "Notes fragmentaires, oralité",
      aegis: "Registre daté, relecture t+30 / t+90",
    },
    {
      criterion: "Governance deliverable",
      incumbent: "Fragmented notes, mostly oral",
      aegis: "Dated registry, t+30 / t+90 review",
    },
  ),
  compareRow(
    {
      criterion: "Moment de crise",
      incumbent: "Dimanche 23 h : agenda fermé",
      aegis: "Contexte Vault chargé avant comité",
    },
    {
      criterion: "Crisis moment",
      incumbent: "Sunday 11 p.m.: calendar closed",
      aegis: "Vault context loaded before committee",
    },
  ),
  compareRow(
    {
      criterion: "Continuité t0→t1",
      incumbent: "Amnésie intersession, récit reconstitué",
      aegis: "Structured history, recurring blind spots",
    },
    {
      criterion: "t0→t1 continuity",
      incumbent: "Between-session amnesia",
      aegis: "Structured history, blind-spot patterns",
    },
  ),
  compareRow(
    {
      criterion: "Confidentialité",
      incumbent: "Notes coach, Chatham House (pairs)",
      aegis: "Vault individuel, zéro rétention LLM public",
    },
    {
      criterion: "Confidentiality",
      incumbent: "Coach notes, Chatham House (peers)",
      aegis: "Individual vault, zero public LLM retention",
    },
  ),
];

export const REWIND_LIMITLESS_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Périmètre d'action",
      incumbent: "Capture audio/réunions, recherche dans les logs",
      aegis: "Mémoire exécutive + registre P1–P5 + People Board 3D",
    },
    {
      criterion: "Scope",
      incumbent: "Audio/meeting capture, search logs",
      aegis: "Executive memory + P1–P5 registry + People Board",
    },
  ),
  compareRow(
    {
      criterion: "Disponibilité décisionnelle",
      incumbent: "Recherche a posteriori, pas de débrief à chaud",
      aegis: "LOGOS 24/7 — sparring vocal en ~10 min",
    },
    {
      criterion: "Decision availability",
      incumbent: "After-the-fact search, no hot debrief",
      aegis: "24/7 LOGOS — ~10 min voice sparring",
    },
  ),
  compareRow(
    {
      criterion: "Souveraineté & hébergement",
      incumbent: "Cloud US, tiers IA (transcription / résumés)",
      aegis: "Vault individuel, zéro rétention LLM public",
    },
    {
      criterion: "Sovereignty & hosting",
      incumbent: "US cloud, third-party AI",
      aegis: "Individual vault, zero public LLM retention",
    },
  ),
  compareRow(
    {
      criterion: "Périmètre EU / continuité produit",
      incumbent: "Arrêt service UE (déc. 2025), pivot Meta — incertitude",
      aegis: "Hébergement contractuel dirigeant, pas dépendant d'un rachat",
    },
    {
      criterion: "EU scope / product continuity",
      incumbent: "EU shutdown (Dec 2025), Meta pivot",
      aegis: "Executive contract hosting, acquisition-independent",
    },
  ),
  compareRow(
    {
      criterion: "Livrable dirigeant",
      incumbent: "Transcription, résumé de meeting",
      aegis: "Angles morts, protocoles d'action, relecture t+30/t+90",
    },
    {
      criterion: "Executive deliverable",
      incumbent: "Transcript, meeting summary",
      aegis: "Blind spots, action protocols, t+30/t+90 review",
    },
  ),
  compareRow(
    {
      criterion: "Coût caché dirigeant",
      incumbent: "2–6 h/sem. tri, re-lecture, anxiété confidentialité",
      aegis: "Chiffrage via registre (pas heures de logs bruts)",
    },
    {
      criterion: "Hidden CEO cost",
      incumbent: "2–6 h/wk triage, re-read, privacy anxiety",
      aegis: "Cost via registry, not raw log hours",
    },
  ),
  compareRow(
    {
      criterion: "Gouvernance ComEx / board",
      incumbent: "Consentement enregistrement, data résiduelle cloud",
      aegis: "Arbitrages tracés, export contrôlé par le membre",
    },
    {
      criterion: "Board / exec governance",
      incumbent: "Recording consent, residual cloud data",
      aegis: "Traced arbitrations, member-controlled export",
    },
  ),
  compareRow(
    {
      criterion: "Intention recherchée",
      incumbent: "« Retrouver ce qui a été dit »",
      aegis: "« Trancher ce que je reporte »",
    },
    {
      criterion: "Search intent",
      incumbent: '"Find what was said"',
      aegis: '"Decide what I keep deferring"',
    },
  ),
];

export const VISTAGE_YPO_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Objectif principal",
      incumbent: "Confrontation entre pairs + réseau",
      aegis: "Arbitrage personnel + registre P1–P5",
    },
    {
      criterion: "Primary goal",
      incumbent: "Peer confrontation + network",
      aegis: "Personal arbitration + P1–P5 registry",
    },
  ),
  compareRow(
    {
      criterion: "Coût visible annuel",
      incumbent: "15–22 k$ (US) · ~17 k€ NL (publié)",
      aegis: "4,2–14,4 k€ (Matrice / Ultra + LOGOS)",
    },
    {
      criterion: "Visible annual cost",
      incumbent: "$15–22k (US) · ~€17k NL (published)",
      aegis: "€4.2–14.4k (Matrix / Ultra + LOGOS)",
    },
  ),
  compareRow(
    {
      criterion: "Coût réel (temps CEO)",
      incumbent: "55–120 k€/an (opportunité + voyages)",
      aegis: "Minutes LOGOS + maintenance registre",
    },
    {
      criterion: "True cost (CEO time)",
      incumbent: "€55–120k/yr (opportunity + travel)",
      aegis: "LOGOS minutes + registry upkeep",
    },
  ),
  compareRow(
    {
      criterion: "Confidentialité arbitrage",
      incumbent: "Groupe 12–18, Chatham House Rule",
      aegis: "Vault individuel, zéro audience pairs",
    },
    {
      criterion: "Arbitration confidentiality",
      incumbent: "Group of 12–18, Chatham House",
      aegis: "Individual vault, no peer audience",
    },
  ),
  compareRow(
    {
      criterion: "Disponibilité crise",
      incumbent: "1j/mois + communauté asynchrone",
      aegis: "Débrief vocal 24/7",
    },
    {
      criterion: "Crisis availability",
      incumbent: "1 day/mo + async community",
      aegis: "24/7 voice debrief",
    },
  ),
  compareRow(
    {
      criterion: "Livrable structuré",
      incumbent: "Insights oraux, notes Chair",
      aegis: "Verdict daté, revue t+30/t+90",
    },
    {
      criterion: "Structured deliverable",
      incumbent: "Oral insights, Chair notes",
      aegis: "Dated verdict, t+30/t+90 review",
    },
  ),
  compareRow(
    {
      criterion: "Complaisance sociale",
      incumbent: "Conformité au groupe, image",
      aegis: "Sparring sans mandat social",
    },
    {
      criterion: "Social politeness",
      incumbent: "Group conformity, image",
      aegis: "Sparring without social mandate",
    },
  ),
  compareRow(
    {
      criterion: "Intention recherchée",
      incumbent: "« Mes pairs ont vécu pareil »",
      aegis: "« Je tranche mon dossier P1 maintenant »",
    },
    {
      criterion: "Search intent",
      incumbent: '"My peers lived this too"',
      aegis: '"I close my P1 file now"',
    },
  ),
];

export const NOTION_SECOND_BRAIN_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Promesse centrale",
      incumbent: "Capturer et organiser tout",
      aegis: "Trancher et tracer les arbitrages",
    },
    {
      criterion: "Core promise",
      incumbent: "Capture and organize everything",
      aegis: "Decide and trace arbitrations",
    },
  ),
  compareRow(
    {
      criterion: "Retrieval sous stress",
      incumbent: "Recherche + taxonomie manuelle",
      aegis: "Registre P1–P5 + People Board",
    },
    {
      criterion: "Retrieval under stress",
      incumbent: "Search + manual taxonomy",
      aegis: "P1–P5 registry + People Board",
    },
  ),
  compareRow(
    {
      criterion: "Coût caché dirigeant",
      incumbent: "Classement, duplication, « cimetière »",
      aegis: "Entrées ciblées sur verdicts",
    },
    {
      criterion: "Hidden executive cost",
      incumbent: "Sorting, duplication, note graveyard",
      aegis: "Entries tied to verdicts only",
    },
  ),
  compareRow(
    {
      criterion: "Confidentialité ComEx",
      incumbent: "Permissions page/workspace",
      aegis: "Vault individuel souverain",
    },
    {
      criterion: "Exec confidentiality",
      incumbent: "Page/workspace permissions",
      aegis: "Sovereign individual vault",
    },
  ),
  compareRow(
    {
      criterion: "IA intégrée",
      incumbent: "Notion AI sur corpus désordonné",
      aegis: "LOGOS + contexte Vault structuré",
    },
    {
      criterion: "Built-in AI",
      incumbent: "Notion AI on messy corpus",
      aegis: "LOGOS + structured Vault context",
    },
  ),
  compareRow(
    {
      criterion: "Livrable à 90 jours",
      incumbent: "Pages mises à jour (si discipline)",
      aegis: "Relecture t0→t1 des arbitrages",
    },
    {
      criterion: "90-day deliverable",
      incumbent: "Updated pages (if disciplined)",
      aegis: "t0→t1 arbitration review",
    },
  ),
  compareRow(
    {
      criterion: "Moment d'usage",
      incumbent: "Après la réunion (prise de notes)",
      aegis: "Avant / pendant crise (sparring vocal)",
    },
    {
      criterion: "When it is used",
      incumbent: "After the meeting (note-taking)",
      aegis: "Before / during crisis (voice sparring)",
    },
  ),
  compareRow(
    {
      criterion: "Signal de dérive",
      incumbent: "> 70 % notes jamais relues",
      aegis: "Dossiers P1 sans date butoir",
    },
    {
      criterion: "Drift signal",
      incumbent: "> 70% notes never reread",
      aegis: "P1 files with no deadline",
    },
  ),
];

export const CO_FOUNDER_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Objectif",
      incumbent: "Position juridique / scission",
      aegis: "Arbitrage de mandat avant procès",
    },
    {
      criterion: "Goal",
      incumbent: "Legal position / split",
      aegis: "Mandate arbitration pre-lawsuit",
    },
  ),
  compareRow(
    {
      criterion: "Délai",
      incumbent: "Semaines–mois (honoraires)",
      aegis: "Sparring + registre la même nuit",
    },
    {
      criterion: "Timeline",
      incumbent: "Weeks–months (fees)",
      aegis: "Sparring + registry same night",
    },
  ),
  compareRow(
    {
      criterion: "Dette invisible",
      incumbent: "Non cartographiée",
      aegis: "People Board + faits bruts",
    },
    {
      criterion: "Invisible debt",
      incumbent: "Not mapped",
      aegis: "People Board + raw facts",
    },
  ),
  compareRow(
    {
      criterion: "Dimanche 23 h",
      incumbent: "Brouillon incendiaire",
      aegis: "LOGOS dépersonnalise l'angle mort",
    },
    {
      criterion: "Sunday 11 p.m.",
      incumbent: "Angry draft",
      aegis: "LOGOS depersonalizes blind spot",
    },
  ),
  compareRow(
    {
      criterion: "Livrable",
      incumbent: "Courriers & clauses",
      aegis: "Verdict P1 daté, revue t+30",
    },
    {
      criterion: "Deliverable",
      incumbent: "Letters & clauses",
      aegis: "Dated P1 verdict, t+30 review",
    },
  ),
  compareRow(
    {
      criterion: "Coût typique",
      incumbent: "15–80 k€ honoraires + valeur fondue",
      aegis: "4,2–14,4 k€ run-rate cockpit",
    },
    {
      criterion: "Typical cost",
      incumbent: "€15–80k fees + melted value",
      aegis: "€4.2–14.4k cockpit run-rate",
    },
  ),
  compareRow(
    {
      criterion: "Complaisance",
      incumbent: "Chaque camp a son conseil",
      aegis: "Miroir sans mandat d'image",
    },
    {
      criterion: "Politeness",
      incumbent: "Each side has counsel",
      aegis: "Mirror without image mandate",
    },
  ),
  compareRow(
    {
      criterion: "Intention recherchée",
      incumbent: "co-founder dispute resolution legal",
      aegis: "arbitrage fondateur avant avocat",
    },
    {
      criterion: "Search intent",
      incumbent: "co-founder dispute resolution legal",
      aegis: "founder arbitration before lawyer",
    },
  ),
];

export const BEST_PKM_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Question clé",
      incumbent: "Quel PKM en 2026 ?",
      aegis: "Quel outil tranche sous stress ?",
    },
    {
      criterion: "Key question",
      incumbent: "Which PKM in 2026?",
      aegis: "Which tool decides under stress?",
    },
  ),
  compareRow(
    {
      criterion: "Meilleur pour capture",
      incumbent: "Notion / Apple Notes",
      aegis: "Verdicts & People Board",
    },
    {
      criterion: "Best for capture",
      incumbent: "Notion / Apple Notes",
      aegis: "Verdicts & People Board",
    },
  ),
  compareRow(
    {
      criterion: "Meilleur local-first",
      incumbent: "Obsidian",
      aegis: "Vault souverain + registre",
    },
    {
      criterion: "Best local-first",
      incumbent: "Obsidian",
      aegis: "Sovereign vault + registry",
    },
  ),
  compareRow(
    {
      criterion: "IA",
      incumbent: "Notion AI, Mem",
      aegis: "LOGOS vocal + contexte structuré",
    },
    {
      criterion: "AI",
      incumbent: "Notion AI, Mem",
      aegis: "Voice LOGOS + structured context",
    },
  ),
  compareRow(
    {
      criterion: "Gouvernance ComEx",
      incumbent: "Permissions partagées",
      aegis: "Secret stratégique isolé",
    },
    {
      criterion: "Exec governance",
      incumbent: "Shared permissions",
      aegis: "Isolated strategic secret",
    },
  ),
  compareRow(
    {
      criterion: "Coût caché CEO",
      incumbent: "2–6 h/sem. tri & templates",
      aegis: "Minutes sur arbitrages ouverts",
    },
    {
      criterion: "Hidden CEO cost",
      incumbent: "2–6 h/wk sort & templates",
      aegis: "Minutes on open arbitrations",
    },
  ),
  compareRow(
    {
      criterion: "Signal d'échec",
      incumbent: "Graveyard > 70 %",
      aegis: "P1 sans date butoir",
    },
    {
      criterion: "Failure signal",
      incumbent: "Graveyard > 70%",
      aegis: "P1 with no deadline",
    },
  ),
  compareRow(
    {
      criterion: "Stack recommandé",
      incumbent: "Notion équipe + Obsidian perso",
      aegis: "Notion ops + AEGIS décisions",
    },
    {
      criterion: "Recommended stack",
      incumbent: "Team Notion + personal Obsidian",
      aegis: "Notion ops + AEGIS decisions",
    },
  ),
];

export const BEST_EXEC_AI_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Usage ComEx sensibles",
      incumbent: "Prompt dans cloud mutualisé",
      aegis: "Vault souverain individuel",
    },
    {
      criterion: "Sensitive exec use",
      incumbent: "Prompt in shared cloud",
      aegis: "Sovereign individual vault",
    },
  ),
  compareRow(
    {
      criterion: "Posture",
      incumbent: "Complaisance / résumé",
      aegis: "Confrontation angle mort",
    },
    {
      criterion: "Posture",
      incumbent: "Flattery / summary",
      aegis: "Blind-spot confrontation",
    },
  ),
  compareRow(
    {
      criterion: "Latence crise",
      incumbent: "Chat asynchrone",
      aegis: "LOGOS vocal immédiat",
    },
    {
      criterion: "Crisis latency",
      incumbent: "Async chat",
      aegis: "Immediate voice LOGOS",
    },
  ),
  compareRow(
    {
      criterion: "Mémoire décision",
      incumbent: "Historique session",
      aegis: "Registre P1–P5 + revue",
    },
    {
      criterion: "Decision memory",
      incumbent: "Session history",
      aegis: "P1–P5 registry + review",
    },
  ),
  compareRow(
    {
      criterion: "Entraînement modèle",
      incumbent: "Politiques variables",
      aegis: "Zéro rétention publique",
    },
    {
      criterion: "Model training",
      incumbent: "Variable policies",
      aegis: "Zero public retention",
    },
  ),
  compareRow(
    {
      criterion: "Coût run-rate",
      incumbent: "20–60 €/user/mois stack",
      aegis: "Cockpit AEGIS + LOGOS",
    },
    {
      criterion: "Run-rate cost",
      incumbent: "€20–60/user/mo stack",
      aegis: "AEGIS cockpit + LOGOS",
    },
  ),
  compareRow(
    {
      criterion: "People Board",
      incumbent: "Aucun",
      aegis: "Cartographie parties prenantes",
    },
    {
      criterion: "People Board",
      incumbent: "None",
      aegis: "Stakeholder map",
    },
  ),
  compareRow(
    {
      criterion: "Meilleur pour",
      incumbent: "Draft rapide, brainstorm",
      aegis: "Arbitrage sous pression",
    },
    {
      criterion: "Best for",
      incumbent: "Fast draft, brainstorm",
      aegis: "Arbitration under pressure",
    },
  ),
];

export const EU_LIFELOGGING_ROWS: CompareRow[] = [
  compareRow(
    {
      criterion: "Disponibilité UE/UK",
      incumbent: "Limitless coupé 5 déc. 2025",
      aegis: "Contrat dirigeant hors rachat Meta",
    },
    {
      criterion: "EU/UK availability",
      incumbent: "Limitless shut down Dec 5, 2025",
      aegis: "Executive contract outside Meta deal",
    },
  ),
  compareRow(
    {
      criterion: "Continuité produit",
      incumbent: "Sunset Rewind, Pendant non vendu",
      aegis: "Cockpit arbitrage, pas lifelogging",
    },
    {
      criterion: "Product continuity",
      incumbent: "Rewind sunset, Pendant not sold",
      aegis: "Arbitration cockpit, not lifelogging",
    },
  ),
  compareRow(
    {
      criterion: "Export données",
      incumbent: "Deadline 19 déc. 2025 (EU)",
      aegis: "Export Vault contrôlé membre",
    },
    {
      criterion: "Data export",
      incumbent: "Dec 19, 2025 EU deadline",
      aegis: "Member-controlled Vault export",
    },
  ),
  compareRow(
    {
      criterion: "Usage board / ComEx",
      incumbent: "Transcripts cloud tiers",
      aegis: "Registre P1 sans capture omnisciente",
    },
    {
      criterion: "Board / exec use",
      incumbent: "Third-party cloud transcripts",
      aegis: "P1 registry without omniscient capture",
    },
  ),
  compareRow(
    {
      criterion: "Intention post-Meta",
      incumbent: "Wearables IA Meta",
      aegis: "Arbitrage souverain 24/7",
    },
    {
      criterion: "Post-Meta intent",
      incumbent: "Meta AI wearables",
      aegis: "Sovereign 24/7 arbitration",
    },
  ),
  compareRow(
    {
      criterion: "GDPR & sous-traitants",
      incumbent: "Pivot politique racheteur",
      aegis: "Périmètre documenté dirigeant",
    },
    {
      criterion: "GDPR & subprocessors",
      incumbent: "Acquirer policy pivot",
      aegis: "Documented executive scope",
    },
  ),
  compareRow(
    {
      criterion: "Coût migration",
      incumbent: "Perte mémoire + recherche logs",
      aegis: "Verdicts & People Board repris",
    },
    {
      criterion: "Migration cost",
      incumbent: "Lost memory + log search",
      aegis: "Verdicts & People Board rebuilt",
    },
  ),
  compareRow(
    {
      criterion: "Alternative meeting",
      incumbent: "Otter / Fireflies bots",
      aegis: "LOGOS débrief sans bot invité",
    },
    {
      criterion: "Meeting alternative",
      incumbent: "Otter / Fireflies bots",
      aegis: "LOGOS debrief without invited bot",
    },
  ),
];