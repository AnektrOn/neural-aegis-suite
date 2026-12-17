import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, XCircle, RotateCcw, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/i18n/LanguageContext";
import { pickCatalogTemplateDisplayTitle } from "@/lib/catalog-i18n";
import { pickWidgetCatalogCopy } from "@/lib/toolbox-widget-i18n";
import type { Locale } from "@/i18n/translations";
import {
  TOOLBOX_TYPE_META,
  type ToolboxRenderableItem,
} from "@/lib/toolbox-renderer-registry";
import { formatToolboxDurationLabel } from "@/lib/toolbox-widget-duration";
import { ToolboxNebulaExerciseView } from "@/features/toolbox/nebula/ToolboxNebulaExerciseView";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  upsertToolboxCompletion,
  updateToolboxPostState,
  resetToolboxCompletionForReload,
  type ToolboxCompletionPayload,
  type ToolboxPostState,
} from "@/lib/toolbox-completion";
import { clearTimerSession, hasActiveToolboxSession } from "@/lib/toolbox-session-storage";
import {
  loadOpenToolboxExerciseId,
  saveOpenToolboxExerciseId,
} from "@/features/toolbox/toolbox-exercise-open-storage";
import {
  ToolboxAssignmentStatsStrip,
  type ToolboxAssignmentStats,
} from "@/features/toolbox/ToolboxAssignmentStatsStrip";
import { cn } from "@/lib/utils";
import { LOGOS_TOOLBOX_SESSION_END } from "@/features/logos/constants";
import { Button } from "@/components/ui/button";

interface ToolboxAssignmentRow {
  id: string;
  title: string;
  title_i18n?: unknown;
  content_type: string;
  duration: string | null;
  description: string | null;
  description_i18n?: unknown;
  external_url: string | null;
  widget_config: unknown;
}

function toRenderableItem(row: ToolboxAssignmentRow): ToolboxRenderableItem {
  const widgetConfig =
    row.widget_config && typeof row.widget_config === "object" && !Array.isArray(row.widget_config)
      ? (row.widget_config as Record<string, unknown>)
      : null;

  return {
    id: row.id,
    content_type: row.content_type,
    title: row.title,
    widget_config: widgetConfig,
    duration: row.duration,
    external_url: row.external_url,
  };
}

type ToolboxExerciseSessionContextValue = {
  openAssignmentId: string | null;
  openExercise: (assignmentId: string) => void;
  closeExercise: () => void;
};

const ToolboxExerciseSessionContext = createContext<ToolboxExerciseSessionContextValue | null>(null);

export function useToolboxExerciseSession(): ToolboxExerciseSessionContextValue {
  const ctx = useContext(ToolboxExerciseSessionContext);
  if (!ctx) {
    throw new Error("useToolboxExerciseSession must be used within ToolboxExerciseSessionProvider");
  }
  return ctx;
}

/** Optional hook — returns no-op when provider is absent (e.g. admin preview). */
export function useToolboxExerciseSessionOptional(): ToolboxExerciseSessionContextValue | null {
  return useContext(ToolboxExerciseSessionContext);
}

function ToolboxExerciseModalLayer({
  userId,
  assignmentId,
  onClose,
}: {
  userId: string;
  assignmentId: string;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const { t, locale } = useLanguage();
  const [item, setItem] = useState<ToolboxAssignmentRow | null>(null);
  const [stats, setStats] = useState<ToolboxAssignmentStats | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [reloadBusy, setReloadBusy] = useState(false);
  const [selectedPostState, setSelectedPostState] = useState<ToolboxPostState | null>(null);
  const [postStateSaving, setPostStateSaving] = useState(false);
  const [completionDialog, setCompletionDialog] = useState<{
    open: boolean;
    status: string;
    title: string;
    stats: ToolboxAssignmentStats | null;
  }>({ open: false, status: "", title: "", stats: null });
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadItem = useCallback(async () => {
    const [itemRes, statsRes] = await Promise.all([
      supabase.from("toolbox_assignments").select("*").eq("id", assignmentId).eq("user_id", userId).maybeSingle(),
      supabase
        .from("toolbox_assignment_stats" as never)
        .select("assignment_id, completed_count, abandoned_count, ignored_count")
        .eq("assignment_id", assignmentId)
        .eq("user_id", userId)
        .maybeSingle(),
    ]);
    if (!mountedRef.current) return;
    if (itemRes.error || !itemRes.data) {
      console.warn("[ToolboxExerciseModal] assignment load failed", itemRes.error);
      toast({
        title: t("toolbox.saveError"),
        description:
          itemRes.error?.message ??
          (locale === "fr"
            ? "Exercice introuvable ou indisponible."
            : "Exercise not found or unavailable."),
        variant: "destructive",
      });
      window.dispatchEvent(
        new CustomEvent(LOGOS_TOOLBOX_SESSION_END, {
          detail: { assignmentId, status: "error:load_failed" },
        }),
      );
      onClose();
      return;
    }
    setItem(itemRes.data as ToolboxAssignmentRow);
    setStats((statsRes.data as ToolboxAssignmentStats | null) ?? null);
  }, [assignmentId, userId, onClose]);

  useEffect(() => {
    void loadItem();
  }, [loadItem, reloadKey]);

  const getLocalizedTitle = (row: ToolboxAssignmentRow) =>
    pickCatalogTemplateDisplayTitle(locale as Locale, row);

  const getLocalizedDescription = (row: ToolboxAssignmentRow) =>
    pickWidgetCatalogCopy(locale as Locale, row.description_i18n as any, row.description);

  const itemRef = useRef(item);
  itemRef.current = item;
  const statsRef = useRef(stats);
  statsRef.current = stats;

  const recordCompletion = useCallback(
    async (status: "completed" | "abandoned", payload?: ToolboxCompletionPayload) => {
      setSelectedPostState(payload?.postState ?? null);
      const { error } = await upsertToolboxCompletion({
        assignmentId,
        userId,
        status,
        payload,
      });
      if (error) {
        toast({
          title: t("toolbox.saveError"),
          description: typeof error === "string" ? error : (error as { message?: string })?.message,
          variant: "destructive",
        });
        return;
      }

      const labels: Record<string, string> = {
        completed: t("toolbox.exerciseCompleted"),
        abandoned: t("toolbox.exerciseAbandoned"),
      };
      toast({ title: labels[status] });
      if (status === "completed") {
        window.dispatchEvent(new CustomEvent("aegis:toolbox-completed", { detail: { assignmentId } }));
      }
      window.dispatchEvent(new CustomEvent("aegis:refresh"));

      const { data: freshStats } = await supabase
        .from("toolbox_assignment_stats" as never)
        .select("assignment_id, completed_count, abandoned_count, ignored_count")
        .eq("assignment_id", assignmentId)
        .eq("user_id", userId)
        .maybeSingle();

      const currentItem = itemRef.current;
      window.dispatchEvent(
        new CustomEvent(LOGOS_TOOLBOX_SESSION_END, {
          detail: { assignmentId, status },
        }),
      );
      onClose();
      setCompletionDialog({
        open: true,
        status,
        title: currentItem ? getLocalizedTitle(currentItem) : "",
        stats: (freshStats as ToolboxAssignmentStats | null) ?? statsRef.current,
      });
    },
    [assignmentId, userId, t, toast, onClose, locale],
  );

  const handleReload = useCallback(async () => {
    setReloadBusy(true);
    try {
      clearTimerSession(`toolbox:${assignmentId}`);
      const { error } = await resetToolboxCompletionForReload({ assignmentId, userId });
      if (error) {
        toast({ title: t("toolbox.saveError"), description: error, variant: "destructive" });
        return;
      }
      setReloadKey((k) => k + 1);
      toast({ title: t("toolbox.toolReloaded"), description: t("toolbox.reloadHint") });
      window.dispatchEvent(new CustomEvent("aegis:refresh"));
    } finally {
      setReloadBusy(false);
    }
  }, [assignmentId, userId, t, toast]);

  const handleRequestClose = useCallback(() => {
    if (hasActiveToolboxSession()) {
      void recordCompletion("abandoned");
    } else {
      window.dispatchEvent(
        new CustomEvent(LOGOS_TOOLBOX_SESSION_END, {
          detail: { assignmentId, status: "closed" },
        }),
      );
      onClose();
    }
  }, [recordCompletion, onClose, assignmentId]);

  const getTypeLabel = (type: string) =>
    TOOLBOX_TYPE_META[type] ? t(TOOLBOX_TYPE_META[type].labelKey as any) : type;

  const renderExerciseBody = (row: ToolboxAssignmentRow) => {
    const renderable = toRenderableItem(row);
    const title = getLocalizedTitle(row);
    const sessionKey = `toolbox:${row.id}`;

    return (
      <ToolboxNebulaExerciseView
        key={`${row.id}-${reloadKey}`}
        item={renderable}
        locale={locale as Locale}
        title={title}
        variant="modal"
        sessionKey={sessionKey}
        onComplete={(payload) => void recordCompletion("completed", payload)}
        onAbandon={() => {}}
      />
    );
  };

  return (
    <>
      <Dialog open modal onOpenChange={() => {}}>
        <DialogContent
          overlayClassName="!z-[220] bg-black/90"
          showCloseButton={false}
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
          className={cn(
            "!fixed !inset-0 !left-0 !top-0 !z-[220] flex h-[100dvh] max-h-[100dvh] w-[100dvw] max-w-[100dvw] !translate-x-0 !translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-black p-0 data-[state=open]:!zoom-in-100",
          )}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-3 sm:p-4">
            {item ? (
              <div className="pointer-events-auto min-w-0 max-w-[min(100%,20rem)] rounded-2xl border border-border/30 bg-background/70 px-3 py-2 backdrop-blur-md sm:max-w-xs sm:px-4">
                <p className="truncate text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {getTypeLabel(item.content_type)}
                  {formatToolboxDurationLabel(
                    item.duration,
                    item.content_type,
                    toRenderableItem(item).widget_config,
                  ) ? (
                    <span className="opacity-70">
                      {" "}
                      ·{" "}
                      {formatToolboxDurationLabel(
                        item.duration,
                        item.content_type,
                        toRenderableItem(item).widget_config,
                      )}
                    </span>
                  ) : null}
                </p>
                <p className="truncate text-sm font-medium text-foreground">{getLocalizedTitle(item)}</p>
                <ToolboxAssignmentStatsStrip stats={stats ?? undefined} className="mt-1.5 min-w-0" />
              </div>
            ) : (
              <div />
            )}
            <div className="pointer-events-auto flex shrink-0 items-center gap-2">
              {item ? (
                <button
                  type="button"
                  onClick={() => void handleReload()}
                  disabled={reloadBusy}
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-border/40 bg-background/70 px-3 text-[9px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/30 hover:text-primary disabled:opacity-40"
                >
                  <RotateCcw size={11} />
                  {t("toolbox.reload")}
                </button>
              ) : null}
              <button
                type="button"
                onClick={handleRequestClose}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-border/40 bg-background/70 text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/30 hover:text-foreground"
                aria-label={t("general.close")}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="relative min-h-0 w-full flex-1">
            {item ? (
              renderExerciseBody(item)
            ) : (
              <p className="flex h-full items-center justify-center text-sm text-muted-foreground">
                {t("toolbox.loading")}
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={completionDialog.open}
        onOpenChange={(open) => {
          if (!open) setCompletionDialog({ open: false, status: "", title: "", stats: null });
        }}
      >
        <DialogContent className="ethereal-glass !z-[230] w-[calc(100vw-1.25rem)] max-w-sm overflow-x-hidden border-border/30 p-4 sm:p-6">
          <div className="flex flex-col items-center gap-4 py-2">
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl border",
                completionDialog.status === "completed"
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : completionDialog.status === "abandoned"
                    ? "border-destructive/30 bg-destructive/10 text-destructive"
                    : "border-border bg-secondary/20 text-muted-foreground",
              )}
            >
              {completionDialog.status === "completed" ? (
                <CheckCircle2 size={22} strokeWidth={1.5} />
              ) : completionDialog.status === "abandoned" ? (
                <XCircle size={22} strokeWidth={1.5} />
              ) : (
                <RotateCcw size={22} strokeWidth={1.5} />
              )}
            </div>
            <DialogHeader className="text-center space-y-1">
              <DialogTitle className="text-foreground text-center">
                {completionDialog.status === "completed"
                  ? t("toolbox.exerciseCompleted")
                  : completionDialog.status === "abandoned"
                    ? t("toolbox.exerciseAbandoned")
                    : t("toolbox.statusUpdated")}
              </DialogTitle>
              {completionDialog.title ? (
                <DialogDescription className="text-center text-sm">{completionDialog.title}</DialogDescription>
              ) : null}
            </DialogHeader>
            {completionDialog.status === "completed" ? (
              <div className="w-full space-y-2 rounded-xl border border-primary/20 bg-primary/5 p-3 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {locale === "en" ? "Post-protocol state" : "État post-protocole"}
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                  {[
                    { id: "tension_released" as const, labelFr: "Tension relâchée", labelEn: "Tension released", icon: "🌿" },
                    { id: "clarity_restored" as const, labelFr: "Clarté retrouvée", labelEn: "Clarity restored", icon: "⚡" },
                    { id: "still_in_resistance" as const, labelFr: "Encore en résistance", labelEn: "Still in resistance", icon: "🛡️" },
                  ].map((opt) => {
                    const isSelected = selectedPostState === opt.id;
                    return (
                      <Button
                        key={opt.id}
                        variant="outline"
                        type="button"
                        disabled={postStateSaving}
                        onClick={async () => {
                          setPostStateSaving(true);
                          const { error } = await updateToolboxPostState({
                            assignmentId,
                            userId,
                            postState: opt.id,
                          });
                          setPostStateSaving(false);
                          if (error) {
                            toast({ title: t("toolbox.saveError"), description: error, variant: "destructive" });
                            return;
                          }
                          setSelectedPostState(opt.id);
                        }}
                        className={cn(
                          "flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] transition-all",
                          isSelected
                            ? "border-primary bg-primary/20 text-primary font-medium"
                            : "border-border/40 bg-background/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                        )}
                      >
                        <span>{opt.icon}</span>
                        <span>{locale === "en" ? opt.labelEn : opt.labelFr}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {completionDialog.stats ? (
              <div className="w-full rounded-xl border border-border/30 bg-background/40 px-4 py-3">
                <ToolboxAssignmentStatsStrip stats={completionDialog.stats} className="justify-center" />
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setSelectedPostState(null);
                setCompletionDialog({ open: false, status: "", title: "", stats: null });
              }}
              className="min-h-[40px] rounded-full border border-border/40 px-6 text-[9px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
            >
              {t("general.close")}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ToolboxExerciseSessionProvider({
  userId,
  children,
  resumeStoredOpen = true,
  persistOpenInSession = true,
}: {
  userId: string | undefined;
  children: ReactNode;
  /** When false, do not auto-reopen an exercise left in sessionStorage (LOGOS voice). */
  resumeStoredOpen?: boolean;
  /** When false, opening/closing does not touch sessionStorage. */
  persistOpenInSession?: boolean;
}) {
  const [openAssignmentId, setOpenAssignmentId] = useState<string | null>(() =>
    userId && resumeStoredOpen ? loadOpenToolboxExerciseId(userId) : null,
  );

  useEffect(() => {
    if (!userId) {
      setOpenAssignmentId(null);
      return;
    }
    if (!resumeStoredOpen) {
      if (!persistOpenInSession) saveOpenToolboxExerciseId(userId, null);
      return;
    }
    const stored = loadOpenToolboxExerciseId(userId);
    if (stored) setOpenAssignmentId(stored);
  }, [userId, resumeStoredOpen, persistOpenInSession]);

  const openExercise = useCallback(
    (assignmentId: string) => {
      if (!userId) return;
      setOpenAssignmentId(assignmentId);
      if (persistOpenInSession) saveOpenToolboxExerciseId(userId, assignmentId);
    },
    [userId, persistOpenInSession],
  );

  const closeExercise = useCallback(() => {
    if (userId && persistOpenInSession) saveOpenToolboxExerciseId(userId, null);
    setOpenAssignmentId(null);
  }, [userId, persistOpenInSession]);

  const value = useMemo(
    () => ({ openAssignmentId, openExercise, closeExercise }),
    [openAssignmentId, openExercise, closeExercise],
  );

  return (
    <ToolboxExerciseSessionContext.Provider value={value}>
      {children}
      {userId && openAssignmentId ? (
        <ToolboxExerciseModalLayer
          key={openAssignmentId}
          userId={userId}
          assignmentId={openAssignmentId}
          onClose={closeExercise}
        />
      ) : null}
    </ToolboxExerciseSessionContext.Provider>
  );
}
