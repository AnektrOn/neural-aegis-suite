import { useMemo } from "react";
import { useDashboardPulsePreview } from "./useDashboardPulsePreview";
import { useDashboardAssessmentPrompt } from "./useDashboardAssessmentPrompt";
import { format } from "date-fns";
import { fr, enUS } from "date-fns/locale";
import QuickLogModal from "@/components/QuickLogModal";
import { DashboardPriorityBanner } from "@/components/DashboardPriorityBanner";
import { useLanguage } from "@/i18n/LanguageContext";
import type { UserMaturityProfile } from "@/lib/userMaturity";
import type { AegisHealthScore } from "@/types/aegisHealth";
import { buildBioExecutiveViewModel } from "@/features/bio-executive-dashboard/buildBioExecutiveViewModel";
import { buildExocortexHeroUi } from "@/features/bio-executive-dashboard/bioExecutiveHeroPresentation";
import { BioExecutiveMobileDashboard } from "@/features/bio-executive-dashboard/BioExecutiveMobileDashboard";
import { MemberMobileSnapFeed } from "@/layouts/MemberMobileSnap";
import { useBioExecutiveHero } from "@/features/bio-executive-dashboard/useBioExecutiveHero";
import type { BioExecutiveHabitRow, BioExecutiveMoodVitals } from "@/features/bio-executive-dashboard/types";
import type { MobileHabit, WeeklyDigest } from "./dashboard-shared";

export interface DashboardMobileProps {
  userId: string;
  loading: boolean;
  isError: boolean;
  onRetry: () => void;
  stats: { moodAvg: string; openDecisions: string; habitsDone: string };
  digest: WeeklyDigest | null;
  decisions: Array<{ id: string; name: string; priority: number; created_at?: string }>;
  mobileHabits: MobileHabit[];
  totalHabits: number;
  lastJournalEntry: { content: string; created_at: string } | null;
  showQuickLog: boolean;
  onQuickLogOpen: () => void;
  onQuickLogClose: () => void;
  toggleMobileHabit: (habitId: string) => void;
  timeAgoLabel: (dateStr: string) => string;
  maturity: UserMaturityProfile | null;
  showWelcome: boolean;
  showSetupBanner: boolean;
  showPostAssessment: boolean;
  onWelcomeDismiss: () => void;
  onPostAssessmentClose: () => void;
  toolboxTodo?: number;
  toolboxFocusId?: string | null;
  aegisScore: AegisHealthScore | null;
  aegisScoreDelta: number;
  moodVitals?: BioExecutiveMoodVitals | null;
  oldestDecisionDays?: number;
  maxDecisionPriority?: number;
  scoreTrendSparkline?: number[];
  desktopLayout?: boolean;
}

function mapHabitRows(mobileHabits: MobileHabit[]): BioExecutiveHabitRow[] {
  return mobileHabits.map((h) => ({
    id: h.id,
    name: h.name,
    done: h.completed,
    tag: h.category || "—",
    time: "—",
  }));
}

export function DashboardMobile(props: DashboardMobileProps) {
  const { t, locale } = useLanguage();
  const {
    loading,
    isError,
    onRetry,
    stats,
    digest,
    decisions,
    mobileHabits,
    lastJournalEntry,
    showQuickLog,
    onQuickLogOpen,
    onQuickLogClose,
    toggleMobileHabit,
    timeAgoLabel,
    maturity,
    showWelcome,
    showSetupBanner,
    showPostAssessment,
    onWelcomeDismiss,
    onPostAssessmentClose,
    toolboxTodo = 0,
    toolboxFocusId = null,
    aegisScore,
    aegisScoreDelta,
    moodVitals = null,
    oldestDecisionDays = 0,
    maxDecisionPriority = 0,
    scoreTrendSparkline = [],
    desktopLayout = false,
  } = props;

  const pulseCard = useDashboardPulsePreview(locale, props.userId);
  const assessmentPrompt = useDashboardAssessmentPrompt(props.userId);

  const maturityCompletionScore = maturity?.completionScore ?? 0;

  const { heroData } = useBioExecutiveHero(desktopLayout ? props.userId : undefined);
  const exocortexUi = useMemo(() => {
    if (!desktopLayout || !heroData) return null;
    try {
      return buildExocortexHeroUi(heroData, locale === "fr" ? "fr" : "en");
    } catch (err) {
      console.error("[dashboard] exocortexUi build failed", err);
      return null;
    }
  }, [desktopLayout, heroData, locale]);

  const hour = new Date().getHours();
  const sessionLabel =
    hour < 12
      ? t("dashboard.sessionMorning")
      : hour < 18
        ? t("dashboard.sessionAfternoon")
        : t("dashboard.sessionEvening");

  const completedHabits = mobileHabits.filter((h) => h.completed).length;
  const habitProgressPct =
    mobileHabits.length > 0 ? Math.round((completedHabits / mobileHabits.length) * 100) : digest?.habitRate ?? 0;

  const headerDate = format(new Date(), "EEE d MMM", {
    locale: locale === "fr" ? fr : enUS,
  });

  const viewModel = buildBioExecutiveViewModel({
    locale: locale === "fr" ? "fr" : "en",
    sessionLabel,
    digest,
    moodAvg: stats.moodAvg,
    openDecisions: stats.openDecisions,
    aegisScore,
    aegisScoreDelta,
    habitProgressPct,
    firstOpenDecisionName: decisions[0]?.name,
    journalSnippet: lastJournalEntry?.content?.slice(0, 120) ?? null,
    moodVitals,
    oldestDecisionDays,
    maxDecisionPriority,
    scoreTrendSparkline,
    openDecisionItems: decisions.map((d) => ({
      id: d.id,
      name: d.name,
      priority: d.priority,
      ageDays: d.created_at
        ? Math.max(0, Math.floor((Date.now() - new Date(d.created_at).getTime()) / 86400000))
        : oldestDecisionDays,
    })),
    toolboxInbox: {
      missing: toolboxTodo,
      newer: 0,
      favorites: 0,
      nextItem:
        toolboxTodo > 0
          ? { id: toolboxFocusId ?? "toolbox-todo", title: t("dashboard.mobileToolboxTodo") }
          : null,
    },
    pulseCard: pulseCard ?? undefined,
  });

  const aiTransparencyBody =
    locale === "fr"
      ? `Synthèse à partir de ${completedHabits} habitudes cochées aujourd'hui, humeur ${stats.moodAvg} et score Aegis. Calcul local côté app.`
      : `Summary from ${completedHabits} habits checked today, mood ${stats.moodAvg}, and Aegis score. Computed in-app.`;

  const bioExecutiveLab = loading ? (
    <div className="min-h-[60vh] space-y-3 p-4">
      <div className="skeleton h-[320px] rounded-2xl" />
      <div className="skeleton h-[72px] rounded-2xl" />
      <div className="skeleton h-[220px] rounded-2xl" />
    </div>
  ) : (
    <BioExecutiveMobileDashboard
      headerDate={headerDate}
      viewModel={viewModel}
      habits={mapHabitRows(mobileHabits)}
      onToggleHabit={toggleMobileHabit}
      onQuickLogOpen={onQuickLogOpen}
      quickLogTitle={t("dashboard.mobileLogNow")}
      quickLogSubtitle={t("dashboard.mobileLogSubtitle")}
      aiTransparencyBody={aiTransparencyBody}
      desktopLayout={desktopLayout}
      exocortexUi={exocortexUi}
      immersiveAppShell
      maturityCompletionScore={maturityCompletionScore}
      showAssessmentPrompt={!showWelcome && !showSetupBanner && assessmentPrompt}
    />
  );

  const loadErrorBanner = isError ? (
    <div className="flex flex-col gap-2 rounded-2xl border border-destructive/35 bg-destructive/10 px-3 py-3 sm:flex-row sm:items-center sm:px-4 m-4">
      <p className="flex-1 font-barlow text-sm text-destructive">{t("dashboard.loadError")}</p>
      <button
        type="button"
        className="rounded-xl border border-destructive/40 bg-background/80 px-3 py-2 font-barlow text-xs font-medium uppercase tracking-wide text-destructive hover:bg-destructive/10 min-h-[44px]"
        onClick={onRetry}
      >
        {t("dashboard.retry")}
      </button>
    </div>
  ) : null;

  if (desktopLayout) {
    return (
      <>
        {loadErrorBanner}
        {bioExecutiveLab}
        <QuickLogModal open={showQuickLog} onClose={onQuickLogClose} />
      </>
    );
  }

  return (
    <div
      className={
        desktopLayout
          ? "max-w-full overflow-x-clip p-0 pb-[calc(var(--mobile-dock-padding)+0.5rem)] lg:pb-[calc(var(--mobile-dock-padding)+1rem)]"
          : "mobile-section-gap max-w-full overflow-x-clip pt-0 pb-0 flex flex-col flex-1 min-h-0"
      }
    >
      <DashboardPriorityBanner
        maturity={maturity}
        showPostAssessment={showPostAssessment}
        showWelcome={showWelcome}
        showSetupBanner={showSetupBanner && !showWelcome}
        oldestDecisionDays={oldestDecisionDays}
        onPostAssessmentClose={onPostAssessmentClose}
        onWelcomeDismiss={onWelcomeDismiss}
      />
      {isError && (
        <div className="flex flex-col gap-2 rounded-2xl border border-destructive/35 bg-destructive/10 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
          <p className="flex-1 font-barlow text-sm text-destructive">{t("dashboard.loadError")}</p>
          <button
            type="button"
            className="rounded-xl border border-destructive/40 bg-background/80 px-3 py-2 font-barlow text-xs font-medium uppercase tracking-wide text-destructive hover:bg-destructive/10 min-h-[44px]"
            onClick={onRetry}
          >
            {t("dashboard.retry")}
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          <div className="skeleton h-[320px] rounded-2xl" />
          <div className="skeleton h-[72px] rounded-2xl" />
          <div className="skeleton h-[220px] rounded-2xl" />
        </div>
      ) : (
        <MemberMobileSnapFeed variant="dashboard" className="min-h-0 flex-1">
          {bioExecutiveLab}
        </MemberMobileSnapFeed>
      )}

      <QuickLogModal open={showQuickLog} onClose={onQuickLogClose} />
    </div>
  );
}
