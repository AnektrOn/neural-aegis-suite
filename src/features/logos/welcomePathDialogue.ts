/** Welcome path dialogue charter + reference scripts (0-quota validation before workflow tweaks). */

export type WelcomeDialogueRule = {
  id: string;
  fr: string;
  en: string;
};

export const LOGOS_WELCOME_DIALOGUE_RULES: WelcomeDialogueRule[] = [
  {
    id: "R1",
    fr: "Pas de méta KB : interdit « je vais consulter / chercher dans la knowledge base » — répondre ou une question ciblée.",
    en: "No KB meta: never « I will search the knowledge base » — answer directly or ask one targeted question.",
  },
  {
    id: "R2",
    fr: "Initiative tour 1 : ancrage chemin + un élément concret (mémoire si dispo), pas question vague seule.",
    en: "Turn 1 initiative: path frame + one concrete hook (memory when available), not a vague question alone.",
  },
  {
    id: "R3",
    fr: "Tous les 2–3 tours : offrir exactement deux options (« on creuse A ou on passe à B ? »).",
    en: "Every 2–3 turns: offer exactly two options (« dig into A or move to B? »).",
  },
  {
    id: "R4",
    fr: "Outils UI : si pertinent, phrase sobre + client tool dans le même tour (People, décision, toolbox, pulse).",
    en: "UI tools: when relevant, short line + client tool in the same turn (People, decision, toolbox, pulse).",
  },
  {
    id: "R5",
    fr: "Vertical + horizontal : doctrine/archétype (1 phrase) + ancrage concret (décision, relation, corps) dans le même échange.",
    en: "Vertical + horizontal: doctrine/archetype (one line) + concrete anchor (decision, relation, body) in the same beat.",
  },
  {
    id: "R6",
    fr: "Novice : proposer les lentilles (contrats, ombre, décision…) en langage simple — ne pas attendre que l'utilisateur cite un auteur ou un prisme.",
    en: "Novice user: offer lenses (contracts, shadow, decision…) in plain language — never wait for the user to name an author or prism.",
  },
];

export type WelcomeDialogueTurn = {
  speaker: "logos" | "user";
  lineFr: string;
  lineEn: string;
  toolCall?: string;
};

export type WelcomePathReferenceScript = {
  category: string;
  titleFr: string;
  titleEn: string;
  turns: WelcomeDialogueTurn[];
};

/** Canonical cron categories — keys for reference scripts. */
export const LOGOS_WELCOME_PATH_CATEGORIES = [
  "cap_decision",
  "miroir_relationnel",
  "signal_ancrage",
  "interface_perception",
  "miroir_ombre",
] as const;

export type LogosWelcomePathCategory = (typeof LOGOS_WELCOME_PATH_CATEGORIES)[number];

const CATEGORY_ALIASES: Record<string, LogosWelcomePathCategory> = {
  cap_decision: "cap_decision",
  decision: "cap_decision",
  miroir_relationnel: "miroir_relationnel",
  relation: "miroir_relationnel",
  signal_ancrage: "signal_ancrage",
  signal: "signal_ancrage",
  interface_perception: "interface_perception",
  perception: "interface_perception",
  miroir_ombre: "miroir_ombre",
  ombre: "miroir_ombre",
};

export function normalizeWelcomePathCategory(category?: string): LogosWelcomePathCategory | null {
  const key = (category ?? "").trim().toLowerCase();
  if (!key) return null;
  return CATEGORY_ALIASES[key] ?? (LOGOS_WELCOME_PATH_CATEGORIES.includes(key as LogosWelcomePathCategory)
    ? (key as LogosWelcomePathCategory)
    : null);
}

export type WelcomeScriptVars = {
  firstName: string;
  pathTitle: string;
  /** Optional memory line (lab stub or real memo excerpt). */
  memoryHook?: string;
};

export function interpolateWelcomeScriptLine(line: string, vars: WelcomeScriptVars): string {
  const memory =
    vars.memoryHook?.trim() ||
    "—";
  return line
    .replace(/\{\{first_name\}\}/gi, vars.firstName)
    .replace(/\{\{path_title\}\}/gi, vars.pathTitle)
    .replace(/\{\{memory_hook\}\}/gi, memory);
}

/** Patterns that transcripts and reference scripts must not contain (spoken meta). */
export const META_KB_PHRASE_PATTERNS: RegExp[] = [
  /\bknowledge\s*base\b/i,
  /\bbase\s+de\s+connaissances?\b/i,
  /\bje\s+(?:vais|dois)\s+(?:consulter|chercher|rechercher|regarder)\b/i,
  /\blaisse[- ]?moi\s+(?:consulter|chercher|vérifier)\b/i,
  /\bI'll\s+(?:check|search|look\s+up)\s+(?:the\s+)?(?:knowledge|kb)\b/i,
  /\blet\s+me\s+(?:check|search)\s+(?:the\s+)?knowledge\b/i,
];

export function findMetaKbPhraseViolations(text: string): string[] {
  const hits: string[] = [];
  for (const re of META_KB_PHRASE_PATTERNS) {
    const m = text.match(re);
    if (m) hits.push(m[0]);
  }
  return hits;
}

const WELCOME_PATH_REFERENCE_SCRIPTS: Record<LogosWelcomePathCategory, WelcomePathReferenceScript> =
  {
    miroir_relationnel: {
      category: "miroir_relationnel",
      titleFr: "Miroir relationnel",
      titleEn: "Relational mirror",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. {{memory_hook}} Deux lectures possibles sans que tu saches les noms : contrat invisible entre vous, ou pouvoir déguisé en calcul. Cette semaine, quel fait précis a déclenché le plus de tension ?",
          lineEn:
            "{{first_name}}. {{path_title}}. {{memory_hook}} Two reads without author names: invisible contract between you, or power dressed as math. This week, what exact fact triggered the most tension?",
        },
        {
          speaker: "user",
          lineFr: "Il veut recalculer les parts sans parler du fond.",
          lineEn: "He wants to rework equity without addressing the substance.",
        },
        {
          speaker: "logos",
          lineFr:
            "Esquive du pouvoir. Je te propose People pour cadrer la confrontation en trois phrases — ou une grille « rôles que tu joues » avec lui avant vendredi. Lequel ?",
          lineEn:
            "Power dodge. People to frame the confrontation in three lines — or a « roles you play » grid with him before Friday. Which?",
          toolCall: "open_people_checkin",
        },
        { speaker: "user", lineFr: "People.", lineEn: "People." },
        {
          speaker: "logos",
          lineFr: "Regarde l'écran — tu remplis People, je tranche avec toi après.",
          lineEn: "Look at the screen — fill People, I'll help you decide after.",
          toolCall: "open_people_checkin",
        },
      ],
    },
    cap_decision: {
      category: "cap_decision",
      titleFr: "Cap décision",
      titleEn: "Decision cap",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. Chemin {{path_title}}. Une décision repoussée te coûte plus que l'erreur possible. Laquelle est sur la table ce matin — nomme-la en une phrase. Ensuite : arbitrage écrit dans le registre, ou deux scénarios avant de signer ?",
          lineEn:
            "{{first_name}}. Path {{path_title}}. A delayed decision costs more than a wrong call. Name the one on the table this morning — one sentence. Then: log it in the register, or map two scenarios before you sign?",
        },
        {
          speaker: "user",
          lineFr: "Renégocier le contrat fournisseur avant lundi.",
          lineEn: "Renegotiate the vendor contract before Monday.",
        },
        {
          speaker: "logos",
          lineFr:
            "Le Sage veut des faits ; l'explorateur veut du mouvement. On ouvre le registre décision maintenant, ou on liste deux scénarios (accepter / rompre) à l'écran ?",
          lineEn:
            "The Sage wants facts; the Explorer wants motion. Open the decision log now, or map two scenarios (accept / break) on screen?",
          toolCall: "open_decision_capture",
        },
      ],
    },
    signal_ancrage: {
      category: "signal_ancrage",
      titleFr: "Signal & ancrage",
      titleEn: "Signal & anchor",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. Où le corps a tiré la sonnette d'alarme cette semaine — nomme la sensation en un mot, puis le contexte en une phrase.",
          lineEn:
            "{{first_name}}. {{path_title}}. Where did your body ring the alarm this week — one word for the sensation, one sentence for context.",
        },
        {
          speaker: "user",
          lineFr: "Serrement avant chaque réunion client.",
          lineEn: "Tightness before every client meeting.",
        },
        {
          speaker: "logos",
          lineFr:
            "Signal d'ancrage, pas de panique. Tu préfères une pratique toolbox ciblée maintenant, ou un quick log du signal avant d'entrer en réunion ?",
          lineEn:
            "Anchor signal, not panic. A targeted toolbox practice now, or a quick log of the signal before the meeting?",
          toolCall: "propose_actionable_choices",
        },
      ],
    },
    interface_perception: {
      category: "interface_perception",
      titleFr: "Interface perception",
      titleEn: "Perception interface",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. Qu'est-ce que tu refuses de voir depuis une semaine — décris-le comme une image, pas une analyse.",
          lineEn:
            "{{first_name}}. {{path_title}}. What have you refused to see for a week — describe it as an image, not an analysis.",
        },
        {
          speaker: "user",
          lineFr: "La fatigue de mon équipe sur un projet gagnant.",
          lineEn: "My team's exhaustion on a « winning » project.",
        },
        {
          speaker: "logos",
          lineFr:
            "Perception avant jugement. On approfondit la grille archétype sur cet aveuglement, ou on ouvre Pulse pour mesurer l'état réel de l'équipe ?",
          lineEn:
            "Perception before verdict. Deepen the archetype grid on this blind spot, or open Pulse to measure the team's real state?",
          toolCall: "propose_pulse_card",
        },
      ],
    },
    miroir_ombre: {
      category: "miroir_ombre",
      titleFr: "Miroir ombre",
      titleEn: "Shadow mirror",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. Quel comportement chez quelqu'un d'autre t'a agacé hier — et quelle part t'appartient ?",
          lineEn:
            "{{first_name}}. {{path_title}}. Whose behavior annoyed you yesterday — and which part is yours?",
        },
        {
          speaker: "user",
          lineFr: "L'irrégularité d'un associé ; moi je fuis le conflit.",
          lineEn: "A partner's inconsistency; I avoid conflict.",
        },
        {
          speaker: "logos",
          lineFr:
            "L'ombre projetée. On écrit la relation en une note structurée, ou on creuse l'archétype Saboteur / Guerrier sur ta fuite ?",
          lineEn:
            "Projected shadow. Write the relation in a structured note, or dig into Saboteur / Warrior on your avoidance?",
          toolCall: "write_relation_note",
        },
      ],
    },
  };

export function getWelcomePathReferenceScript(
  category?: string,
): WelcomePathReferenceScript | null {
  const normalized = normalizeWelcomePathCategory(category);
  if (!normalized) return null;
  return WELCOME_PATH_REFERENCE_SCRIPTS[normalized] ?? null;
}

export function listWelcomePathReferenceScripts(): WelcomePathReferenceScript[] {
  return LOGOS_WELCOME_PATH_CATEGORIES.map((c) => WELCOME_PATH_REFERENCE_SCRIPTS[c]);
}

const CHARTER_HEADER =
  "\n\n--- CHARTE DIALOGUE WELCOME (guided, injectée app) ---\n";

const CHARTER_BODY_FR = `• R1 : ne jamais annoncer la consultation KB — répondre directement.
• R2 : après le premier tour (first_message), enchaîner avec initiative concrète.
• R3 : tous les 2–3 tours, proposer exactement deux options.
• R4 : UI = phrase sobre + client tool dans le même tour si pertinent.
• R5 : doctrine/archétype (1 phrase) + concret décision/relation/corps dans le même échange.
• R6 : l'utilisateur ne connaît pas les auteurs ni les prismes — PROPOSER les lentilles en langage simple (catalogue KB §0–§2) sans attendre « Jung », « Myss », « Blavatsky ».
• Catégorie du jour : {{category}}. Honorer opening_prompt ci-dessus pour le premier échange uniquement.`;

/** Appends dialogue charter to injected opening_prompt (KB untouched). */
export function appendWelcomeDialogueCharter(
  openingPrompt: string,
  category?: string,
): string {
  const base = openingPrompt.trim();
  const normalized = normalizeWelcomePathCategory(category);
  const categoryLabel = normalized ?? (category?.trim() || "guided");
  if (base.includes("CHARTE DIALOGUE WELCOME")) return base;
  const charter = CHARTER_BODY_FR.replace("{{category}}", categoryLabel);
  return base ? `${base}${CHARTER_HEADER}${charter}` : `${CHARTER_HEADER.trim()}\n${charter}`;
}

export function renderReferenceScriptTurns(
  script: WelcomePathReferenceScript,
  vars: WelcomeScriptVars,
  isFR: boolean,
): { speaker: "logos" | "user"; line: string; toolCall?: string }[] {
  return script.turns.map((t) => ({
    speaker: t.speaker,
    line: interpolateWelcomeScriptLine(isFR ? t.lineFr : t.lineEn, vars),
    toolCall: t.toolCall,
  }));
}

/** Lab default memory hook when user has no memo (R2 still demonstrable). */
export function defaultMemoryHookForCategory(
  category: string | undefined,
  isFR: boolean,
): string {
  const normalized = normalizeWelcomePathCategory(category);
  if (!normalized) {
    return isFR
      ? "Pas de mémoire chargée — on ancre sur le titre du chemin seulement."
      : "No memory loaded — we anchor on the path title only.";
  }
  const stubs: Record<LogosWelcomePathCategory, { fr: string; en: string }> = {
    miroir_relationnel: {
      fr: "Dans ta mémoire, la tension avec ton associé revient depuis trois semaines — pas un détail, un nœud.",
      en: "In your memory, tension with your partner keeps returning for three weeks — not a detail, a knot.",
    },
    cap_decision: {
      fr: "Tu repousses une décision visible depuis dix jours — elle te coûte de l'énergie chaque matin.",
      en: "You've delayed a visible decision for ten days — it costs you energy every morning.",
    },
    signal_ancrage: {
      fr: "Ton corps a signalé trois fois cette semaine avant des échanges à enjeu.",
      en: "Your body signaled three times this week before high-stakes exchanges.",
    },
    interface_perception: {
      fr: "Tu as contourné le même sujet à trois reprises en équipe cette semaine.",
      en: "You dodged the same team topic three times this week.",
    },
    miroir_ombre: {
      fr: "Hier, l'irritation d'un tiers t'a mis en tension — miroir probable.",
      en: "Yesterday a third party's irritation hit you hard — likely a mirror.",
    },
  };
  const s = stubs[normalized];
  return isFR ? s.fr : s.en;
}