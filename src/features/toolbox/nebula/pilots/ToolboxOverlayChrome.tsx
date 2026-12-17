import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toolboxWidgetCardClass } from "@/features/toolbox/ui/toolboxWidgetClasses";
import { toolboxNebulaModalControlsClass } from "@/features/toolbox/ui/toolboxNebulaOverlayClasses";

interface ToolboxOverlayChromeProps {
  children: ReactNode;
  className?: string;
  variant?: "modal" | "panel";
}

/** Glass tray for widget controls — modal = layout row; panel = float over canvas. */
export function ToolboxOverlayChrome({
  children,
  className,
  variant = "panel",
}: ToolboxOverlayChromeProps) {
  const trayClass = cn(
    toolboxWidgetCardClass,
    "border-border/35 bg-background/80 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-md",
    "[&_[data-slot=toolbox-widget]]:max-w-none [&_[data-slot=toolbox-widget]]:space-y-2.5 [&_[data-slot=toolbox-widget]]:py-0.5",
    className,
  );

  if (variant === "modal") {
    return (
      <div
        className={cn(
          toolboxNebulaModalControlsClass,
          "px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-1.5",
        )}
      >
        <div
          data-slot="toolbox-overlay-chrome"
          className={cn(
            "pointer-events-auto mx-auto max-h-[min(52dvh,28rem)] w-full max-w-[min(100%,36rem)] overflow-y-auto [-webkit-overflow-scrolling:touch]",
            trayClass,
            "p-2.5 sm:p-3",
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center px-3 pb-3">
      <div
        data-slot="toolbox-overlay-chrome"
        className={cn(
          "pointer-events-auto max-h-[min(42dvh,20rem)] w-full max-w-[min(100%,36rem)] overflow-y-auto [-webkit-overflow-scrolling:touch]",
          trayClass,
          "p-3 sm:p-4",
        )}
      >
        {children}
      </div>
    </div>
  );
}