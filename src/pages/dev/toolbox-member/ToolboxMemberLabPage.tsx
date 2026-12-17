import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Database, FlaskConical } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  type ToolboxCompletionPayload,
  type ToolboxPostState,
  updateToolboxPostState,
  upsertToolboxCompletion,
} from "@/lib/toolbox-completion";
import { cn } from "@/lib/utils";
import { SeoHelmet } from "@/seo/SeoHelmet";
import { seoCanonical } from "@/seo/site";
import { ToolboxCircleView } from "./circle/ToolboxCircleView";
import { ToolboxOperationOverlay } from "./operation/ToolboxOperationOverlay";
import { ToolboxSealSheet } from "./seal/ToolboxSealSheet";
import { ToolboxTransmutationSheet } from "./transmutation/ToolboxTransmutationSheet";
import {
  TOOLBOX_MEMBER_LAB_DEMO_COMPLETIONS,
  TOOLBOX_MEMBER_LAB_DEMO_ITEMS,
} from "./toolboxMemberLabDemoData";
import type {
  ToolboxMemberLabCompletion,
  ToolboxMemberLabItem,
} from "./toolboxMemberLabModel";

type DataSource = "demo" | "live";
type LabPhase = "circle" | "seal" | "operation" | "transmutation";

/**
 * Dev-only member toolbox redesign lab.
 * Does not replace `/toolbox` production UI.
 */
const PHASE_LABEL_KEYS = {
  circle: "toolbox.memberLab.phaseCircle",
  seal: "toolbox.memberLab.phaseSeal",
  operation: "toolbox.memberLab.phaseOperation",
  transmutation: "toolbox.memberLab.phaseTransmutation",
} as const;

export default function ToolboxMemberLabPage() {
  const { user } = useAuth();
  const { locale, t } = useLanguage();
  const loc = locale === "en" ? "en" : "fr";

  const [source, setSource] = useState<DataSource>("demo");
  const [liveItems, setLiveItems] = useState<ToolboxMemberLabItem[]>([]);
  const [liveCompletions, setLiveCompletions] = useState<ToolboxMemberLabCompletion[]>([]);
  const [demoCompletions, setDemoCompletions] = useState<ToolboxMemberLabCompletion[]>(
    () => [...TOOLBOX_MEMBER_LAB_DEMO_COMPLETIONS],
  );
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);

  const [phase, setPhase] = useState<LabPhase>("circle");
  const phaseRef = useRef<LabPhase>(phase);
  phaseRef.current = phase;
  const [activeItem, setActiveItem] = useState<ToolboxMemberLabItem | null>(null);
  const [lastPayload, setLastPayload] = useState<ToolboxCompletionPayload | undefined>();
  const [postSaving, setPostSaving] = useState(false);

  const loadLive = useCallback(async () => {
    if (!user?.id) {
      setLiveError(t("toolbox.memberLab.signInRequired"));
      setLiveItems([]);
      setLiveCompletions([]);
      return;
    }
    setLiveLoading(true);
    setLiveError(null);
    try {
      const [itemsRes, compRes] = await Promise.all([
        supabase
          .from("toolbox_assignments")
          .select("*")
          .eq("user_id", user.id)
          .neq("user_delivery_status", "inactive")
          .order("assigned_at", { ascending: false }),
        supabase
          .from("toolbox_completions" as never)
          .select("assignment_id, status")
          .eq("user_id", user.id),
      ]);
      if (itemsRes.error) throw itemsRes.error;
      if (compRes.error) throw compRes.error;
      setLiveItems((itemsRes.data || []) as ToolboxMemberLabItem[]);
      setLiveCompletions((compRes.data || []) as ToolboxMemberLabCompletion[]);
    } catch (e) {
      setLiveError(e instanceof Error ? e.message : String(e));
    } finally {
      setLiveLoading(false);
    }
  }, [user?.id, t]);

  useEffect(() => {
    if (source === "live") void loadLive();
  }, [source, loadLive]);

  const items = source === "demo" ? TOOLBOX_MEMBER_LAB_DEMO_ITEMS : liveItems;
  const completions = source === "demo" ? demoCompletions : liveCompletions;

  const headerPhase = t(PHASE_LABEL_KEYS[phase]);

  const resetFlow = useCallback(() => {
    phaseRef.current = "circle";
    setPhase("circle");
    setActiveItem(null);
    setLastPayload(undefined);
    setPostSaving(false);
  }, []);

  const openSeal = useCallback((item: ToolboxMemberLabItem) => {
    phaseRef.current = "seal";
    setActiveItem(item);
    setPhase("seal");
  }, []);

  const beginOperation = useCallback((item: ToolboxMemberLabItem) => {
    phaseRef.current = "operation";
    setActiveItem(item);
    setPhase("operation");
  }, []);

  const markLocalCompleted = useCallback((assignmentId: string) => {
    if (source === "demo") {
      setDemoCompletions((prev) => {
        const without = prev.filter((c) => c.assignment_id !== assignmentId);
        return [...without, { assignment_id: assignmentId, status: "completed" }];
      });
      return;
    }
    setLiveCompletions((prev) => {
      const without = prev.filter((c) => c.assignment_id !== assignmentId);
      return [...without, { assignment_id: assignmentId, status: "completed" }];
    });
  }, [source]);

  const handleOperationComplete = useCallback(
    async (item: ToolboxMemberLabItem, payload?: ToolboxCompletionPayload) => {
      setLastPayload(payload);
      markLocalCompleted(item.id);

      if (source === "live" && user?.id && !item.id.startsWith("demo-")) {
        await upsertToolboxCompletion({
          assignmentId: item.id,
          userId: user.id,
          status: "completed",
          payload,
        });
        void loadLive();
      }

      phaseRef.current = "transmutation";
      setPhase("transmutation");
    },
    [loadLive, markLocalCompleted, source, user?.id],
  );

  const handlePostState = useCallback(
    async (postState: ToolboxPostState) => {
      if (!activeItem) return;
      setPostSaving(true);
      try {
        if (source === "live" && user?.id && !activeItem.id.startsWith("demo-")) {
          await updateToolboxPostState({
            assignmentId: activeItem.id,
            userId: user.id,
            postState,
          });
        }
      } finally {
        setPostSaving(false);
      }
    },
    [activeItem, source, user?.id],
  );

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SeoHelmet
        title={`Dev · ${t("toolbox.memberLab.headerWithPhase", { phase: headerPhase })}`}
        description={t("toolbox.memberLab.viewportHint")}
        canonical={seoCanonical("/dev/toolbox-member")}
        noindex
      />
      <div className="sticky top-0 z-20 border-b border-border/30 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
          <Link
            to="/dev"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border/40 px-3 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Dev
          </Link>
          <span className="font-cinzel text-[11px] uppercase tracking-[0.18em] text-[#c9a24b]">
            {t("toolbox.memberLab.headerWithPhase", { phase: headerPhase })}
          </span>
          <span className="ml-auto hidden font-barlow text-xs text-muted-foreground sm:inline">
            {t("toolbox.memberLab.viewportHint")}
          </span>
        </div>
        <div className="mx-auto flex max-w-2xl gap-2 px-4 pb-3 sm:px-6">
          <button
            type="button"
            onClick={() => {
              resetFlow();
              setSource("demo");
            }}
            className={cn(
              "inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border px-3 text-sm",
              source === "demo"
                ? "border-[#c9a24b]/40 bg-[#c9a24b]/15 text-[#c9a24b]"
                : "border-border/40 text-muted-foreground",
            )}
          >
            <FlaskConical className="size-3.5" aria-hidden />
            {t("toolbox.memberLab.demo")}
          </button>
          <button
            type="button"
            onClick={() => {
              resetFlow();
              setSource("live");
            }}
            className={cn(
              "inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border px-3 text-sm",
              source === "live"
                ? "border-[#c9a24b]/40 bg-[#c9a24b]/15 text-[#c9a24b]"
                : "border-border/40 text-muted-foreground",
            )}
          >
            <Database className="size-3.5" aria-hidden />
            {t("toolbox.memberLab.myAssignments")}
          </button>
        </div>
      </div>

      {source === "live" && liveLoading ? (
        <p className="px-4 py-10 text-center font-barlow text-sm text-muted-foreground">
          {t("toolbox.memberLab.loading")}
        </p>
      ) : source === "live" && liveError ? (
        <p className="px-4 py-10 text-center font-barlow text-sm text-destructive">{liveError}</p>
      ) : (
        <ToolboxCircleView
          items={items}
          completions={completions}
          locale={loc}
          onOpenSeal={openSeal}
        />
      )}

      <ToolboxSealSheet
        item={activeItem}
        locale={loc}
        open={phase === "seal" && Boolean(activeItem)}
        onOpenChange={(open) => {
          // Only dismiss to Circle when the user closes the Seal —
          // not when we transition Seal → Operation (controlled open→false).
          if (!open && phaseRef.current === "seal") resetFlow();
        }}
        onBeginOperation={beginOperation}
      />

      <ToolboxOperationOverlay
        item={activeItem}
        locale={loc}
        open={phase === "operation" && Boolean(activeItem)}
        onClose={resetFlow}
        onComplete={(item, payload) => void handleOperationComplete(item, payload)}
      />

      <ToolboxTransmutationSheet
        key={activeItem ? `transmute-${activeItem.id}` : "transmute"}
        item={activeItem}
        locale={loc}
        open={phase === "transmutation" && Boolean(activeItem)}
        saving={postSaving}
        onSelect={(postState) => void handlePostState(postState)}
        onClose={resetFlow}
      />

      {lastPayload?.elapsedSec != null && phase === "transmutation" ? (
        <span className="sr-only">
          elapsed {Math.round(lastPayload.elapsedSec)}s
        </span>
      ) : null}
    </div>
  );
}
