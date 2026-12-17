import { Link } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Box,
  Film,
  Droplets,
  ListChecks,
  Map,
  Scan,
  Sparkles,
  Waves,
  Wind,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

type DevFeature = {
  path: string;
  /** Lien externe (ex. Remotion Studio) — prioritaire sur `path`. */
  externalHref?: string;
  title: string;
  titleEn: string;
  blurb: string;
  blurbEn: string;
  status: "active" | "playground" | "film";
  tags: string[];
  icon: typeof Sparkles;
  accent: string;
};

const FEATURES: DevFeature[] = [
  {
    path: "/dev/jung-glossary",
    title: "Codex Doctrinal — Jung",
    titleEn: "Doctrinal Codex — Jung",
    blurb: "L'Homme à la découverte de son âme — 5 piliers, 20 concepts, modes Codex & Atlas, boussole typologique.",
    blurbEn: "The Undiscovered Self & Soul — 5 pillars, 20 concepts, Codex & Atlas modes, typology compass.",
    status: "active",
    tags: ["doctrine", "carl-jung", "codex", "atlas"],
    icon: BookOpen,
    accent: "from-amber-500/25 to-stone-500/10",
  },
  {
    path: "/dashboard",
    title: "Bio-Executive Dashboard",
    titleEn: "Bio-Executive Dashboard",
    blurb: "Prod — exocortex, données Supabase, tuiles desktop. Point d’entrée utilisateur.",
    blurbEn: "Production — exocortex, live Supabase, desktop tiles. User entry point.",
    status: "active",
    tags: ["dashboard", "exocortex", "prod"],
    icon: Activity,
    accent: "from-emerald-500/20 to-amber-500/5",
  },
  {
    path: "/dev/aegis-dashboard",
    title: "Hero Lab (fixtures)",
    titleEn: "Hero Lab (fixtures)",
    blurb: "Éditeur de layout héros + mock — ne remplace pas /dashboard.",
    blurbEn: "Hero layout editor + mocks — not a substitute for /dashboard.",
    status: "playground",
    tags: ["hero-lab", "fixtures"],
    icon: Activity,
    accent: "from-stone-500/15 to-emerald-500/5",
  },
  {
    path: "/dev/practices-hub",
    title: "Hub Pratiques (lab)",
    titleEn: "Practices hub (lab)",
    blurb: "Refonte UI/UX du hub — millière, verre, carousel focus. /pratiques intact.",
    blurbEn: "Hub UI/UX lab — millière, glass, focus carousel. /pratiques untouched.",
    status: "playground",
    tags: ["hub", "glass", "carousel"],
    icon: ListChecks,
    accent: "from-amber-500/20 to-stone-500/5",
  },
  {
    path: "/dev/liquid-glass",
    title: "Liquid Glass (Tahoe)",
    titleEn: "Liquid Glass (Tahoe)",
    blurb: "Apple Tahoe refraction — boutons et surfaces en verre liquide.",
    blurbEn: "Apple Tahoe refraction — liquid glass buttons and surfaces.",
    status: "playground",
    tags: ["glass", "button"],
    icon: Droplets,
    accent: "from-sky-500/20 to-stone-500/5",
  },
  {
    path: "/dev/dien-chan",
    title: "Diện Chẩn",
    titleEn: "Dien Chan",
    blurb: "Carte faciale 3D, points BQC, protocoles et playback.",
    blurbEn: "3D face map, BQC points, protocols and playback.",
    status: "active",
    tags: ["three.js", "wireframe", "BQC"],
    icon: Map,
    accent: "from-teal-500/20 to-cyan-500/5",
  },
  {
    path: "/dev/body-scan",
    title: "Body Scan",
    titleEn: "Body Scan",
    blurb: "Figure skinned Mixamo Xbot + zones de scan corporelles.",
    blurbEn: "Mixamo Xbot skinned figure + body-scan zones.",
    status: "active",
    tags: ["GLTF", "skinning", "toolbox"],
    icon: Scan,
    accent: "from-emerald-500/20 to-lime-500/5",
  },
  {
    path: "/dev/prism-landing",
    title: "Landing monolithes",
    titleEn: "Monolith landing",
    blurb: "Scène brouillard / eau / lumière creuse — réglages, stamps, screenshot.",
    blurbEn: "Fog, water, gap light scene — tuning panel, stamps, screenshot.",
    status: "film",
    tags: ["R3F", "landing", "GLB"],
    icon: Sparkles,
    accent: "from-amber-500/20 to-orange-500/5",
  },
  {
    path: "/dev/prism-landing-r3f",
    title: "Landing R3F (MVP)",
    titleEn: "R3F landing (MVP)",
    blurb: "Route reconstruction : Theatre.js, godrays three-good-godrays, bloom — sans toucher la golden.",
    blurbEn: "Reconstruction route: Theatre.js, three-good-godrays, bloom — golden reference untouched.",
    status: "active",
    tags: ["R3F", "theatre", "godrays"],
    icon: Sparkles,
    accent: "from-violet-500/20 to-fuchsia-500/5",
  },
  {
    path: "/dev/prism-landing-opt",
    title: "Landing monolithes (perf)",
    titleEn: "Monolith landing (perf)",
    blurb: "Même scène que la golden route — profil optimized (DPR adaptatif, throttle idle, pause onglet).",
    blurbEn: "Same scene as golden — optimized profile (adaptive DPR, idle throttle, tab pause).",
    status: "film",
    tags: ["landing", "perf", "WebGL"],
    icon: Sparkles,
    accent: "from-lime-500/20 to-emerald-500/5",
  },
  {
    path: "/dev/prism-layout",
    title: "Layout & travelling",
    titleEn: "Layout & camera travel",
    blurb: "Vue du haut : placer cube, marbre, piliers — keyframes caméra et simulation.",
    blurbEn: "Top-down layout editor — scene anchors, camera keyframes, path playback.",
    status: "film",
    tags: ["layout", "camera", "JSON"],
    icon: Map,
    accent: "from-sky-500/20 to-indigo-500/5",
  },
  {
    path: "/dev/shattered-cube",
    title: "Monolithe défragmenté",
    titleEn: "Defrag monolith",
    blurb: "Basalte en grille, explosion supernova, cœur émetteur — presets froids.",
    blurbEn: "Basalt grid, supernova blast, emitter core — cold presets.",
    status: "playground",
    tags: ["instancing", "procédural", "PBR"],
    icon: Box,
    accent: "from-sky-500/20 to-zinc-500/5",
  },
  {
    path: "/dev/intro-v2",
    title: "Intro v2",
    titleEn: "Intro v2",
    blurb: "Pluie d'idées, retour à soi, champ morphique, osmose.",
    blurbEn: "Meteor shower, return to self, morphic field, osmosis.",
    status: "film",
    tags: ["WebGL", "R3F", "story"],
    icon: Wind,
    accent: "from-rose-500/20 to-fuchsia-500/5",
  },
  {
    path: "/dev/intro-v2/sculpture",
    title: "Sculpture liquide (scène 2)",
    titleEn: "Liquid sculpture (scene 2)",
    blurb: "Hero WebGL2 particules — curseur liquide, réglages en direct.",
    blurbEn: "WebGL2 particle hero — liquid cursor, live tuning.",
    status: "playground",
    tags: ["WebGL2", "GPGPU", "tuning"],
    icon: Sparkles,
    accent: "from-cyan-500/20 to-amber-500/5",
  },
  {
    path: "/dev/intro-v2/flow",
    title: "Flux GPGPU (scène 3)",
    titleEn: "GPGPU flow (scene 3)",
    blurb: "Curl noise + DOF — panneau de réglages et export JSON.",
    blurbEn: "Curl noise + DOF — tuning panel and JSON export.",
    status: "playground",
    tags: ["R3F", "GPGPU", "DOF"],
    icon: Waves,
    accent: "from-violet-500/20 to-indigo-500/5",
  },
  {
    path: "/dev/storytelling",
    title: "Storytelling",
    titleEn: "Storytelling",
    blurb: "Chapitres narratifs 3D (brouillard, réseau, gourde…).",
    blurbEn: "Narrative 3D chapters (fog, network, gourd…).",
    status: "active",
    tags: ["R3F", "chapters", "GLB"],
    icon: Film,
    accent: "from-amber-500/20 to-orange-500/5",
  },
  {
    path: "/dev/promote",
    title: "Promote",
    titleEn: "Promote",
    blurb: "Film promo scène par scène (phone chrome + director HUD).",
    blurbEn: "Scene-by-scene promo film (phone chrome + director HUD).",
    status: "film",
    tags: ["scenes", "HUD", "demo"],
    icon: Film,
    accent: "from-rose-500/20 to-pink-500/5",
  },
  {
    path: "",
    externalHref: "http://localhost:3000",
    title: "AEGIS Video — Remotion Studio",
    titleEn: "AEGIS Video — Remotion Studio",
    blurb: "Preview / export : `npm run video:dev` → Scenes → Scene-* (layout chargé depuis dev/layouts/*.json).",
    blurbEn: "Preview / export: `npm run video:dev` → Scenes → Scene-* (layout from dev/layouts/*.json).",
    status: "film",
    tags: ["remotion", "studio"],
    icon: Film,
    accent: "from-stone-600/25 to-stone-900/40",
  },
  {
    path: "/dev/quantum-nebula",
    title: "Quantum Nebula",
    titleEn: "Quantum Nebula",
    blurb: "Tuning audio / visuel de la nébuleuse générative.",
    blurbEn: "Audio / visual tuning for the generative nebula.",
    status: "playground",
    tags: ["particles", "audio", "WebGL"],
    icon: Waves,
    accent: "from-sky-500/20 to-indigo-500/5",
  },
  {
    path: "/dev/toolbox-nebula",
    title: "Toolbox × Nebula",
    titleEn: "Toolbox × Nebula",
    blurb: "Exercices toolbox branchés sur les presets nébuleuse.",
    blurbEn: "Toolbox exercises wired to nebula presets.",
    status: "playground",
    tags: ["toolbox", "presets", "widgets"],
    icon: Sparkles,
    accent: "from-violet-500/20 to-fuchsia-500/5",
  },
  {
    path: "/dev/toolbox-member",
    title: "Toolbox Membre — Cercle",
    titleEn: "Member Toolbox — Circle",
    blurb: "Refonte UX (Cercle → Sceau → Opération). Lab hors /toolbox prod.",
    blurbEn: "UX redesign (Circle → Seal → Operation). Lab outside prod /toolbox.",
    status: "playground",
    tags: ["toolbox", "member", "ux"],
    icon: ListChecks,
    accent: "from-amber-500/25 to-yellow-500/10",
  },
  {
    path: "/dev/toolbox-type-design",
    title: "Toolbox — Design par type",
    titleEn: "Toolbox — Per-type design",
    blurb: "Un slug à la fois (plein écran), familles séparées — revue design avant prod.",
    blurbEn: "One slug at a time (fullscreen), split by family — design review before prod.",
    status: "playground",
    tags: ["toolbox", "design", "presets"],
    icon: Sparkles,
    accent: "from-emerald-500/20 to-teal-500/5",
  },
  {
    path: "/dev/logos",
    title: "LOGOS (lab)",
    titleEn: "LOGOS (lab)",
    blurb: "Doublon Welcome → Agent — 3 cartes verre (nébule Welcome / carte) + choix chemin.",
    blurbEn: "Welcome → Agent duplicate — 3 glass cards (Welcome nebula per tile) + path picker.",
    status: "playground",
    tags: ["logos", "welcome", "voice"],
    icon: Waves,
    accent: "from-amber-500/25 to-orange-500/10",
  },
  {
    path: "/dev/logos-onboarding-report",
    title: "LOGOS — Onboarding Report",
    titleEn: "LOGOS — Onboarding Report",
    blurb: "Débrief vocal 30 min (agent global) — sans choix de chemin, variables onboarding_report.",
    blurbEn: "30 min voice debrief (global agent) — no path picker, onboarding_report session vars.",
    status: "playground",
    tags: ["logos", "onboarding", "voice"],
    icon: Waves,
    accent: "from-teal-500/25 to-cyan-500/10",
  },
  {
    path: "/dev/logos-choices",
    title: "LOGOS — choix UI",
    titleEn: "LOGOS — choice UI",
    blurb: "Cover-flow Persona (Myss / Jung / Blavatsky) pour propose_actionable_choices.",
    blurbEn: "Persona cover-flow (Myss / Jung / Blavatsky) for propose_actionable_choices.",
    status: "playground",
    tags: ["logos", "cover-flow", "persona"],
    icon: ListChecks,
    accent: "from-amber-500/20 to-stone-500/10",
  },
  {
    path: "/dev/logos-workflow",
    title: "LOGOS — workflow",
    titleEn: "LOGOS — workflow",
    blurb: "Sans voix : intents triage → edges → client tools (toolbox / check-in / analyse) + trigger log.",
    blurbEn: "No voice: triage intents → edges → client tools (toolbox / check-in / analyse) + trigger log.",
    status: "playground",
    tags: ["logos", "workflow", "tools"],
    icon: Activity,
    accent: "from-amber-500/25 to-rose-500/10",
  },
  {
    path: "/dev/aegis-core",
    title: "Aegis Core",
    titleEn: "Aegis Core",
    blurb: "Évolution céleste — états seed / emerging / evolved.",
    blurbEn: "Celestial evolution — seed / emerging / evolved states.",
    status: "playground",
    tags: ["3D", "evolution"],
    icon: Box,
    accent: "from-slate-500/20 to-zinc-500/5",
  },
];

const STATUS_LABEL: Record<DevFeature["status"], { fr: string; en: string }> = {
  active: { fr: "En cours", en: "Active" },
  playground: { fr: "Playground", en: "Playground" },
  film: { fr: "Film", en: "Film" },
};

export default function DevLabPage() {
  const { locale } = useLanguage();
  const isFR = locale === "fr";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"
      />

      <header className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
          <Button variant="ghost" size="icon" asChild className="shrink-0">
            <Link to="/" aria-label={isFR ? "Retour" : "Back"}>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Dev lab
            </p>
            <h1 className="truncate text-base font-semibold tracking-tight">
              {isFR ? "Features en cours" : "Work in progress"}
            </h1>
          </div>
          <Badge variant="outline" className="hidden sm:inline-flex font-mono text-[10px]">
            {FEATURES.length} previews
          </Badge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <p className="mb-8 max-w-2xl text-sm text-muted-foreground">
          {isFR
            ? "Hub des prototypes /dev — Diện Chẩn, body scan, storytelling, promote, nébuleuses."
            : "Hub for /dev prototypes — Dien Chan, body scan, storytelling, promote, nebulas."}
        </p>

        <ul className="grid gap-3 sm:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <li key={feature.externalHref ?? feature.path}>
                {feature.externalHref ? (
                  <a
                    href={feature.externalHref}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/70 bg-card/40 p-4 transition",
                      "hover:border-primary/40 hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    )}
                  >
                    {cardInner(feature, Icon, isFR)}
                  </a>
                ) : (
                <Link
                  to={feature.path}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/70 bg-card/40 p-4 transition",
                    "hover:border-primary/40 hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  )}
                >
                  {cardInner(feature, Icon, isFR)}
                </Link>
                )}
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}

function cardInner(
  feature: DevFeature,
  Icon: DevFeature["icon"],
  isFR: boolean,
) {
  return (
                <>
                  <div
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80 transition group-hover:opacity-100",
                      feature.accent,
                    )}
                  />
                  <div className="relative flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background/60">
                      <Icon className="h-4 w-4 text-foreground/80" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h2 className="truncate text-sm font-semibold tracking-tight">
                          {isFR ? feature.title : feature.titleEn}
                        </h2>
                        <Badge
                          variant="secondary"
                          className="shrink-0 text-[10px] font-normal"
                        >
                          {isFR
                            ? STATUS_LABEL[feature.status].fr
                            : STATUS_LABEL[feature.status].en}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {isFR ? feature.blurb : feature.blurbEn}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {feature.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border/50 bg-background/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="ml-auto inline-flex items-center gap-0.5 text-[10px] text-muted-foreground opacity-0 transition group-hover:opacity-100">
                          {feature.externalHref ?? feature.path}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </>
  );
}
