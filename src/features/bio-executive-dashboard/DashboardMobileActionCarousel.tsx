import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";
import type { BioExecutiveViewModel } from "./types";
import {
  BioExecutiveAssessmentActionTile,
  BioExecutiveJournalActionTile,
  BioExecutivePulseActionTile,
  BioExecutiveToolboxActionTile,
} from "./BioExecutiveActionTiles";
import { useBioExecutiveCarouselPointer } from "./useBioExecutiveCarouselPointer";

type Props = {
  viewModel: BioExecutiveViewModel;
  showAssessmentPrompt: boolean;
  className?: string;
};

const SLIDE = "aegis-bio-exec-lab__shell-carousel-slide snap-center shrink-0";

export function DashboardMobileActionCarousel({ viewModel, showAssessmentPrompt, className }: Props) {
  const { t } = useLanguage();
  const carouselRef = useRef<HTMLDivElement>(null);
  useBioExecutiveCarouselPointer(carouselRef, true);

  return (
    <div className={cn("aegis-bio-exec-lab__actions-deck lg:hidden w-full max-w-full min-w-0 overflow-x-clip", className)}>
      <div className="aegis-bio-exec-lab__shell-carousel-label flex items-center justify-between px-1 pt-1 uppercase tracking-widest opacity-50 font-semibold text-[10px]">
        <span>{t("bioExec.actionTilesSwipe")}</span>
      </div>
      <div
        ref={carouselRef}
        className="mt-1.5 w-full max-w-full overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x no-scrollbar aegis-bio-exec-lab__lab-mobile-carousel cursor-grab active:cursor-grabbing"
      >
        <div className="flex flex-row flex-nowrap gap-3 pb-1 pr-1 pl-0.5">
          <BioExecutiveToolboxActionTile
            viewModel={viewModel}
            className={cn(SLIDE, "min-h-[210px]")}
            slideProps={{ "data-bento-slide": 0 }}
          />
          <BioExecutiveJournalActionTile
            viewModel={viewModel}
            className={cn(SLIDE, "min-h-[210px]")}
            slideProps={{ "data-bento-slide": 1 }}
          />
          <BioExecutivePulseActionTile
            viewModel={viewModel}
            className={cn(SLIDE, "min-h-[210px]")}
            slideProps={{ "data-bento-slide": 2 }}
          />
          {showAssessmentPrompt ? (
            <BioExecutiveAssessmentActionTile
              className={cn(SLIDE, "min-h-[210px]")}
              slideProps={{ "data-bento-slide": 3 }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}