import type { ReactNode, MutableRefObject } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  toolboxNebulaModalCanvasClass,
  toolboxNebulaModalShellClass,
} from "@/features/toolbox/ui/toolboxNebulaOverlayClasses";
import {
  ToolboxParticleEngine,
  type ToolboxV3Drive,
} from "./ToolboxParticleEngine";
import type { ToolboxShapeId } from "../toolboxParticleShapes";
import { ToolboxOverlayChrome } from "./ToolboxOverlayChrome";

interface ToolboxParticleShellProps {
  driveRef: MutableRefObject<ToolboxV3Drive>;
  variant?: "modal" | "panel";
  embedded?: boolean;
  label?: string;
  children: ReactNode;
  className?: string;
  figure?: string;
  overlay?: "chrome" | "split";
  baseHue?: number;
  hueVariance?: number;
  initialShape?: ToolboxShapeId;
  headerControls?: ReactNode;
}

export function ToolboxParticleShell({
  driveRef,
  variant = "panel",
  embedded = false,
  label = "Particules",
  children,
  className,
  overlay = "chrome",
  baseHue = 185,
  hueVariance = 14,
  initialShape = "sphere",
  headerControls,
}: ToolboxParticleShellProps) {
  const isModal = variant === "modal";
  const isLungAnatomy = initialShape === "lungs";
  const frameClass = cn(
    "relative overflow-hidden",
    isModal
      ? cn(toolboxNebulaModalShellClass, "h-full rounded-none")
      : cn(
          "rounded-xl border border-violet-500/25",
          embedded ? "min-h-[min(52dvh,520px)]" : "min-h-[min(72dvh,680px)]",
        ),
    overlay === "split" && !isModal && "flex flex-col",
    overlay === "split" && isModal && toolboxNebulaModalShellClass,
    className,
  );

  const underlay = isLungAnatomy ? (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 bg-black" />
  ) : (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_rgba(10,6,22,0.95)_0%,_rgba(3,2,8,0.98)_75%)]"
    />
  );

  const engineChrome = (
    <>
      {headerControls ? (
        <div className="pointer-events-none absolute inset-x-0 top-3 z-20 flex justify-between gap-3 px-4">
          {headerControls}
        </div>
      ) : null}
      <div
        className={cn(
          "absolute left-1/2 z-10 -translate-x-1/2",
          headerControls ? "top-12" : "top-2",
        )}
      >
        <Badge
          variant="secondary"
          className="border-violet-400/25 bg-black/40 text-[10px] uppercase tracking-wider text-violet-100 backdrop-blur-sm"
        >
          {label}
        </Badge>
      </div>
    </>
  );

  const engine = (
    <ToolboxParticleEngine
      driveRef={driveRef}
      className="absolute inset-0 z-[1]"
      baseHue={baseHue}
      hueVariance={hueVariance}
      initialShape={initialShape}
    >
      {engineChrome}
    </ToolboxParticleEngine>
  );

  if (overlay === "split") {
    const canvasClass = isModal
      ? cn(toolboxNebulaModalCanvasClass, "overflow-hidden")
      : "relative min-h-0 flex-1";
    const panelClass = isModal
      ? "relative z-10 min-h-[min(30dvh,12rem)] flex-[1_1_auto] overflow-y-auto border-t border-border/25 bg-background/75 p-2.5 backdrop-blur-md sm:p-3 [-webkit-overflow-scrolling:touch]"
      : "relative z-10 flex-[0_0_min(48%,28rem)] min-h-[14rem] max-h-[52%] shrink-0 overflow-y-auto border-t border-border/25 bg-background/70 p-3 backdrop-blur-md sm:p-4 [-webkit-overflow-scrolling:touch]";

    return (
      <div className={frameClass}>
        <div className={canvasClass}>
          {underlay}
          {engine}
        </div>
        <div data-slot="toolbox-split-panel" className={panelClass}>
          {children}
        </div>
      </div>
    );
  }

  if (isModal) {
    return (
      <div className={frameClass}>
        <div className={cn(toolboxNebulaModalCanvasClass, "overflow-hidden")}>
          {underlay}
          {engine}
        </div>
        <ToolboxOverlayChrome variant="modal">{children}</ToolboxOverlayChrome>
      </div>
    );
  }

  return (
    <div className={frameClass}>
      {underlay}
      <ToolboxParticleEngine
        driveRef={driveRef}
        className="z-[1]"
        baseHue={baseHue}
        hueVariance={hueVariance}
        initialShape={initialShape}
      >
        {engineChrome}
        <ToolboxOverlayChrome variant="panel">{children}</ToolboxOverlayChrome>
      </ToolboxParticleEngine>
    </div>
  );
}