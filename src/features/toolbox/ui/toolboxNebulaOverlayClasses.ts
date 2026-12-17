import { cn } from "@/lib/utils";
import { hslWithAlpha, sceneColorForIndex } from "./toolboxPhaseColors";

/** Readable text over particle/matter canvas (tray uses bg-background/70). */
export const toolboxNebulaOverlayRootClass = "space-y-2 px-1 pb-1 pt-0.5";

/**
 * Modal exercise layout: visual band + control band (never center mesh on full device).
 * Row 1 = WebGL only; row 2 = tray (scrollable, always in layout flow).
 */
export const toolboxNebulaModalShellClass =
  "grid h-full min-h-0 max-h-full w-full grid-rows-[minmax(0,1fr)_auto] overflow-hidden";

/** Matter / particles render only inside this band. */
export const toolboxNebulaModalVisualClass =
  "relative isolate min-h-0 w-full min-h-[min(28dvh,13rem)] max-h-[min(40dvh,18rem)] overflow-hidden sm:max-h-none sm:min-h-[min(32dvh,15rem)]";

/** Chrome tray — grows with content, capped so row 1 keeps space. */
export const toolboxNebulaModalControlsClass =
  "w-full min-h-0 shrink-0 border-t border-border/25 bg-background/50";

/** Journal / stream: cap mesh on mobile; writing band gets remaining height. */
export const toolboxNebulaModalSplitShellClass =
  "grid h-full min-h-0 max-h-full w-full grid-rows-[minmax(0,min(30dvh,12.5rem))_minmax(0,1fr)] overflow-hidden sm:grid-rows-[minmax(min(34dvh,15rem),1fr)_minmax(min(28dvh,12rem),auto)]";

export const toolboxNebulaModalSplitVisualClass =
  "relative isolate min-h-0 max-h-[min(30dvh,12.5rem)] w-full overflow-hidden sm:max-h-none";

export const toolboxNebulaModalSplitPanelClass =
  "flex min-h-0 w-full flex-col overflow-hidden border-t border-border/30 bg-background/90 p-2.5 backdrop-blur-md sm:p-3";

/** @deprecated use toolboxNebulaModalVisualClass */
export const toolboxNebulaModalCanvasClass = toolboxNebulaModalVisualClass;

/** @deprecated use toolboxNebulaModalControlsClass */
export const toolboxNebulaModalPanelClass = toolboxNebulaModalControlsClass;

export const toolboxNebulaOverlayTextShadowClass =
  "drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]";

export const toolboxNebulaMicroLabelClass =
  "text-[10px] uppercase tracking-[0.35em] text-muted-foreground/90";

export const toolboxNebulaHeadlineClass =
  "mt-0.5 font-cinzel text-lg text-foreground";

export const toolboxNebulaInstructionClass =
  "mx-auto mt-0.5 w-full max-w-none text-left text-sm leading-relaxed text-muted-foreground";

/** Scrollable body copy inside nebula overlay tray. */
export const toolboxNebulaProseScrollClass =
  "max-h-[min(24dvh,10rem)] sm:max-h-[min(28dvh,12rem)] overflow-y-auto overscroll-contain pr-1 [-webkit-overflow-scrolling:touch]";

export const toolboxNebulaMetaClass =
  "mt-0.5 text-[11px] tabular-nums text-muted-foreground/75";

export function toolboxNebulaScenePillClass(active: boolean, done: boolean, accent: string) {
  return cn(
    "rounded-full px-1.5 py-0.5 text-[9px] transition-colors border",
    active
      ? "text-primary-foreground border-transparent"
      : done
        ? "border-border/25 text-muted-foreground"
        : "border-border/15 text-muted-foreground/60",
  );
}

export function toolboxNebulaScenePillStyle(active: boolean, accent: string) {
  if (!active) return undefined;
  return {
    backgroundColor: hslWithAlpha(accent, 0.55),
    borderColor: hslWithAlpha(accent, 0.35),
  } as const;
}

export function accentForSceneIndex(index: number) {
  return sceneColorForIndex(index);
}