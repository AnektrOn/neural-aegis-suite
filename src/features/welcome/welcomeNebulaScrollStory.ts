/**
 * Chronologie du mot sur la landing — calée sur les blocs texte de `WelcomeView`.
 *
 * Ch.1 `#welcome-hero`        → AEGIS à droite (tenu un peu au-delà du hero)
 * Transition douce            → morph AEGIS → LOGOS (overlap avant la démo)
 * Ch.2–fin `#tarifs`          → LOGOS à gauche, aussi longtemps que le chapitre AEGIS
 * Réint. `#faq`               → dissolve LOGOS puis AEGIS au centre
 */

import {
  getWelcomeNebulaWordScale,
  getWelcomeNebulaWorldLayout,
  isWelcomeNebulaMobileViewport,
  readWelcomeNebulaViewport,
  type WelcomeNebulaWorldAnchor,
} from "./welcomeNebulaWordLayout";

export interface WelcomeNebulaWordState {
  text: string;
  offsetX: number;
  offsetY: number;
  reveal: number;
  scale: number;
}

function pinToCenter(
  state: Omit<WelcomeNebulaWordState, "scale"> & { scale?: number },
  center: WelcomeNebulaWorldAnchor,
  scale: number,
): WelcomeNebulaWordState {
  return {
    text: state.text,
    reveal: state.reveal,
    offsetX: center.offsetX,
    offsetY: center.offsetY,
    scale,
  };
}

export const WELCOME_NEBULA_SECTION_IDS = {
  hero: "welcome-hero",
  demo: "demo-vocale",
  rupture: "rupture-vocale",
  faq: "faq",
} as const;

/** Sticky header landing (~4.5rem) + ligne de lecture */
const STICKY_HEADER_PX = 72;

export interface WelcomeNebulaSectionSpan {
  top: number;
  bottom: number;
  height: number;
}

export function measureWelcomeSection(el: HTMLElement): WelcomeNebulaSectionSpan {
  const rect = el.getBoundingClientRect();
  const top =
    rect.top +
    (typeof window !== "undefined" ? window.scrollY : 0) -
    (typeof document !== "undefined"
      ? document.documentElement.clientTop
      : 0);
  const height = rect.height;
  return { top, bottom: top + height, height };
}

/** Point vertical dans la page qui « lit » le contenu (sous le header). */
export function welcomeNebulaFocusY(scrollY: number, vh: number): number {
  return scrollY + STICKY_HEADER_PX + vh * 0.34;
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

/** Ken Perlin smootherstep — transitions section plus douces */
function smootherstep(t: number): number {
  const x = clamp01(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

type SectionEl = HTMLElement | null;

export function computeWelcomeNebulaWordState(
  sections: {
    hero: SectionEl;
    demo: SectionEl;
    rupture: SectionEl;
    faq: SectionEl;
  },
  scrollY: number = typeof window !== "undefined" ? window.scrollY : 0,
  vh: number = typeof window !== "undefined" ? window.innerHeight : 800,
): WelcomeNebulaWordState {
  const viewport = readWelcomeNebulaViewport();
  const mobile = isWelcomeNebulaMobileViewport(viewport);
  const wordScale = getWelcomeNebulaWordScale(viewport);
  const { right, left, center } = getWelcomeNebulaWorldLayout(viewport);
  const finalize = (
    state: Omit<WelcomeNebulaWordState, "scale">,
  ): WelcomeNebulaWordState =>
    mobile
      ? pinToCenter(state, center, wordScale)
      : { ...state, scale: wordScale };

  const fallback: WelcomeNebulaWordState = finalize({
    text: "AEGIS",
    ...right,
    reveal: 1,
  });

  const { hero, demo, faq } = sections;
  if (!hero || !demo || !faq) return fallback;

  const h = measureWelcomeSection(hero);
  const d = measureWelcomeSection(demo);
  const f = measureWelcomeSection(faq);

  const focus = welcomeNebulaFocusY(scrollY, vh);

  const morphStart = h.bottom - Math.min(vh * 0.14, h.height * 0.12);
  const morphEnd = d.top + d.height * 0.72;

  if (focus < morphStart) {
    return finalize({ text: "AEGIS", ...right, reveal: 1 });
  }

  if (focus < morphEnd) {
    const morphT = smootherstep((focus - morphStart) / Math.max(1, morphEnd - morphStart));
    const text = morphT >= 0.48 ? "LOGOS" : "AEGIS";
    if (mobile) {
      return finalize({
        text,
        offsetX: center.offsetX,
        offsetY: center.offsetY,
        reveal: 1,
      });
    }
    return finalize({
      text,
      offsetX: lerp(right.offsetX, left.offsetX, morphT),
      offsetY: lerp(right.offsetY, left.offsetY, morphT),
      reveal: 1,
    });
  }

  /** LOGOS tenu jusqu’à l’entrée FAQ — équivalent « chapitre long » comme AEGIS + contenu intermédiaire */
  const logosHoldEnd = f.top + Math.min(f.height * 0.12, vh * 0.08);

  if (focus < logosHoldEnd) {
    return finalize({ text: "LOGOS", ...left, reveal: 1 });
  }

  const reintStart = logosHoldEnd;
  const reintEnd =
    f.top + Math.min(f.height * 0.45, vh * 0.38);

  if (focus < reintEnd) {
    const reintT = smootherstep((focus - reintStart) / Math.max(1, reintEnd - reintStart));
    if (mobile) {
      return finalize({
        text: reintT >= 0.42 ? "AEGIS" : "LOGOS",
        offsetX: center.offsetX,
        offsetY: center.offsetY,
        reveal: 1,
      });
    }
    const text = reintT >= 0.42 ? "AEGIS" : "LOGOS";
    const mixT = reintT >= 0.42 ? smootherstep((reintT - 0.42) / 0.58) : 0;
    return finalize({
      text,
      offsetX: lerp(left.offsetX, center.offsetX, mixT),
      offsetY: lerp(left.offsetY, center.offsetY, mixT),
      reveal: 1,
    });
  }

  return finalize({ text: "AEGIS", ...center, reveal: 1 });
}

export function queryWelcomeNebulaSections(): {
  hero: SectionEl;
  demo: SectionEl;
  rupture: SectionEl;
  faq: SectionEl;
} {
  if (typeof document === "undefined") {
    return { hero: null, demo: null, rupture: null, faq: null };
  }
  const ids = WELCOME_NEBULA_SECTION_IDS;
  return {
    hero: document.getElementById(ids.hero),
    demo: document.getElementById(ids.demo),
    rupture: document.getElementById(ids.rupture),
    faq: document.getElementById(ids.faq),
  };
}