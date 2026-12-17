import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useWidgetAbandonGuard } from "@/hooks/useWidgetAbandonGuard";
import { usePersistedExerciseTimer } from "@/hooks/usePersistedExerciseTimer";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, ChevronRight, Check, FastForward } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import type { Locale } from "@/i18n/translations";
import { pickWidgetCatalogCopy } from "@/lib/toolbox-widget-i18n";
import { hslWithAlpha } from "@/features/toolbox/ui/toolboxPhaseColors";
import type { ToolboxOnAbandon, ToolboxOnComplete } from "@/lib/toolbox-completion";
import { playToolboxTimerCompleteSound } from "@/lib/toolbox-timer-sound";
import type { AegisToolboxExtendedConfig } from "@/lib/toolbox-content-type-definitions";
import {
  TOOLBOX_STOP_STEP_COLORS,
  ToolboxPrescriptionBanner,
  ToolboxWidgetHeader,
  ToolboxWidgetLaunchButton,
  ToolboxWidgetRoot,
  ToolboxWidgetSecondaryButton,
  ToolboxWidgetTimerControls,
  parseToolboxStepBullet,
} from "@/features/toolbox/ui";

export interface StopStepLegacy {
  title: string;
  hint: string;
  title_i18n?: unknown;
  hint_i18n?: unknown;
  text?: string;
  text_i18n?: unknown;
}

export interface StopProtocolConfig extends AegisToolboxExtendedConfig {
  mode?: "timed" | "manual";
  step_duration_sec?: number;
  duration_sec?: number;
  time_budget_mode?: boolean;
  /** Legacy admin format: “title — hint” */
  steps?: StopStepLegacy[];
}

interface Props {
  config: StopProtocolConfig;
  title: string;
  hideTitle?: boolean;
  sessionKey?: string;
  onComplete?: ToolboxOnComplete;
  onAbandon?: ToolboxOnAbandon;
}

interface Step {
  letter: string;
  caption: string;
  subtitle: string;
  instruction: string;
  color: string;
  duration_sec: number;
}

const DEFAULT_COLORS = [...TOOLBOX_STOP_STEP_COLORS];
const LETTERS = ["S", "T", "O", "P"] as const;

function buildDefaultSteps(duration: number, t: (key: TranslationKey, params?: Record<string, string | number>) => string): Step[] {
  return LETTERS.map((letter, i) => ({
    letter,
    caption: t(`toolbox.stopV2.${letter}.caption` as TranslationKey),
    subtitle: t(`toolbox.stopV2.${letter}.subtitle` as TranslationKey),
    instruction: t(`toolbox.stopV2.${letter}.instruction` as TranslationKey),
    color: DEFAULT_COLORS[i],
    duration_sec: duration,
  }));
}

function legacyToSteps(legacy: StopStepLegacy[], stepDuration: number, locale: Locale): Step[] {
  return legacy.map((s, i) => {
    const rawTitle = pickWidgetCatalogCopy(locale, s.title_i18n as any, s.title ?? s.text ?? "");
    const rawHint = pickWidgetCatalogCopy(locale, s.hint_i18n as any, s.hint ?? "");
    const parsed = !rawHint && rawTitle ? parseToolboxStepBullet(rawTitle) : null;
    const titleLoc = parsed?.title || rawTitle;
    const hintLoc = rawHint?.trim() ? rawHint : parsed?.body || titleLoc;
    return {
      letter: LETTERS[i] ?? String(i + 1),
      caption: titleLoc.replace(/^[STOPS]\s*[—–-]\s*/i, "").split(/\s+/)[0] || titleLoc,
      subtitle: titleLoc,
      instruction: hintLoc,
      color: DEFAULT_COLORS[i % DEFAULT_COLORS.length],
      duration_sec: stepDuration,
    };
  });
}

function normalizeSteps(
  config: StopProtocolConfig,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
  locale: Locale,
  effectiveStepDurationSec?: number,
): Step[] {
  const stepDuration = effectiveStepDurationSec ?? config.step_duration_sec ?? 30;
  const raw = config.steps;
  if (
    Array.isArray(raw) &&
    raw.length > 0 &&
    raw[0] &&
    typeof raw[0] === "object" &&
    ("title" in raw[0] || "text" in raw[0])
  ) {
    return legacyToSteps(raw as StopStepLegacy[], stepDuration, locale);
  }
  return buildDefaultSteps(stepDuration, t);
}

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function StopMiniLetterRow({
  steps,
  currentIdx,
  completedSteps,
  sessionDone,
}: {
  steps: Step[];
  currentIdx: number;
  completedSteps: Set<number>;
  sessionDone: boolean;
}) {
  return (
    <div
      className="flex items-end justify-center gap-1.5 sm:gap-2"
      aria-hidden={sessionDone}
    >
      {steps.map((step, i) => {
        const isDone = completedSteps.has(i);
        const isActive = currentIdx === i && !sessionDone;
        return (
          <motion.div
            key={step.letter + String(i)}
            layout
            className="flex flex-col items-center gap-0.5"
            animate={{ opacity: isActive ? 1 : isDone ? 0.85 : 0.55 }}
          >
            <motion.div
              layout
              className="flex h-9 w-9 items-center justify-center rounded-lg font-cinzel text-sm font-bold sm:h-10 sm:w-10 sm:text-base"
              style={{
                background: isDone || isActive ? hslWithAlpha(step.color, 0.1) : "hsl(220 15% 10%)",
                border: `1px solid ${
                  isDone
                    ? hslWithAlpha(step.color, 0.35)
                    : isActive
                      ? hslWithAlpha(step.color, 0.5)
                      : "hsl(220 15% 18%)"
                }`,
                color: isDone
                  ? hslWithAlpha(step.color, 0.8)
                  : isActive
                    ? step.color
                    : "hsl(220 10% 38%)",
              }}
            >
              {isDone ? <Check size={14} style={{ color: step.color }} aria-hidden /> : step.letter}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}


export default function StopProtocolWidget({ config, title, hideTitle, sessionKey, onComplete, onAbandon }: Props) {
  const { t, locale } = useLanguage();
  const [expressActive, setExpressActive] = useState(false);

  const rawStepCount = Array.isArray(config.steps) && config.steps.length > 0 ? config.steps.length : 4;
  const baseStepDuration = config.step_duration_sec ?? 30;
  const baseTotalSec =
    config.time_budget_mode === true && (config.duration_sec ?? 0) > 0
      ? Math.max(1, config.duration_sec ?? 1)
      : (config.duration_sec ?? baseStepDuration * rawStepCount);

  const fallbackSec = useMemo(() => {
    const raw = config.resistance_fallback_sec;
    const num = typeof raw === "number" && Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
    if (num > 0 && num < baseTotalSec) return num;
    if (baseTotalSec > 120) return 90;
    return 0;
  }, [config.resistance_fallback_sec, baseTotalSec]);

  const stepDuration =
    expressActive && fallbackSec > 0
      ? Math.max(10, Math.floor(fallbackSec / Math.max(1, rawStepCount)))
      : baseStepDuration;
  const budgetMode = config.time_budget_mode === true && (config.duration_sec ?? 0) > 0;
  const budgetSec = budgetMode
    ? expressActive && fallbackSec > 0
      ? fallbackSec
      : Math.max(1, config.duration_sec ?? 1)
    : 0;
  const mode = budgetMode ? "manual" : config.mode === "timed" ? "timed" : "manual";
  const steps = useMemo(
    () => normalizeSteps(config, t, locale as Locale, stepDuration),
    [config, t, locale, stepDuration],
  );

  const [isRunning, setIsRunning] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [completed, setCompleted] = useState(false);
  const hasStartedRef = useRef(false);
  const completedRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const markCompletedRef = useRef<() => void>(() => {});

  const timer = usePersistedExerciseTimer({
    sessionKey: budgetMode ? sessionKey : undefined,
    totalSeconds: budgetSec,
    onComplete: budgetMode ? () => markCompletedRef.current() : undefined,
  });

  const currentStep = currentIdx >= 0 ? steps[currentIdx] : null;
  const started = currentIdx >= 0;

  useEffect(() => {
    if (isRunning || (budgetMode && (timer.isRunning || timer.elapsedSec > 0))) {
      hasStartedRef.current = true;
    }
  }, [isRunning, budgetMode, timer.isRunning, timer.elapsedSec]);

  const finishSession = useCallback(
    (elapsedSec: number) => {
      setIsRunning(false);
      setCompleted(true);
      completedRef.current = true;
      timer.completedRef.current = true;
      onComplete?.({
        elapsedSec,
        durationBudgetSec: budgetMode ? budgetSec : undefined,
      });
    },
    [budgetMode, budgetSec, onComplete, timer.completedRef],
  );

  const markCompleted = useCallback(() => {
    const elapsed = budgetMode ? timer.elapsedSec : Math.floor(
      steps.slice(0, currentIdx + 1).reduce((s, st) => s + st.duration_sec, 0) +
        phaseProgress * (currentStep?.duration_sec ?? stepDuration),
    );
    finishSession(elapsed);
  }, [budgetMode, timer.elapsedSec, steps, currentIdx, phaseProgress, currentStep, stepDuration, finishSession]);

  useEffect(() => {
    markCompletedRef.current = markCompleted;
  }, [markCompleted]);

  const timerElapsedRef = useRef(timer.elapsedSec);
  timerElapsedRef.current = timer.elapsedSec;

  useWidgetAbandonGuard(
    budgetMode ? timer.hasStartedRef : hasStartedRef,
    budgetMode ? timer.completedRef : completedRef,
    onAbandon,
    budgetMode
      ? () => ({
          elapsedSec: timerElapsedRef.current,
          durationBudgetSec: budgetSec,
        })
      : undefined,
  );

  const triggerHaptic = () => {
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(10);
      }
    } catch {
      // Ignore haptic errors on unsupported browsers
    }
  };

  const advance = useCallback(() => {
    triggerHaptic();
    const nextIdx = currentIdx + 1;
    if (nextIdx >= steps.length) {
      setCompletedSteps((prev) => new Set([...prev, currentIdx]));
      markCompleted();
    } else {
      if (currentIdx >= 0) {
        setCompletedSteps((prev) => new Set([...prev, currentIdx]));
      }
      setCurrentIdx(nextIdx);
      setPhaseProgress(0);
    }
  }, [currentIdx, steps.length, markCompleted]);

  useEffect(() => {
    if (budgetMode || !isRunning || mode === "manual" || currentIdx < 0) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    const tickMs = 50;
    const dur = steps[currentIdx]?.duration_sec ?? stepDuration;
    intervalRef.current = setInterval(() => {
      setPhaseProgress((prev) => {
        const next = prev + tickMs / (dur * 1000);
        if (next >= 1) {
          playToolboxTimerCompleteSound();
          advance();
          return 0;
        }
        return next;
      });
    }, tickMs);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [budgetMode, isRunning, currentIdx, mode, stepDuration, advance, steps]);

  const start = () => {
    triggerHaptic();
    hasStartedRef.current = true;
    setCurrentIdx(0);
    setPhaseProgress(0);
    if (budgetMode) {
      timer.setRunning(true);
    } else if (mode === "timed") {
      setIsRunning(true);
    }
  };

  const activateExpress = () => {
    triggerHaptic();
    setExpressActive(true);
    hasStartedRef.current = true;
    if (currentIdx < 0) setCurrentIdx(0);
    setPhaseProgress(0);
    if (budgetMode) {
      timer.setRunning(true);
    } else if (mode === "timed") {
      setIsRunning(true);
    }
  };

  const reset = useCallback(() => {
    setIsRunning(false);
    setCurrentIdx(-1);
    setPhaseProgress(0);
    setCompletedSteps(new Set());
    setCompleted(false);
    setExpressActive(false);
    completedRef.current = false;
    hasStartedRef.current = false;
    if (budgetMode) timer.reset();
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [budgetMode, timer]);

  const remaining = currentStep ? Math.ceil(currentStep.duration_sec * (1 - phaseProgress)) : stepDuration;

  const totalSeconds = budgetMode
    ? budgetSec
    : Math.max(1, steps.reduce((s, st) => s + st.duration_sec, 0));
  const elapsedSeconds = budgetMode
    ? timer.elapsedSec
    : (currentIdx >= 0 ? steps.slice(0, currentIdx).reduce((s, st) => s + st.duration_sec, 0) : 0) +
      phaseProgress * (currentStep?.duration_sec ?? stepDuration);
  const overallProgress = elapsedSeconds / totalSeconds;

  const totalMinRounded = Math.round(totalSeconds / 60);
  const budgetRemaining = budgetMode ? Math.max(0, budgetSec - timer.elapsedSec) : 0;
  const sessionDone = completed || completedRef.current || (budgetMode && timer.completed);

  const inActiveStep = started && !sessionDone && currentStep;

  return (
    <ToolboxWidgetRoot className="w-full max-w-md items-center space-y-5 px-1">
      {hideTitle === false ? (
        <ToolboxWidgetHeader title={title} icon={ShieldAlert} iconClassName="text-destructive" />
      ) : null}

      <ToolboxPrescriptionBanner
        config={config as unknown as Record<string, unknown>}
        locale={locale === "en" ? "en" : "fr"}
      />

      {!started && !sessionDone ? (
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          {steps.map((step, i) => (
            <div key={step.letter + String(i)} className="flex flex-col items-center gap-1">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl font-cinzel text-2xl font-bold sm:h-16 sm:w-16"
                style={{
                  background: hslWithAlpha(step.color, 0.1),
                  border: `1.5px solid ${hslWithAlpha(step.color, 0.35)}`,
                  color: hslWithAlpha(step.color, 0.85),
                }}
              >
                {step.letter}
              </div>
              <span className="max-w-[4.5rem] text-center text-[9px] uppercase leading-tight tracking-[0.08em] text-muted-foreground sm:text-[10px]">
                {step.caption}
              </span>
            </div>
          ))}
        </div>
      ) : inActiveStep ? (
        <div className="flex w-full flex-col items-center gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`hero-${currentIdx}`}
              className="flex w-full flex-col items-center gap-2"
              initial={{ opacity: 0, scale: 0.72, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: -12 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              role="status"
              aria-live="polite"
            >
              <motion.div
                className="flex h-[7.5rem] w-[7.5rem] items-center justify-center rounded-[1.75rem] font-cinzel text-7xl font-bold sm:h-[8.5rem] sm:w-[8.5rem] sm:text-8xl"
                style={{
                  background: hslWithAlpha(currentStep.color, 0.14),
                  border: `2px solid ${currentStep.color}`,
                  color: currentStep.color,
                  boxShadow: `0 0 48px ${hslWithAlpha(currentStep.color, 0.22)}`,
                }}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              >
                {currentStep.letter}
              </motion.div>
              <span
                className="max-w-[280px] text-center font-cinzel text-xs uppercase tracking-[0.2em] sm:text-sm"
                style={{ color: currentStep.color }}
              >
                {currentStep.caption}
              </span>
            </motion.div>
          </AnimatePresence>

          <motion.div
            key={`card-${currentIdx}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.3 }}
            className="w-full rounded-2xl border p-5 sm:p-6"
            style={{
              background: hslWithAlpha(currentStep.color, 0.07),
              borderColor: hslWithAlpha(currentStep.color, 0.28),
            }}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                {t("toolbox.stopV2.stepFraction", {
                  current: currentIdx + 1,
                  total: steps.length,
                })}
              </span>
              {mode === "timed" && !budgetMode ? (
                <span className="font-cinzel text-base tabular-nums" style={{ color: currentStep.color }}>
                  {remaining}s
                </span>
              ) : null}
              {budgetMode ? (
                <span className="font-mono text-base tabular-nums" style={{ color: currentStep.color }}>
                  {fmtTime(budgetRemaining)}
                </span>
              ) : null}
            </div>
            <p
              className="font-cormorant-display text-xl font-semibold leading-snug sm:text-2xl"
              style={{ color: currentStep.color }}
            >
              {currentStep.subtitle}
            </p>
            <p className="mt-4 border-t border-white/10 pt-4 font-barlow text-base leading-relaxed text-foreground sm:text-lg">
              {currentStep.instruction}
            </p>
            {mode === "timed" && !budgetMode ? (
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: currentStep.color }}
                  animate={{ width: `${phaseProgress * 100}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            ) : null}
          </motion.div>

          <div className="w-full space-y-2 pt-1">
            <p className="text-center font-cinzel text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              {t("toolbox.stopV2.stripLabel")}
            </p>
            <StopMiniLetterRow
              steps={steps}
              currentIdx={currentIdx}
              completedSteps={completedSteps}
              sessionDone={sessionDone}
            />
          </div>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        {!started && !sessionDone ? (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-[300px] space-y-1 text-center"
          >
            <p className="font-barlow text-base text-muted-foreground">{t("toolbox.stopV2.idleTitle")}</p>
            <p className="text-sm text-muted-foreground/60">
              {budgetMode
                ? t("toolbox.micro.totalBudget", { time: fmtTime(budgetSec) })
                : t("toolbox.stopV2.idleMeta", { n: steps.length, min: totalMinRounded })}
            </p>
          </motion.div>
        ) : sessionDone ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-2 text-center"
          >
            <StopMiniLetterRow
              steps={steps}
              currentIdx={currentIdx}
              completedSteps={completedSteps}
              sessionDone={sessionDone}
            />
            <p className="font-cinzel text-lg text-primary">{t("toolbox.stopV2.doneTitle")}</p>
            <p className="font-barlow text-base text-muted-foreground/80">{t("toolbox.stopV2.doneSubtitle")}</p>
            {budgetMode ? (
              <p className="text-sm text-muted-foreground">{t("toolbox.micro.elapsed", { time: fmtTime(timer.elapsedSec) })}</p>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {(mode === "timed" || budgetMode) && started && !sessionDone && (
        <div className="w-full max-w-md space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t("toolbox.stopV2.stepOverall", { current: currentIdx + 1, total: steps.length })}</span>
            <span>
              {budgetMode
                ? t("toolbox.micro.totalBudgetShort", { time: fmtTime(budgetSec) })
                : t("toolbox.stopV2.secondsLeft", { n: Math.ceil(totalSeconds - elapsedSeconds) })}
            </span>
          </div>
          <div className="w-full h-1 rounded-full bg-secondary overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${TOOLBOX_STOP_STEP_COLORS[0]}, ${TOOLBOX_STOP_STEP_COLORS[3]})`,
              }}
              animate={{ width: `${overallProgress * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        {!started && !sessionDone ? (
          <>
            <ToolboxWidgetLaunchButton type="button" onClick={start} className="inline-flex items-center gap-2">
              <ShieldAlert size={14} />
              {t("toolbox.stopV2.startButton")}
            </ToolboxWidgetLaunchButton>
            {fallbackSec > 0 && !expressActive ? (
              <button
                type="button"
                onClick={activateExpress}
                data-slot="toolbox-express-fallback"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
              >
                <FastForward className="size-3.5 text-primary" />
                {t("toolbox.stopV2.expressMode", { sec: fallbackSec })}
              </button>
            ) : null}
          </>
        ) : sessionDone ? (
          <ToolboxWidgetTimerControls
            isRunning={false}
            onToggle={() => {}}
            onReset={reset}
            playLabel={t("toolbox.launch")}
            pauseLabel={t("toolbox.pause")}
            resetLabel={t("toolbox.stopV2.reset")}
          />
        ) : (
          <>
            {(budgetMode || mode === "timed") && (
              <ToolboxWidgetTimerControls
                isRunning={budgetMode ? timer.isRunning : isRunning}
                onToggle={() => (budgetMode ? timer.toggleRunning() : setIsRunning(!isRunning))}
                onReset={reset}
                playLabel={t("toolbox.launch")}
                pauseLabel={t("toolbox.pause")}
                resetLabel={t("toolbox.stopV2.reset")}
              />
            )}
            <ToolboxWidgetSecondaryButton type="button" onClick={advance} className="font-medium">
              {currentIdx === steps.length - 1
                ? t("toolbox.stopV2.completeProtocol")
                : t("toolbox.stopV2.stepDone")}
              <ChevronRight size={14} />
            </ToolboxWidgetSecondaryButton>
            {mode === "manual" && !budgetMode ? (
              <ToolboxWidgetSecondaryButton type="button" onClick={reset}>
                {t("toolbox.stopV2.reset")}
              </ToolboxWidgetSecondaryButton>
            ) : null}
          </>
        )}
      </div>
    </ToolboxWidgetRoot>
  );
}
