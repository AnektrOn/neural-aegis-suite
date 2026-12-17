import type { ToolboxMemberLabCompletion, ToolboxMemberLabItem } from "./toolboxMemberLabModel";

/** Fixtures for the lab — mirror catalog shapes, no DB required. */
export const TOOLBOX_MEMBER_LAB_DEMO_ITEMS: ToolboxMemberLabItem[] = [
  {
    id: "demo-achevement",
    title: "Stopper l'élan coupé",
    title_i18n: { fr: "Stopper l'élan coupé", en: "Stopping Cut Momentum" },
    content_type: "stop_protocol",
    duration: "5 MIN",
    description: "Protocole en 4 temps pour traverser la coupure d'élan.",
    description_i18n: {
      fr: "Protocole en 4 temps pour traverser la coupure d'élan.",
      en: "4-step protocol for a sudden drop in momentum.",
    },
    external_url: null,
    assigned_at: "2026-03-14T08:00:00Z",
    user_delivery_status: "active",
    widget_config: {
      distribution_mode: "individual",
      why_this_for_you:
        "Quand ta clarté doit devenir un geste, le Saboteur coupe l'élan avant la fin. Ici, tu vises l'achèvement simple.",
      why_this_for_you_i18n: {
        fr: "Quand ta clarté doit devenir un geste, le Saboteur coupe l'élan avant la fin. Ici, tu vises l'achèvement simple.",
        en: "When clarity must become a move, the Saboteur cuts momentum before the finish. Here you aim for simple completion.",
      },
      shadow_targets: ["saboteur"],
      archetype_targets: ["mystic", "sage"],
      mechanism_tag: "shock_freeze",
      mode: "timed",
      step_duration_sec: 75,
      steps: [
        {
          title: "Repérer la coupure",
          hint: "Note l'instant précis où l'envie de tout fermer ou de remettre à plus tard apparaît.",
          title_i18n: { fr: "Repérer la coupure", en: "Spot the Cut-Off" },
          hint_i18n: {
            fr: "Note l'instant précis où l'envie de tout fermer ou de remettre à plus tard apparaît.",
            en: "Notice the exact moment the urge to close everything or put it off appears.",
          },
        },
        {
          title: "Revenir dans le souffle",
          hint: "Reste assise cinq respirations sans toucher à l'écran ni justifier l'arrêt.",
          title_i18n: { fr: "Revenir dans le souffle", en: "Return to the Breath" },
          hint_i18n: {
            fr: "Reste assise cinq respirations sans toucher à l'écran ni justifier l'arrêt.",
            en: "Sit for five breaths without touching the screen or justifying stopping.",
          },
        },
        {
          title: "Choisir le dernier pas",
          hint: "Isole la plus petite action qui permet de clore proprement ce que tu as ouvert.",
          title_i18n: { fr: "Choisir le dernier pas", en: "Pick the Final Step" },
          hint_i18n: {
            fr: "Isole la plus petite action qui permet de clore proprement ce que tu as ouvert.",
            en: "Isolate the smallest action that lets you cleanly close what you opened.",
          },
        },
        {
          title: "Valider tel quel",
          hint: "Exécute ce dernier pas maintenant et accepte qu'il soit simple plutôt que parfait.",
          title_i18n: { fr: "Valider tel quel", en: "Finish As Is" },
          hint_i18n: {
            fr: "Exécute ce dernier pas maintenant et accepte qu'il soit simple plutôt que parfait.",
            en: "Do that final step now and accept it being simple rather than perfect.",
          },
        },
      ],
    },
  },
  {
    id: "demo-decision",
    title: "Reprendre la main sur un choix en attente",
    title_i18n: {
      fr: "Reprendre la main sur un choix en attente",
      en: "Reclaiming a Waiting Choice",
    },
    content_type: "journal_prompt",
    duration: "5 MIN",
    description: null,
    external_url: null,
    assigned_at: "2026-03-14T08:01:00Z",
    user_delivery_status: "active",
    widget_config: {
      distribution_mode: "individual",
      why_this_for_you: "Une décision ouverte attend encore ; tu veux reprendre la main sans te laisser retenir.",
      why_this_for_you_i18n: {
        fr: "Une décision ouverte attend encore ; tu veux reprendre la main sans te laisser retenir.",
        en: "An open decision still waits; you want to reclaim ownership without being held back.",
      },
      shadow_targets: ["saboteur", "victim"],
      archetype_targets: ["mystic", "sage"],
      prompt: "Quel est le plus petit critère concret pour trancher cette semaine ?",
    },
  },
  {
    id: "demo-nuits",
    title: "Apaiser la tension des nuits courtes",
    title_i18n: {
      fr: "Apaiser la tension des nuits courtes",
      en: "Easing Short-Night Tension",
    },
    content_type: "breathwork",
    duration: "5 MIN",
    description: null,
    external_url: null,
    assigned_at: "2026-03-14T08:02:00Z",
    user_delivery_status: "active",
    widget_config: {
      distribution_mode: "individual",
      why_this_for_you: "Quand les nuits raccourcissent, tu t'appuies sur le Guérisseur pour une stabilité sobre.",
      why_this_for_you_i18n: {
        fr: "Quand les nuits raccourcissent, tu t'appuies sur le Guérisseur pour une stabilité sobre.",
        en: "When nights shorten, you lean on the Healer for steady stability.",
      },
      shadow_targets: ["child", "victim"],
      archetype_targets: ["healer", "mystic"],
      exocortex_organ: "vortex_emergency",
      pillar: "homeostasie_nerveuse",
      mechanism_tag: "vagal_brake",
      cycles: 20,
      breath_in_sec: 4,
      pause1_sec: 2,
      breath_out_sec: 6,
      pause2_sec: 2,
    },
  },
  {
    id: "demo-elan",
    title: "Ancrer ta régularité sans te négocier",
    title_i18n: {
      fr: "Ancrer ta régularité sans te négocier",
      en: "Anchoring Consistency Without Bargaining",
    },
    content_type: "affirmations",
    duration: "5 MIN",
    description: null,
    external_url: null,
    assigned_at: "2026-03-14T08:03:00Z",
    user_delivery_status: "active",
    widget_config: {
      distribution_mode: "individual",
      why_this_for_you: "Quand l'urgence négocie ton espace, tu rappelles ta juste mesure.",
      why_this_for_you_i18n: {
        fr: "Quand l'urgence négocie ton espace, tu rappelles ta juste mesure.",
        en: "When urgency bargains for your space, you recall your true measure.",
      },
      shadow_targets: ["prostitute", "saboteur"],
      archetype_targets: ["sage", "healer"],
      duration_min: 5,
      affirmations: ["Je termine ce que j'ouvre avant de passer à autre chose."],
    },
  },
  {
    id: "demo-arsenal-body",
    title: "Scan corporel de base",
    title_i18n: { fr: "Scan corporel de base", en: "Basic body scan" },
    content_type: "body_scan",
    duration: "8 MIN",
    description: "Banque globale — sans prescription personnelle.",
    external_url: null,
    assigned_at: "2026-03-10T10:00:00Z",
    user_delivery_status: "active",
    widget_config: {
      distribution_mode: "global",
    },
  },
  {
    id: "demo-arsenal-viz",
    title: "Visualisation d'ancrage",
    title_i18n: { fr: "Visualisation d'ancrage", en: "Grounding visualization" },
    content_type: "visualization",
    duration: "8 MIN",
    description: null,
    external_url: null,
    assigned_at: "2026-03-10T10:01:00Z",
    user_delivery_status: "active",
    widget_config: {},
  },
];

export const TOOLBOX_MEMBER_LAB_DEMO_COMPLETIONS: ToolboxMemberLabCompletion[] = [
  { assignment_id: "demo-elan", status: "completed" },
];
