import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Clock, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  coverFlowCardStyle,
  useCoverFlowDragSwipe,
} from "@/components/ui/cover-flow/coverFlowShelf";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";
import { MemberMobileSnapFeed, MemberMobileSnapSection } from "@/layouts/MemberMobileSnap";
import type { SampleProfile } from "@/features/archetype-deepdive-v2/domain/sampleProfile";
import {
  ArchetypeFlipCard,
} from "@/features/archetype-deepdive-v2/components/DeepDiveUserCards";
import { DeepDiveRadarChart } from "@/features/archetype-deepdive-v2/components/DeepDiveRadarChart";
import { V4CartographyHeroPanel } from "@/features/archetype-assessment/components/v4-cartography/V4CartographyHeroPanel";
import type { ArchetypeKey, V4PoleAnalysis } from "@/features/archetype-assessment/domain/types";
import { poleKey } from "@/features/archetype-assessment/domain/poleScores";
import type { TaoPersonaSummary } from "@/features/tao-portrait/lib/buildTaoPersonaSummary";
import { TaoPortraitPanel } from "@/features/tao-portrait/components/TaoPortraitPanel";
import type { TaoPortraitPartRow } from "@/features/tao-portrait/domain/types";
import { escapeHtml } from "@/lib/sanitizeHtml";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Flame, AlertTriangle } from "lucide-react";
import { archLabel } from "@/features/archetype-deepdive-v2/domain/narrativeContent";
import type { PortraitLensAction, PortraitLensCard } from "../lib/portraitLensTypes";
import { findClinicalReportForLens } from "../lib/portraitLensClinical";
import { markUserReportRead } from "@/features/user-reports/service";
import { UserReportModal } from "@/features/user-reports/UserReportModal";
import type { UserReport } from "@/features/user-reports/types";
import { themeFor } from "../lib/archetypeTheme";

/** Session pole-activation % from V4 analysis (DB-backed), not narrative share ratios. */
function poleLightShadowPct(
  analysis: V4PoleAnalysis | null | undefined,
  archetype: string,
): { lightPct: number; shadowPct: number } | null {
  if (!analysis?.poleActivation) return null;
  const key = archetype as ArchetypeKey;
  const light = analysis.poleActivation[poleKey(key, "light")];
  const shadow = analysis.poleActivation[poleKey(key, "shadow")];
  if (!Number.isFinite(light) && !Number.isFinite(shadow)) return null;
  return {
    lightPct: Math.round(Number(light) || 0),
    shadowPct: Math.round(Number(shadow) || 0),
  };
}

const SNAP_PANEL =
  "rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl";

function SnapSlideHeader({
  step,
  title,
  kicker,
  description,
}: {
  step: string;
  title: string;
  kicker?: string;
  description?: string;
}) {
  return (
    <header className="shrink-0 space-y-1">
      <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-[hsl(var(--aegis-warm)/0.9)]">
        {step}
      </p>
      <h2 className="font-cormorant-display text-[1.85rem] leading-[1.05] tracking-tight text-foreground">
        {title}
      </h2>
      {kicker ? (
        <p className="font-cinzel text-[9px] uppercase tracking-[0.22em] text-muted-foreground">{kicker}</p>
      ) : null}
      {description ? (
        <p className="text-xs leading-snug text-muted-foreground font-body line-clamp-2">{description}</p>
      ) : null}
    </header>
  );
}

function rankLabel(rank: "dominant" | "secondaire" | "tertiaire", locale: "fr" | "en"): string {
  if (rank === "secondaire") return locale === "fr" ? "Secondaire" : "Secondary";
  if (rank === "tertiaire") return locale === "fr" ? "Tertiaire" : "Tertiary";
  return "Dominant";
}

function narrativeInlineHtml(text: string): string {
  return escapeHtml(text ?? "")
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-text-primary">$1</strong>')
    .replace(/\n/g, "<br />");
}

function statusBadge(lens: PortraitLensCard, locale: "fr" | "en"): string {
  if (lens.comingSoon) return locale === "fr" ? "Bientôt" : "Soon";
  if (lens.locked) return locale === "fr" ? "À débloquer" : "Locked";
  if (locale === "fr") {
    if (lens.status === "ready") return "Publié";
    if (lens.status === "partial") return "En cours";
    return "À venir";
  }
  if (lens.status === "ready") return "Published";
  if (lens.status === "partial") return "In progress";
  return "Upcoming";
}

type Props = {
  lenses: PortraitLensCard[];
  profile: SampleProfile;
  v4Analysis?: V4PoleAnalysis | null;
  taoSummary: TaoPersonaSummary | null;
  taoParts?: TaoPortraitPartRow[];
  displayName?: string | null;
  initialLensId?: string;
  loading?: boolean;
  clinicalReports?: UserReport[];
};

export function PersonaPortraitsMobileSnap({
  lenses,
  profile,
  v4Analysis = null,
  taoSummary,
  taoParts,
  displayName,
  initialLensId,
  loading,
  clinicalReports = [],
}: Props) {
  const { locale, t } = useLanguage();
  const n = profile.narrative;
  const [activeIndex, setActiveIndex] = useState(() => {
    if (initialLensId) {
      const idx = lenses.findIndex((l) => l.id === initialLensId);
      if (idx >= 0) return idx;
    }
    return 0;
  });
  const [allianceOpen, setAllianceOpen] = useState<string | null>(null);
  const [clinicalModal, setClinicalModal] = useState<UserReport | null>(null);
  const swipeSurfaceRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  const activeLens = lenses[activeIndex] ?? lenses[0];
  const showMyss = activeLens?.detailKind === "myss" && activeLens.status !== "empty";
  const showTao =
    activeLens?.detailKind === "tao" &&
    (activeLens.status === "ready" || activeLens.status === "partial");

  useEffect(() => {
    if (activeIndex >= lenses.length) setActiveIndex(Math.max(0, lenses.length - 1));
  }, [lenses.length, activeIndex]);

  const goTo = (index: number) => {
    const len = lenses.length;
    if (len === 0) return;
    setActiveIndex(((index % len) + len) % len);
  };
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, lenses.length]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, lenses.length]);
  useCoverFlowDragSwipe(swipeSurfaceRef, goPrev, goNext);

  const openAlliance = n.archetypeBlocks.find((b) => b.archetype === allianceOpen) ?? null;
  const openAlliancePoles = openAlliance
    ? poleLightShadowPct(v4Analysis, openAlliance.archetype)
    : null;

  return (
    <MemberMobileSnapFeed className="persona-portraits-mobile-snap">
      {/* Slide 1 — Coverflow lenses */}
      <MemberMobileSnapSection className="!px-0">
        <div className="member-mobile-snap-section__grow min-h-0 flex flex-col px-3">
          <div className="mb-2 flex items-center justify-between gap-2 shrink-0 member-top-dock-clearance">
            <Link
              to="/persona"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--aegis-warm))]"
            >
              <ArrowLeft size={12} aria-hidden />
              {t("persona.portraits.backToPersona")}
            </Link>
            <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {t("persona.portraits.pageTitle")}
            </p>
          </div>

          <div
            ref={swipeSurfaceRef}
            className="min-h-0 flex-1 touch-pan-x cursor-grab select-none"
            style={{ touchAction: "pan-x pinch-zoom" }}
          >
            <div
              className="relative mx-auto flex h-full w-full max-w-5xl items-center justify-center overflow-x-clip"
              style={{ perspective: "1200px", perspectiveOrigin: "50% 40%" }}
              role="tablist"
              aria-label={t("persona.portraits.selectorLabel")}
            >
              <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
                {lenses.map((lens, index) => {
                  const offset = index - activeIndex;
                  const Icon = lens.icon;
                  const flow = coverFlowCardStyle(offset, reduceMotion);
                  const isCenter = offset === 0;
                  const hasCoverArt = Boolean(lens.coverArtUrl);
                  const veilAuthor = Boolean(lens.locked || lens.comingSoon);
                  const showCoverPortrait = hasCoverArt && !veilAuthor;
                  const badge = statusBadge(lens, locale);

                  return (
                    <button
                      key={lens.id}
                      type="button"
                      role="tab"
                      aria-selected={isCenter}
                      onClick={() => {
                        if (!isCenter) goTo(index);
                      }}
                      className={cn(
                        "absolute left-1/2 top-1/2 flex w-[min(78vw,20.5rem)] flex-col rounded-[1.75rem] border text-left overflow-hidden",
                        "bg-gradient-to-b from-background/95 via-card/80 to-card/60 shadow-[0_16px_48px_rgba(0,0,0,0.45)]",
                        "aspect-[3/4] min-h-0 max-h-[min(62dvh,28rem)]",
                        hasCoverArt ? "p-0" : "p-5",
                        isCenter ? "cursor-default" : "cursor-pointer",
                      )}
                      style={{
                        ...flow,
                        borderColor: `color-mix(in srgb, ${lens.accentColor} ${isCenter ? 48 : 28}%, hsl(var(--border)))`,
                      }}
                    >
                      {showCoverPortrait ? (
                        <>
                          <img
                            src={lens.coverArtUrl}
                            alt=""
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
                            loading="lazy"
                            draggable={false}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/10" />
                          <span className="absolute right-3 top-3 z-[1] rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 font-cinzel text-[8px] font-semibold uppercase tracking-wider text-white/95">
                            {badge}
                          </span>
                          <div className="relative z-[1] mt-auto flex flex-col p-5 pt-16">
                            <p className="font-cormorant text-[2rem] leading-[1.05] text-white">{t(lens.frameworkKey)}</p>
                            <p className="mt-2 font-cinzel text-[10px] uppercase tracking-[0.2em] text-white/75 line-clamp-2">
                              {t(lens.systemKey)}
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="relative flex items-start justify-between gap-2 p-1">
                            <div
                              className="flex h-12 w-12 items-center justify-center rounded-xl border"
                              style={{
                                borderColor: `color-mix(in srgb, ${lens.accentColor} 35%, transparent)`,
                                background: `color-mix(in srgb, ${lens.accentColor} 14%, transparent)`,
                                color: lens.accentColor,
                              }}
                            >
                              {veilAuthor ? <Lock size={18} /> : <Icon size={22} strokeWidth={1.5} />}
                            </div>
                            <span className="rounded-full border border-border/40 px-2 py-0.5 font-cinzel text-[8px] font-semibold uppercase tracking-wider text-muted-foreground">
                              {badge}
                            </span>
                          </div>
                          <div className="relative mt-auto pt-6">
                            <p className="font-cormorant text-[2rem] leading-[1.05] text-foreground">{t(lens.frameworkKey)}</p>
                            <p className="mt-2 font-cinzel text-[10px] uppercase tracking-[0.18em] text-muted-foreground line-clamp-2">
                              {t(lens.systemKey)}
                            </p>
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-2 flex shrink-0 items-center justify-center gap-3 pb-1">
            <Button type="button" variant="outline" size="icon" className="h-9 w-9 rounded-full" onClick={goPrev}>
              <ChevronLeft size={18} />
            </Button>
            <div className="flex gap-1.5">
              {lenses.map((lens, i) => (
                <button
                  key={lens.id}
                  type="button"
                  aria-label={t(lens.frameworkKey)}
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === activeIndex ? "w-5 bg-foreground/90" : "w-2 bg-muted-foreground/35",
                  )}
                />
              ))}
            </div>
            <Button type="button" variant="outline" size="icon" className="h-9 w-9 rounded-full" onClick={goNext}>
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      </MemberMobileSnapSection>

      {showMyss ? (
        <>
          {/* Slide 2 — Title + cartography */}
          <MemberMobileSnapSection>
            <div className="member-mobile-snap-section__grow min-h-0 flex flex-col gap-3 overflow-hidden">
              <SnapSlideHeader
                step={`01 · ${t("deepDive.tabCartography")}`}
                title={activeLens.title || t("deepDive.tabCartography")}
                description={activeLens.excerpt ?? undefined}
              />
              <div className={cn(SNAP_PANEL, "min-h-0 flex-1 overflow-hidden p-2")}>
                <div className="h-full min-h-0 overflow-hidden">
                  {v4Analysis ? <V4CartographyHeroPanel analysis={v4Analysis} /> : null}
                </div>
              </div>
            </div>
          </MemberMobileSnapSection>

          {/* Slide 3 — Overview + Light Alliance (modals) */}
          <MemberMobileSnapSection>
            <div className="member-mobile-snap-section__grow min-h-0 flex flex-col gap-3 overflow-hidden">
              <SnapSlideHeader
                step={`02 · ${t("deepDive.tabOverview")}`}
                title={t("deepDive.landscapeTitle")}
                kicker={t("deepDive.lightAlliance")}
              />

              <ul className="flex min-h-0 flex-[1.35] gap-2.5" role="list">
                {n.archetypeBlocks.map((b, i) => {
                  const th = themeFor(b.archetype);
                  const Icon = th.icon;
                  const rank = rankLabel(b.rank, locale);
                  return (
                    <li key={b.archetype} className="min-h-0 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => setAllianceOpen(b.archetype)}
                        aria-label={`${archLabel(b.archetype, locale)} — ${rank}`}
                        className={cn(
                          "group relative flex h-full w-full min-h-11 flex-col justify-between overflow-hidden rounded-2xl border px-3 py-4 text-left",
                          "backdrop-blur-xl transition-transform duration-200 active:scale-[0.98]",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--aegis-warm)/0.55)]",
                        )}
                        style={{
                          borderColor: `color-mix(in srgb, ${th.color} ${i === 0 ? 48 : 28}%, transparent)`,
                          background: `linear-gradient(165deg, color-mix(in srgb, ${th.color} 16%, transparent) 0%, rgba(255,255,255,0.03) 55%, transparent 100%)`,
                          boxShadow:
                            i === 0
                              ? `0 0 48px -18px color-mix(in srgb, ${th.color} 55%, transparent)`
                              : undefined,
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className="flex size-10 shrink-0 items-center justify-center rounded-xl border"
                            style={{
                              borderColor: `color-mix(in srgb, ${th.color} 40%, transparent)`,
                              background: `color-mix(in srgb, ${th.color} 14%, transparent)`,
                              color: th.color,
                            }}
                          >
                            <Icon size={20} strokeWidth={1.35} aria-hidden />
                          </span>
                          <span className="font-cormorant text-3xl font-light leading-none tabular-nums text-foreground/35">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="mt-auto space-y-1.5 pt-4">
                          <p className="font-cinzel text-[8px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                            {rank}
                          </p>
                          <p className="font-cormorant text-[1.35rem] leading-[1.05] text-foreground">
                            {archLabel(b.archetype, locale)}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className={cn(SNAP_PANEL, "relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden p-4")}>
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full opacity-40 blur-2xl"
                  style={{
                    background: `color-mix(in srgb, ${themeFor(n.archetypeBlocks[0]?.archetype ?? "mystic").color} 35%, transparent)`,
                  }}
                />
                <p
                  className="relative font-cormorant text-[1.05rem] leading-relaxed text-foreground/85 sm:text-lg"
                  dangerouslySetInnerHTML={{ __html: narrativeInlineHtml(n.overviewLead) }}
                />
              </div>
            </div>
          </MemberMobileSnapSection>

          {/* Slide 4 — Radar */}
          <MemberMobileSnapSection>
            <div className="member-mobile-snap-section__grow min-h-0 flex flex-col gap-3 overflow-hidden">
              <SnapSlideHeader
                step={`02 · ${t("deepDive.tabOverview")}`}
                title={locale === "fr" ? "Radar archétypal" : "Archetypal radar"}
                kicker={t("deepDive.landscapeTitle")}
              />
              <div className={cn(SNAP_PANEL, "min-h-0 flex-1 overflow-hidden p-2")}>
                <DeepDiveRadarChart profile={profile} embedded />
              </div>
            </div>
          </MemberMobileSnapSection>

          {/* Slides 5–7 — one flip card per archetype */}
          {n.archetypeBlocks.map((b, i) => (
            <MemberMobileSnapSection key={b.archetype}>
              <div className="member-mobile-snap-section__grow min-h-0 flex flex-col gap-3 overflow-hidden">
                <SnapSlideHeader
                  step={`03 · ${t("deepDive.tabArchetypes")}`}
                  title={archLabel(b.archetype, locale)}
                  kicker={rankLabel(b.rank, locale)}
                  description={i === 0 ? t("deepDive.neuralDeckDesc") : b.tagline}
                />
                <div className="min-h-0 flex-1">
                  <ArchetypeFlipCard
                    archetype={b.archetype}
                    rank={b.rank}
                    tagline={b.tagline}
                    gives={b.gives}
                    watchOut={b.watchOut}
                    fill
                    className="h-full"
                  />
                </div>
              </div>
            </MemberMobileSnapSection>
          ))}

          {/* Slide 8 — Survival shadows */}
          <MemberMobileSnapSection>
            <div className="member-mobile-snap-section__grow min-h-0 flex flex-col gap-3 overflow-hidden">
              <SnapSlideHeader
                step={`04 · ${t("deepDive.tabSurvival")}`}
                title={t("deepDive.shadowCouncil")}
                kicker={t("deepDive.survivalShadowsKicker")}
              />
              <div className={cn(SNAP_PANEL, "flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-3")}>
                <div className="grid min-h-0 flex-1 grid-cols-2 gap-2.5 content-stretch">
                  {profile.survival.map((s) => {
                    const pct = Math.round(s.intensity * 100);
                    const isHot = s.intensity >= 0.5;
                    return (
                      <div
                        key={s.archetype}
                        className={cn(
                          "flex min-h-0 flex-col justify-between rounded-2xl border p-3",
                          isHot
                            ? "border-accent-warning/35 bg-accent-warning/[0.06]"
                            : "border-white/10 bg-white/[0.02]",
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="truncate font-cormorant text-lg leading-tight text-foreground">
                            {archLabel(s.archetype, locale)}
                          </span>
                          <span
                            className={cn(
                              "shrink-0 font-cormorant text-xl font-light tabular-nums leading-none",
                              isHot ? "text-accent-warning" : "text-muted-foreground",
                            )}
                          >
                            {pct}%
                          </span>
                        </div>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              isHot ? "bg-accent-warning" : "bg-white/25",
                            )}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p
                  className="shrink-0 font-cormorant text-[1.05rem] leading-relaxed text-foreground/80 line-clamp-4"
                  dangerouslySetInnerHTML={{ __html: narrativeInlineHtml(n.survivalUser) }}
                />
              </div>
            </div>
          </MemberMobileSnapSection>

          {/* Slide 9 — Narrative / cross-clinical diagnostic */}
          <MemberMobileSnapSection>
            <div className="member-mobile-snap-section__grow min-h-0 flex flex-col gap-3 overflow-hidden">
              <SnapSlideHeader
                step={`05 · ${t("deepDive.tabNarrative")}`}
                title={t("deepDive.crossDiagnosticTitle")}
                kicker={t("deepDive.narrativeKicker")}
              />
              <div className={cn(SNAP_PANEL, "flex min-h-0 flex-1 flex-col gap-3 overflow-hidden bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-4")}>
                <p
                  className="shrink-0 font-cormorant text-[1.05rem] leading-relaxed text-foreground/85 line-clamp-6"
                  dangerouslySetInnerHTML={{ __html: narrativeInlineHtml(n.closingNarrativeUser) }}
                />
                <div className="min-h-0 flex-1 grid gap-2.5 overflow-hidden">
                  <div className="min-h-0 overflow-hidden rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-3">
                    <p className="mb-2 font-cinzel text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-300/85">
                      {t("deepDive.strengthsToLean")}
                    </p>
                    <ul className="space-y-1.5">
                      {n.strengths.slice(0, 3).map((s, i) => (
                        <li
                          key={i}
                          className="font-cormorant text-sm leading-snug text-foreground/80 line-clamp-2"
                          dangerouslySetInnerHTML={{ __html: narrativeInlineHtml(s) }}
                        />
                      ))}
                    </ul>
                  </div>
                  <div className="min-h-0 overflow-hidden rounded-2xl border border-accent-warning/20 bg-accent-warning/[0.06] p-3">
                    <p className="mb-2 font-cinzel text-[9px] font-semibold uppercase tracking-[0.2em] text-accent-warning/85">
                      {t("deepDive.watchPoints")}
                    </p>
                    <ul className="space-y-1.5">
                      {n.vigilance.slice(0, 3).map((v, i) => (
                        <li key={i} className="font-cormorant text-sm leading-snug text-foreground/80 line-clamp-2">
                          {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </MemberMobileSnapSection>

          {/* Slide 10 — Practices + clinical CTA */}
          <MemberMobileSnapSection>
            <div className="member-mobile-snap-section__grow min-h-0 flex flex-col gap-3 overflow-hidden">
              <SnapSlideHeader
                step={`06 · ${t("deepDive.tabPractices")}`}
                title={t("deepDive.recommendedExercises")}
                kicker={t("deepDive.tabPractices")}
              />
              <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 content-stretch overflow-hidden">
                {n.practices.slice(0, 4).map((p, i) => {
                  const m = p.title.match(/(\d+)\s*min/i);
                  const duration = m ? `${m[1]} min` : null;
                  const cleanTitle = p.title.replace(/\s*[—-]\s*\d+\s*min/i, "").trim();
                  return (
                    <div
                      key={i}
                      className={cn(SNAP_PANEL, "flex min-h-0 flex-col justify-center px-3.5 py-3")}
                    >
                      <div className="mb-1 flex items-start justify-between gap-2">
                        <h4 className="font-cinzel text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground leading-tight line-clamp-2">
                          {cleanTitle}
                        </h4>
                        {duration ? (
                          <Badge
                            variant="outline"
                            className="shrink-0 border-white/10 font-cinzel text-[9px] text-muted-foreground"
                          >
                            <Clock size={9} className="mr-1" />
                            {duration}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="font-cormorant text-sm leading-snug text-foreground/75 line-clamp-3">
                        {p.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="member-mobile-snap-section__footer shrink-0 space-y-2">
              {activeLens.actions.map((action: PortraitLensAction) => {
                if (action.intent === "clinical") {
                  const clinicalReport = findClinicalReportForLens(clinicalReports, activeLens.id);
                  return (
                    <div key={action.labelKey} className="space-y-1">
                      <Button
                        type="button"
                        disabled={!clinicalReport}
                        className="min-h-[48px] w-full gap-2 font-cinzel text-[11px] font-semibold uppercase tracking-wider"
                        onClick={() => {
                          if (!clinicalReport) return;
                          setClinicalModal(clinicalReport);
                          void markUserReportRead(clinicalReport.id);
                        }}
                      >
                        {t(action.labelKey)}
                        <ArrowUpRight size={14} aria-hidden />
                      </Button>
                      {!clinicalReport ? (
                        <p className="text-center font-cormorant text-sm text-muted-foreground">
                          {t("persona.lens.ctaClinicalMissing")}
                        </p>
                      ) : null}
                    </div>
                  );
                }
                if (!action.href) return null;
                return (
                  <Button
                    key={action.href + action.labelKey}
                    asChild
                    variant={action.variant === "outline" ? "outline" : "default"}
                    className="min-h-[48px] w-full gap-2 font-cinzel text-[11px] font-semibold uppercase tracking-wider"
                  >
                    <Link to={action.href}>
                      {t(action.labelKey)}
                      <ArrowUpRight size={14} aria-hidden />
                    </Link>
                  </Button>
                );
              })}
            </div>
          </MemberMobileSnapSection>
        </>
      ) : showTao ? (
        <MemberMobileSnapSection>
          <div className="member-mobile-snap-section__grow min-h-0 overflow-y-auto overscroll-contain">
            <TaoPortraitPanel
              parts={taoParts ?? []}
              loading={loading}
              variant="embedded"
              displayName={displayName ?? null}
            />
          </div>
        </MemberMobileSnapSection>
      ) : activeLens ? (
        <MemberMobileSnapSection>
          <div className="member-mobile-snap-section__grow min-h-0 overflow-y-auto overscroll-contain px-0">
            <p className="mb-3 text-center text-sm text-muted-foreground font-body">
              {activeLens.comingSoon ? t("persona.lens.comingSoon") : t(activeLens.emptyDetailKey ?? "persona.portraits.lensEmpty")}
            </p>
          </div>
        </MemberMobileSnapSection>
      ) : null}

      <Dialog open={!!openAlliance} onOpenChange={(open) => !open && setAllianceOpen(null)}>
        <DialogContent className="max-w-md border-white/10 bg-card/95 backdrop-blur-xl">
          {openAlliance ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-cormorant-display text-2xl tracking-tight">
                  {archLabel(openAlliance.archetype, locale)}
                </DialogTitle>
                <DialogDescription className="font-cormorant text-base italic text-muted-foreground">
                  {openAlliance.tagline}
                </DialogDescription>
              </DialogHeader>
              {openAlliancePoles ? (
                <div className="flex gap-3">
                  <div className="flex-1 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2.5">
                    <p className="font-cinzel text-[9px] font-semibold uppercase tracking-[0.18em] text-emerald-300/80">
                      {t("persona.profile.light")}
                    </p>
                    <p className="mt-1 font-cormorant text-3xl font-light tabular-nums text-emerald-200">
                      {openAlliancePoles.lightPct}%
                    </p>
                  </div>
                  <div className="flex-1 rounded-2xl border border-accent-warning/25 bg-accent-warning/10 px-3 py-2.5">
                    <p className="font-cinzel text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-warning/80">
                      {t("persona.profile.shadow")}
                    </p>
                    <p className="mt-1 font-cormorant text-3xl font-light tabular-nums text-accent-warning">
                      {openAlliancePoles.shadowPct}%
                    </p>
                  </div>
                </div>
              ) : null}
              <div className="space-y-4">
                <div>
                  <p className="mb-1 flex items-center gap-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    <Flame size={11} /> {t("deepDive.whatItGives")}
                  </p>
                  <p className="font-cormorant text-base leading-relaxed text-foreground/85">
                    {openAlliance.gives}
                  </p>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <p className="mb-1 flex items-center gap-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-warning/80">
                    <AlertTriangle size={11} /> {t("deepDive.watchOut")}
                  </p>
                  <p className="font-cormorant text-base leading-relaxed text-foreground/85">
                    {openAlliance.watchOut}
                  </p>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <UserReportModal
        report={clinicalModal}
        open={!!clinicalModal}
        onOpenChange={(open) => !open && setClinicalModal(null)}
      />
    </MemberMobileSnapFeed>
  );
}
