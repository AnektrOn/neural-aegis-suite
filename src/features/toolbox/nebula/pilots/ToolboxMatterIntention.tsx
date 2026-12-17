import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Locale } from "@/i18n/translations";
import { loadTimerSession } from "@/lib/toolbox-session-storage";
import { playToolboxTimerCompleteSound } from "@/lib/toolbox-timer-sound";
import { usePersistedExerciseTimer } from "@/hooks/usePersistedExerciseTimer";
import { useWidgetAbandonGuard } from "@/hooks/useWidgetAbandonGuard";
import {
  normalizeIntentionConfig,
  type IntentionConfig,
} from "@/components/widgets/IntentionWidget";
import {
  useSaveToolboxWritingToJournal,
  type ToolboxJournalMeta,
} from "@/features/journal/useSaveToolboxWritingToJournal";
import { formatLabeledJournalContent } from "@/features/journal/saveToolboxWritingToJournal";
import {
  ToolboxNebulaOverlayControls,
  ToolboxNebulaOverlayHeader,
  ToolboxNebulaOverlayPrimaryButton,
  ToolboxWidgetLaunchButton,
  ToolboxWidgetTextarea,
  ToolboxWidgetTimerControls,
  toolboxNebulaOverlayRootClass,
} from "@/features/toolbox/ui";
import { driveForMatterEngine, withMatterAmbient } from "../toolboxMatterDrives";
import { useLiveElapsedSec } from "../useLiveExerciseElapsed";
import { useToolboxParticleDriveRef } from "../useToolboxParticleDriveRef";
import type { ToolboxNebulaPilotProps } from "./toolboxNebulaPilotTypes";
import { ToolboxMatterShell } from "./ToolboxMatterShell";
import type { ToolboxMatterDrive } from "./ToolboxMatterEngine";

type Phase = "idle" | "reflecting" | "noting" | "done";

interface Props extends Pick<
  ToolboxNebulaPilotProps,
  "slug" | "embedded" | "variant" | "sessionKey" | "onComplete" | "onAbandon"
> {
  config: IntentionConfig;
  title: string;
  journal?: ToolboxJournalMeta;
}

export function ToolboxMatterIntention({
  slug,
  config,
  title,
  journal,
  embedded,
  variant = "panel",
  sessionKey,
  onComplete,
  onAbandon,
}: Props) {
  const { t, locale } = useLanguage();
  const cfg = useMemo(
    () => normalizeIntentionConfig(config, t, locale as Locale),
    [config, t, locale],
  );
  const totalSeconds = cfg.duration_sec;
  const onTimerCompleteRef = useRef<() => void>(() => {});
  const { saveWriting, saving } = useSaveToolboxWritingToJournal(journal);

  const timer = usePersistedExerciseTimer({
    sessionKey,
    totalSeconds,
    onComplete: () => onTimerCompleteRef.current(),
  });

  const [phase, setPhase] = useState<Phase>(() => {
    if (!sessionKey) return "idle";
    const saved = loadTimerSession(sessionKey);
    if (saved && !saved.completed && (saved.accumulatedSec > 0 || saved.runningSince !== null)) {
      return "reflecting";
    }
    return "idle";
  });
  const [note, setNote] = useState("");
  const completedRef = timer.completedRef;
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const elapsed = timer.elapsedSec;
  const isRunning = timer.isRunning;
  const remaining = totalSeconds - elapsed;
  const progress = totalSeconds > 0 ? elapsed / totalSeconds : 0;

  const persistIntention = useCallback(
    async (noteText?: string) => {
      const sections = [{ label: t("toolbox.intentionWidget.defaultQuestion"), body: cfg.question }];
      if (noteText?.trim()) {
        sections.push({ label: cfg.note_prompt, body: noteText.trim() });
      }
      return saveWriting(formatLabeledJournalContent(sections));
    },
    [cfg.note_prompt, cfg.question, saveWriting, t],
  );

  const persistIntentionRef = useRef(persistIntention);
  persistIntentionRef.current = persistIntention;

  useEffect(() => {
    onTimerCompleteRef.current = () => {
      playToolboxTimerCompleteSound();
      if (cfg.allow_note) {
        setPhase("noting");
        setTimeout(() => textareaRef.current?.focus(), 300);
      } else {
        void (async () => {
          const ok = await persistIntentionRef.current();
          if (!ok) return;
          setPhase("done");
          completedRef.current = true;
          onComplete?.({ elapsedSec: elapsed, durationBudgetSec: totalSeconds });
        })();
      }
    };
  }, [cfg.allow_note, completedRef, elapsed, onComplete, totalSeconds]);

  useWidgetAbandonGuard(timer.hasStartedRef, completedRef, onAbandon);

  const liveElapsedRef = useLiveElapsedSec(elapsed, isRunning, phase === "done");
  const sessionRef = useRef({ isRunning, phase });
  sessionRef.current = { isRunning, phase };

  const driveRef = useToolboxParticleDriveRef<ToolboxMatterDrive>(() => {
    const active =
      sessionRef.current.phase === "reflecting" &&
      sessionRef.current.isRunning;
    return withMatterAmbient(
      driveForMatterEngine(slug, liveElapsedRef.current),
      liveElapsedRef.current,
      active ? 1 : 0.4,
    );
  });

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  const startReflection = () => {
    setPhase("reflecting");
    timer.setRunning(true);
  };

  const handleComplete = async () => {
    if (saving) return;
    const ok = await persistIntention(note);
    if (!ok) return;
    completedRef.current = true;
    setPhase("done");
    onComplete?.({ elapsedSec: elapsed, durationBudgetSec: totalSeconds });
  };

  const meta =
    phase === "reflecting"
      ? `${formatTime(Math.max(0, remaining))} · ${formatTime(elapsed)} / ${formatTime(totalSeconds)}`
      : undefined;

  return (
    <ToolboxMatterShell embedded={embedded} variant={variant} driveRef={driveRef}>
      <div className={toolboxNebulaOverlayRootClass}>
        <ToolboxNebulaOverlayHeader
          title={title}
          headline={
            phase === "done"
              ? undefined
              : phase === "noting"
                ? cfg.note_prompt
                : phase === "reflecting"
                  ? cfg.question
                  : cfg.question
          }
          instruction={phase === "idle" ? t("toolbox.intentionWidget.optionalHint") : undefined}
          meta={meta}
          completed={phase === "done"}
          completedLabel={t("toolbox.micro.done")}
        />
        {phase === "reflecting" ? (
          <div
            className="mx-auto h-1.5 w-full max-w-[12rem] overflow-hidden rounded-full bg-border/30"
            aria-hidden
          >
            <div
              className="h-full rounded-full bg-primary/80 transition-all duration-150"
              style={{ width: `${Math.min(100, progress * 100)}%` }}
            />
          </div>
        ) : null}

        {phase === "noting" ? (
          <ToolboxWidgetTextarea
            ref={textareaRef}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="min-h-[4.5rem] w-full resize-none"
            placeholder={cfg.note_prompt}
          />
        ) : null}

        <ToolboxNebulaOverlayControls>
          {phase === "idle" ? (
            <ToolboxWidgetLaunchButton type="button" onClick={startReflection}>
              {t("toolbox.launch")}
            </ToolboxWidgetLaunchButton>
          ) : null}
          {phase === "reflecting" ? (
            <ToolboxWidgetTimerControls
              isRunning={isRunning}
              onToggle={() => timer.toggleRunning()}
              onReset={() => {
                timer.reset();
                setNote("");
                setPhase("idle");
              }}
              playLabel={t("toolbox.launch")}
              pauseLabel={t("toolbox.pause")}
              resetLabel={t("toolbox.restart")}
            />
          ) : null}
          {phase === "noting" ? (
            <ToolboxNebulaOverlayPrimaryButton
              type="button"
              onClick={() => void handleComplete()}
              disabled={saving}
            >
              {t("toolbox.widgetValidate")}
            </ToolboxNebulaOverlayPrimaryButton>
          ) : null}
        </ToolboxNebulaOverlayControls>
      </div>
    </ToolboxMatterShell>
  );
}