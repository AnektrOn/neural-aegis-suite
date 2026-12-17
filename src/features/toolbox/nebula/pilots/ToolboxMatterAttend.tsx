import { useMemo, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Locale } from "@/i18n/translations";
import { pickWidgetCatalogCopy } from "@/lib/toolbox-widget-i18n";
import { formatClockMmSs, hydrateToolboxWidgetDuration } from "@/lib/toolbox-widget-duration";
import { usePersistedExerciseTimer } from "@/hooks/usePersistedExerciseTimer";
import { useWidgetAbandonGuard } from "@/hooks/useWidgetAbandonGuard";
import {
  ToolboxNebulaOverlayControls,
  ToolboxNebulaOverlayHeader,
  ToolboxWidgetTimerControls,
  toolboxNebulaOverlayRootClass,
} from "@/features/toolbox/ui";
import { driveForMatterEngine, withMatterAmbient } from "../toolboxMatterDrives";
import { useLiveElapsedSec } from "../useLiveExerciseElapsed";
import { useToolboxParticleDriveRef } from "../useToolboxParticleDriveRef";
import type { ToolboxNebulaPilotProps } from "./toolboxNebulaPilotTypes";
import { ToolboxMatterShell } from "./ToolboxMatterShell";
import type { ToolboxMatterDrive } from "./ToolboxMatterEngine";

interface Props extends Pick<
  ToolboxNebulaPilotProps,
  "slug" | "embedded" | "variant" | "sessionKey" | "onComplete" | "onAbandon"
> {
  config: Record<string, unknown>;
  title: string;
}

/** open_monitoring → viz pilot; focus_introspectif and same “attend” UX live here. */
export function ToolboxMatterAttend({
  slug,
  config,
  title,
  embedded,
  variant = "panel",
  sessionKey,
  onComplete,
  onAbandon,
}: Props) {
  const { t, locale } = useLanguage();
  const hydrated = useMemo(
    () => hydrateToolboxWidgetDuration(slug, config),
    [slug, config],
  );
  const durationMin = Number(hydrated.duration_min) || 10;
  const totalSeconds = Math.max(60, durationMin * 60);
  const intention = useMemo(
    () =>
      pickWidgetCatalogCopy(
        locale as Locale,
        config.intention_i18n as unknown,
        (config.intention as string) ?? (config.instructions as string) ?? "",
      ),
    [locale, config],
  );

  const elapsedRef = useRef(0);
  const {
    elapsedSec,
    isRunning,
    completed,
    toggleRunning,
    reset,
    hasStartedRef,
    completedRef,
  } = usePersistedExerciseTimer({
    sessionKey,
    totalSeconds,
    onComplete: () =>
      onComplete?.({
        elapsedSec: elapsedRef.current,
        durationBudgetSec: totalSeconds,
      }),
  });
  elapsedRef.current = elapsedSec;

  useWidgetAbandonGuard(hasStartedRef, completedRef, onAbandon);

  const liveElapsedRef = useLiveElapsedSec(elapsedSec, isRunning, completed);
  const sessionRef = useRef({ isRunning, completed });
  sessionRef.current = { isRunning, completed };

  const driveRef = useToolboxParticleDriveRef<ToolboxMatterDrive>(() => {
    const active = sessionRef.current.isRunning && !sessionRef.current.completed;
    const base = driveForMatterEngine(slug, liveElapsedRef.current);
    return withMatterAmbient(base, liveElapsedRef.current, active ? 1 : 0.4);
  });

  const remaining = Math.max(0, totalSeconds - elapsedSec);
  const progress = totalSeconds > 0 ? elapsedSec / totalSeconds : 0;
  const meta = `${formatClockMmSs(remaining)} · ${formatClockMmSs(elapsedSec)} / ${formatClockMmSs(totalSeconds)}`;

  return (
    <ToolboxMatterShell embedded={embedded} variant={variant} driveRef={driveRef}>
      <div className={toolboxNebulaOverlayRootClass}>
        <ToolboxNebulaOverlayHeader
          title={title}
          headline={completed ? undefined : t("toolbox.breath.phase.hold")}
          instruction={completed ? undefined : intention || undefined}
          meta={completed ? undefined : meta}
          completed={completed}
          completedLabel={t("toolbox.micro.done")}
        />
        <div
          className="mx-auto h-1.5 w-full max-w-[12rem] overflow-hidden rounded-full bg-border/30"
          aria-hidden
        >
          <div
            className="h-full rounded-full bg-primary/80 transition-all duration-150"
            style={{ width: `${Math.min(100, progress * 100)}%` }}
          />
        </div>
        <ToolboxNebulaOverlayControls>
          <ToolboxWidgetTimerControls
            isRunning={isRunning}
            onToggle={() => toggleRunning()}
            onReset={() => reset()}
            disabled={completed}
            playLabel={t("toolbox.launch")}
            pauseLabel={t("toolbox.pause")}
            resetLabel={t("toolbox.restart")}
          />
        </ToolboxNebulaOverlayControls>
      </div>
    </ToolboxMatterShell>
  );
}