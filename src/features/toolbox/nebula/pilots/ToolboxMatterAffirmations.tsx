import { useCallback, useEffect, useMemo, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Locale } from "@/i18n/translations";
import { pickWidgetCatalogCopy } from "@/lib/toolbox-widget-i18n";
import type { ToolboxOnAbandon, ToolboxOnComplete } from "@/lib/toolbox-completion";
import { usePersistedExerciseTimer } from "@/hooks/usePersistedExerciseTimer";
import { useWidgetAbandonGuard } from "@/hooks/useWidgetAbandonGuard";
import {
  ToolboxNebulaOverlayControls,
  ToolboxNebulaOverlayHeader,
  ToolboxWidgetProgress,
  ToolboxWidgetTimerControls,
  toolboxNebulaOverlayRootClass,
} from "@/features/toolbox/ui";
import { driveForMatterEngine, withMatterAmbient } from "../toolboxMatterDrives";
import { useLiveElapsedSec } from "../useLiveExerciseElapsed";
import { useToolboxParticleDriveRef } from "../useToolboxParticleDriveRef";
import type { ToolboxNebulaPilotProps } from "./toolboxNebulaPilotTypes";
import { ToolboxMatterShell } from "./ToolboxMatterShell";
import type { ToolboxMatterDrive } from "./ToolboxMatterEngine";

function resolveAffirmationsTotalSec(config: {
  duration_min?: number;
  duration_sec?: number;
}): number {
  if (typeof config.duration_sec === "number" && config.duration_sec > 0) {
    return Math.floor(config.duration_sec);
  }
  if (typeof config.duration_min === "number" && config.duration_min > 0) {
    return config.duration_min * 60;
  }
  return 180;
}

interface Props extends Pick<
  ToolboxNebulaPilotProps,
  "embedded" | "variant" | "sessionKey" | "onComplete" | "onAbandon"
> {
  slug: string;
  config: {
    duration_min?: number;
    duration_sec?: number;
    affirmations?: string[];
    affirmations_i18n?: { fr: string[]; en: string[] };
  };
  title: string;
}

export function ToolboxMatterAffirmations({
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
  const lines = useMemo(() => {
    const i18n = config.affirmations_i18n;
    const rawFr = config.affirmations?.map((a) => a.trim()).filter(Boolean) ?? [];

    if (i18n && ((i18n.fr?.length ?? 0) > 0 || (i18n.en?.length ?? 0) > 0)) {
      if (locale === "fr") {
        const primary = (i18n.fr ?? []).map((s) => s.trim()).filter(Boolean);
        const fallback = (i18n.en ?? []).map((s) => s.trim()).filter(Boolean);
        if (primary.length) return primary;
        if (fallback.length) return fallback;
      } else {
        const enLines = (i18n.en ?? []).map((s) => s.trim()).filter(Boolean);
        if (enLines.length) return enLines;
        const frLines = (i18n.fr ?? []).map((s) => s.trim()).filter(Boolean);
        if (frLines.length) {
          return frLines.map((line) => pickWidgetCatalogCopy(locale as Locale, {}, line));
        }
      }
    }

    if (locale === "en" && rawFr.length) {
      return rawFr.map((line) => pickWidgetCatalogCopy(locale as Locale, {}, line));
    }
    if (rawFr.length) return rawFr;
    return [t("toolbox.affirmFallback")];
  }, [config.affirmations, config.affirmations_i18n, locale, t]);

  const totalSeconds = resolveAffirmationsTotalSec(config);
  const segmentSec = Math.max(1, totalSeconds / Math.max(1, lines.length));
  const markCompletedRef = useRef<() => void>(() => {});
  const elapsedRef = useRef(0);

  const {
    elapsedSec: elapsed,
    isRunning,
    completed,
    toggleRunning,
    reset,
    hasStartedRef,
    completedRef,
  } = usePersistedExerciseTimer({
    sessionKey,
    totalSeconds,
    onComplete: () => markCompletedRef.current(),
  });

  elapsedRef.current = elapsed;

  const markCompleted = useCallback(() => {
    completedRef.current = true;
    onComplete?.({
      elapsedSec: elapsedRef.current,
      durationBudgetSec: totalSeconds,
    });
  }, [completedRef, onComplete, totalSeconds]);

  useEffect(() => {
    markCompletedRef.current = markCompleted;
  }, [markCompleted]);

  useWidgetAbandonGuard(
    hasStartedRef,
    completedRef,
    onAbandon as ToolboxOnAbandon | undefined,
    () => ({
      elapsedSec: elapsedRef.current,
      durationBudgetSec: totalSeconds,
    }),
  );

  const idx = completed
    ? lines.length - 1
    : Math.min(Math.floor(elapsed / segmentSec), lines.length - 1);
  const progress = elapsed / totalSeconds;
  const formatTime = (s: number) => {
    const sec = Math.max(0, Math.floor(s));
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  };

  const liveElapsedRef = useLiveElapsedSec(elapsed, isRunning, completed);
  const sessionRef = useRef({ isRunning, completed });
  sessionRef.current = { isRunning, completed };

  const driveRef = useToolboxParticleDriveRef<ToolboxMatterDrive>(() => {
    const active = sessionRef.current.isRunning && !sessionRef.current.completed;
    return withMatterAmbient(
      driveForMatterEngine(slug, liveElapsedRef.current),
      liveElapsedRef.current,
      active ? 1 : 0.45,
    );
  });

  return (
    <ToolboxMatterShell embedded={embedded} variant={variant} driveRef={driveRef}>
      <div className={toolboxNebulaOverlayRootClass}>
        <ToolboxNebulaOverlayHeader
          title={title}
          headline={completed ? undefined : `« ${lines[idx]} »`}
          instruction={completed ? undefined : t("toolbox.affirmHint")}
          meta={
            completed
              ? undefined
              : `${formatTime(Math.max(0, totalSeconds - elapsed))} · ${formatTime(elapsed)} / ${formatTime(totalSeconds)}`
          }
          completed={completed}
          completedLabel={t("toolbox.micro.done")}
          headlineClassName="text-base leading-relaxed"
        />
        <ToolboxWidgetProgress className="max-w-xs mx-auto" value={elapsed} max={totalSeconds} />
        <div
          className="mx-auto h-1 w-full max-w-xs overflow-hidden rounded-full bg-border/30"
          aria-hidden
        >
          <div
            className="h-full rounded-full bg-primary/75 transition-all duration-150"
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