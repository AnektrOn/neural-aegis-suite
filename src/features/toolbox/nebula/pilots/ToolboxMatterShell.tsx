import type { ReactNode, MutableRefObject } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  toolboxNebulaModalShellClass,
  toolboxNebulaModalSplitPanelClass,
  toolboxNebulaModalSplitShellClass,
  toolboxNebulaModalSplitVisualClass,
  toolboxNebulaModalVisualClass,
} from "@/features/toolbox/ui/toolboxNebulaOverlayClasses";
import { ToolboxMatterEngine, type ToolboxMatterDrive } from "./ToolboxMatterEngine";
import { ToolboxOverlayChrome } from "./ToolboxOverlayChrome";

interface ToolboxMatterShellProps {
  driveRef: MutableRefObject<ToolboxMatterDrive>;
  variant?: "modal" | "panel";
  embedded?: boolean;
  overlay?: "chrome" | "split";
  children: ReactNode;
  className?: string;
}

function MatterVisualBand({
  driveRef,
  underlay,
  badge,
}: {
  driveRef: MutableRefObject<ToolboxMatterDrive>;
  underlay: ReactNode;
  badge: ReactNode;
}) {
  return (
    <div className={toolboxNebulaModalVisualClass}>
      {underlay}
      <ToolboxMatterEngine driveRef={driveRef} className="absolute inset-0 z-[1]">
        {badge}
      </ToolboxMatterEngine>
    </div>
  );
}

export function ToolboxMatterShell({
  driveRef,
  variant = "panel",
  embedded = false,
  overlay = "chrome",
  children,
  className,
}: ToolboxMatterShellProps) {
  const isModal = variant === "modal";

  const underlay = (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_rgba(10,6,22,0.95)_0%,_rgba(3,2,8,0.98)_75%)]"
    />
  );

  const badge = (
    <div className="absolute left-1/2 top-2 z-10 -translate-x-1/2">
      <Badge
        variant="secondary"
        className="border-primary/25 bg-black/40 text-[10px] uppercase tracking-wider text-foreground/90 backdrop-blur-sm"
      >
        Matière
      </Badge>
    </div>
  );

  if (isModal && overlay === "split") {
    return (
      <div className={cn(toolboxNebulaModalSplitShellClass, className)}>
        <div className={toolboxNebulaModalSplitVisualClass}>
          {underlay}
          <ToolboxMatterEngine driveRef={driveRef} className="absolute inset-0 z-[1]">
            {badge}
          </ToolboxMatterEngine>
        </div>
        <div data-slot="toolbox-split-panel" className={toolboxNebulaModalSplitPanelClass}>
          {children}
        </div>
      </div>
    );
  }

  if (isModal) {
    return (
      <div className={cn(toolboxNebulaModalShellClass, className)}>
        <MatterVisualBand driveRef={driveRef} underlay={underlay} badge={badge} />
        <ToolboxOverlayChrome variant="modal">{children}</ToolboxOverlayChrome>
      </div>
    );
  }

  const frameClass = cn(
    "relative overflow-hidden",
    cn(
      "rounded-xl border border-border/30",
      embedded ? "min-h-[min(52dvh,520px)]" : "min-h-[min(72dvh,680px)]",
      overlay === "split" && "flex flex-col",
    ),
    className,
  );

  if (overlay === "split") {
    return (
      <div className={frameClass}>
        <div className="relative min-h-0 flex-1">
          {underlay}
          <ToolboxMatterEngine driveRef={driveRef} className="absolute inset-0 z-[1]">
            {badge}
          </ToolboxMatterEngine>
        </div>
        <div className="relative z-10 flex-[0_0_min(48%,28rem)] min-h-[14rem] max-h-[52%] shrink-0 overflow-y-auto border-t border-border/25 bg-background/70 p-3 backdrop-blur-md sm:p-4 [-webkit-overflow-scrolling:touch]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={frameClass}>
      {underlay}
      <ToolboxMatterEngine driveRef={driveRef} className="z-[1]">
        {badge}
        <ToolboxOverlayChrome variant="panel">{children}</ToolboxOverlayChrome>
      </ToolboxMatterEngine>
    </div>
  );
}