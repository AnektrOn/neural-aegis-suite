import { ArrowUpRight, ChevronRight, MessageSquare } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";
import type { BioExecutiveViewModel } from "./types";
import { BioExecutivePreviewTileDots, type PreviewSlideChrome } from "./BioExecutivePreviewTileDots";
import { mergeCarouselSlideArticleProps } from "./bioExecutiveCarouselSlide";
import { JournalEntryViz, PulseDeckViz, ScoreViz, ToolboxInboxViz } from "./bioExecutiveVisualizations";
import { SacredGeometry } from "@/features/aegis-pulse/components/SacredGeometry";
import type { RunePrincipleCode } from "@/features/aegis-pulse/domain/types";

type ActionTileProps = {
  viewModel: BioExecutiveViewModel;
  className?: string;
  slideProps?: { "data-bento-slide"?: number };
  previewSlideChrome?: PreviewSlideChrome;
};

function actionTileClass(tone: string, extra?: string) {
  return cn(
    "aegis-bio-exec-lab__color-tile relative flex flex-col justify-between overflow-hidden rounded-[24px] p-4",
    tone,
    extra,
  );
}

export function BioExecutiveSignalBanner({ viewModel, className }: { viewModel: BioExecutiveViewModel; className?: string }) {
  const msg = viewModel.adminMessage;
  if (!msg || msg.isRead) return null;

  return (
    <NavLink
      to="/messages"
      className={cn(
        "aegis-bio-exec-lab__signal-banner flex min-h-[44px] items-center gap-2 rounded-[16px] border px-3 py-2.5 no-underline transition-opacity hover:opacity-95",
        className,
      )}
    >
      <MessageSquare size={16} className="shrink-0 opacity-80" aria-hidden />
      <span className="min-w-0 flex-1 truncate aegis-bio-exec-lab__type-body font-medium">{msg.subject}</span>
      <ChevronRight size={16} className="shrink-0 opacity-70" aria-hidden />
    </NavLink>
  );
}

export function BioExecutiveDecisionActionTile({ viewModel, className, slideProps, previewSlideChrome }: ActionTileProps) {
  const { t, locale } = useLanguage();
  const isFr = locale === "fr";
  const d = viewModel.pendingDecision;
  const count = viewModel.pendingDecisionCount;
  const empty = !d;

  return (
    <article
      {...mergeCarouselSlideArticleProps(slideProps)}
      className={actionTileClass(
        "aegis-bio-exec-lab__color-tile--decision sm:p-5 min-h-[210px] lg:min-h-[280px] lg:row-span-2",
        className,
      )}
    >
      <div className="z-10 flex items-start justify-between aegis-bio-exec-lab__type-body opacity-90">
        <span className="font-medium">{t("bioExec.pendingDecisionTitle")}</span>
        {count > 0 ? (
          <span className="aegis-bio-exec-lab__type-label-caps aegis-bio-exec-lab__tile-kicker">{count}</span>
        ) : null}
      </div>

      {empty ? (
        <div className="z-10 my-auto space-y-1">
          <p className="aegis-bio-exec-lab__type-body font-medium">{t("bioExec.noPendingDecision")}</p>
          <p className="aegis-bio-exec-lab__type-label opacity-70">{t("bioExec.clearForToday")}</p>
        </div>
      ) : (
        <>
          <div className="z-10 mt-2 space-y-2">
            <p className="aegis-bio-exec-lab__type-body text-[15px] font-medium leading-snug">{d.name}</p>
            <p className="aegis-bio-exec-lab__type-label opacity-80">{t("bioExec.decisionRemaining")}</p>
            <p className="aegis-bio-exec-lab__type-label opacity-75">
              {isFr ? `Depuis ${d.ageDays} j` : `For ${d.ageDays}d`}
              {d.priority >= 2 ? (isFr ? " · Prioritaire" : " · Priority") : ""}
            </p>
          </div>
          {viewModel.journalSnippet ? (
            <p className="z-10 mt-2 line-clamp-2 aegis-bio-exec-lab__type-label opacity-65">
              « {viewModel.journalSnippet} »
            </p>
          ) : null}
        </>
      )}

      <NavLink
        to="/decisions"
        className="z-10 mt-3 inline-flex min-h-[44px] items-center gap-1 aegis-bio-exec-lab__type-label font-semibold aegis-bio-exec-lab__accent-text no-underline"
      >
        <span>{t("bioExec.seeDecisions")}</span>
        <ArrowUpRight size={14} />
      </NavLink>
      {previewSlideChrome ? <BioExecutivePreviewTileDots {...previewSlideChrome} /> : null}
    </article>
  );
}

export function BioExecutivePulseActionTile({ viewModel, className, slideProps, previewSlideChrome }: ActionTileProps) {
  const { t } = useLanguage();
  const card = viewModel.pulseCard;

  return (
    <article
      {...mergeCarouselSlideArticleProps(slideProps)}
      className={actionTileClass("aegis-bio-exec-lab__color-tile--pulse min-h-[210px]", className)}
    >
      <div className="z-10 flex items-center justify-between aegis-bio-exec-lab__type-body opacity-90">
        <span className="font-medium">{t("bioExec.pulseOfTheDay")}</span>
        {card?.isNew ? (
          <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] px-2 py-0.5 aegis-bio-exec-lab__type-label-caps">
            {t("bioExec.newBadge")}
          </span>
        ) : null}
      </div>

      {card ? (
        <p className="z-10 mt-1 line-clamp-2 aegis-bio-exec-lab__type-body text-[15px] font-medium leading-snug">{card.title}</p>
      ) : (
        <p className="z-10 mt-1 aegis-bio-exec-lab__type-label opacity-75">{t("bioExec.noCardsToday")}</p>
      )}

      <div className="relative z-0 flex flex-1 items-center justify-center py-1 min-h-[72px]" aria-hidden>
        {card?.principleCode ? (
          <div className="h-[88px] w-[88px]">
            <SacredGeometry type={card.principleCode as RunePrincipleCode} glowIntensity={0.85} />
          </div>
        ) : (
          <PulseDeckViz />
        )}
      </div>

      {card ? (
        <p className="z-10 aegis-bio-exec-lab__type-label opacity-70 line-clamp-1">{card.addedLabel}</p>
      ) : null}

      <NavLink
        to="/pulse"
        className="z-10 mt-2 inline-flex min-h-[44px] items-center gap-1 aegis-bio-exec-lab__type-label font-semibold aegis-bio-exec-lab__accent-text no-underline"
      >
        <span>{t("bioExec.openDeck")}</span>
        <ChevronRight size={14} />
      </NavLink>
      {previewSlideChrome ? <BioExecutivePreviewTileDots {...previewSlideChrome} /> : null}
    </article>
  );
}

export function BioExecutiveJournalActionTile({ viewModel, className, slideProps, previewSlideChrome }: ActionTileProps) {
  const { t } = useLanguage();
  const snippet = viewModel.journalSnippet?.trim();

  return (
    <article
      {...mergeCarouselSlideArticleProps(slideProps)}
      className={actionTileClass("aegis-bio-exec-lab__color-tile--sessions min-h-[210px]", className)}
    >
      <div className="z-10 aegis-bio-exec-lab__type-body opacity-90">
        <span className="font-medium">{t("dashboard.mobileLastEntry")}</span>
      </div>

      {snippet ? (
        <p className="z-10 mt-1 line-clamp-2 aegis-bio-exec-lab__type-body font-medium leading-snug">« {snippet} »</p>
      ) : (
        <p className="z-10 mt-1 aegis-bio-exec-lab__type-label opacity-75">{t("bioExec.inboxClear")}</p>
      )}

      <div className="relative z-0 flex flex-1 items-center justify-center py-1 min-h-[64px] max-h-[72px]" aria-hidden>
        <JournalEntryViz lines={snippet ? 4 : 3} />
      </div>

      <NavLink
        to="/journal"
        className="z-10 mt-2 inline-flex min-h-[44px] items-center gap-1 aegis-bio-exec-lab__type-label font-semibold aegis-bio-exec-lab__accent-text no-underline"
      >
        <span>{t("bioExec.openAction")}</span>
        <ArrowUpRight size={14} />
      </NavLink>
      {previewSlideChrome ? <BioExecutivePreviewTileDots {...previewSlideChrome} /> : null}
    </article>
  );
}

export function BioExecutiveToolboxActionTile({ viewModel, className, slideProps, previewSlideChrome }: ActionTileProps) {
  const { t } = useLanguage();
  const inbox = viewModel.toolboxInbox;
  const nextTitle = inbox.nextItem?.title;

  return (
    <article
      {...mergeCarouselSlideArticleProps(slideProps)}
      className={actionTileClass("aegis-bio-exec-lab__color-tile--toolbox min-h-[210px]", className)}
    >
      <div className="z-10 aegis-bio-exec-lab__type-body opacity-90">
        <span className="font-medium">Toolbox</span>
      </div>

      <p className="z-10 mt-1 line-clamp-2 aegis-bio-exec-lab__type-body font-medium">
        {nextTitle ?? (inbox.missing > 0 ? t("bioExec.pendingToolsCount", { count: inbox.missing }) : t("bioExec.inboxClear"))}
      </p>

      <div className="relative z-0 flex flex-1 items-center justify-center py-1 min-h-[64px] max-h-[72px]" aria-hidden>
        <ToolboxInboxViz pending={inbox.missing} />
      </div>

      <div className="z-10 flex flex-wrap gap-x-2 gap-y-1 aegis-bio-exec-lab__type-label opacity-75">
        <span>{t("bioExec.inboxNew", { count: inbox.newer })}</span>
        <span>·</span>
        <span>{t("bioExec.inboxPending", { count: inbox.missing })}</span>
        <span>·</span>
        <span>{t("bioExec.inboxFavorites", { count: inbox.favorites })}</span>
      </div>

      <NavLink
        to="/toolbox"
        className="z-10 mt-2 inline-flex min-h-[44px] items-center gap-1 aegis-bio-exec-lab__type-label font-semibold aegis-bio-exec-lab__accent-text no-underline"
      >
        <span>{t("bioExec.openAction")}</span>
        <ArrowUpRight size={14} />
      </NavLink>
      {previewSlideChrome ? <BioExecutivePreviewTileDots {...previewSlideChrome} /> : null}
    </article>
  );
}

export function BioExecutiveAssessmentActionTile({
  className,
  slideProps,
  previewSlideChrome,
}: {
  className?: string;
  slideProps?: { "data-bento-slide"?: number };
  previewSlideChrome?: PreviewSlideChrome;
}) {
  const { t } = useLanguage();

  return (
    <article
      {...mergeCarouselSlideArticleProps(slideProps)}
      className={actionTileClass("aegis-bio-exec-lab__color-tile--amber min-h-[210px] aegis-bio-exec-lab__color-tile--vivid", className)}
    >
      <div className="z-10 aegis-bio-exec-lab__type-body opacity-90">
        <span className="font-medium">{t("assessmentCta.title")}</span>
      </div>
      <p className="z-10 mt-1 line-clamp-2 aegis-bio-exec-lab__type-label opacity-85">{t("assessmentCta.body")}</p>
      <div className="relative z-0 flex flex-1 items-center justify-center py-1 min-h-[56px] max-h-[72px]" aria-hidden>
        <ScoreViz sparkline={[]} calmMode />
      </div>
      <Link
        to="/onboarding/assessment"
        className="z-10 mt-2 inline-flex min-h-[44px] items-center gap-1 aegis-bio-exec-lab__type-label font-semibold aegis-bio-exec-lab__accent-text no-underline"
      >
        <span>{t("assessmentCta.start")}</span>
        <ArrowUpRight size={14} />
      </Link>
      {previewSlideChrome ? <BioExecutivePreviewTileDots {...previewSlideChrome} /> : null}
    </article>
  );
}
