import type { MutableRefObject } from "react";
import { canRenderToolboxWidget, renderToolboxWidget } from "@/lib/toolbox-renderer-registry";
import { driveForMatterEngine, withMatterAmbient } from "../toolboxMatterDrives";
import { useLiveElapsedSec } from "../useLiveExerciseElapsed";
import { useToolboxParticleDriveRef } from "../useToolboxParticleDriveRef";
import { ToolboxNebulaOverlayHeader, toolboxNebulaOverlayRootClass } from "@/features/toolbox/ui";
import { cn } from "@/lib/utils";
import type { ToolboxNebulaPilotProps } from "./toolboxNebulaPilotTypes";
import { ToolboxMatterShell } from "./ToolboxMatterShell";
import type { ToolboxMatterDrive } from "./ToolboxMatterEngine";

/** Cognitive / parts / relations forms — compact tray, no duplicate widget chrome. */
export function ToolboxMatterBespoke({
  slug,
  item,
  locale,
  embedded,
  variant = "panel",
  sessionKey,
  onComplete,
  onAbandon,
}: ToolboxNebulaPilotProps) {
  const title = item.title;
  const liveElapsedRef = useLiveElapsedSec(0, true, false);
  const driveRef = useToolboxParticleDriveRef<ToolboxMatterDrive>(() =>
    withMatterAmbient(driveForMatterEngine(slug, liveElapsedRef.current), liveElapsedRef.current, 0.5),
  );

  const body = canRenderToolboxWidget(item) ? (
    renderToolboxWidget({
      item,
      locale,
      title,
      hideTitle: true,
      sessionKey,
      onComplete,
      onAbandon,
    })
  ) : (
    <p className="text-center text-sm text-muted-foreground">{title}</p>
  );

  return (
    <ToolboxMatterShell
      driveRef={driveRef as MutableRefObject<ToolboxMatterDrive>}
      embedded={embedded}
      variant={variant}
      overlay="chrome"
    >
      <div className={cn(toolboxNebulaOverlayRootClass, "min-h-0 w-full")}>
        <ToolboxNebulaOverlayHeader title={title} />
        <div
          className={cn(
            "max-h-[min(48dvh,22rem)] w-full overflow-y-auto overscroll-contain pr-0.5",
            "[-webkit-overflow-scrolling:touch]",
            "[&_[data-slot=toolbox-widget]]:space-y-2 [&_[data-slot=toolbox-widget]]:py-0",
          )}
        >
          {body}
        </div>
      </div>
    </ToolboxMatterShell>
  );
}