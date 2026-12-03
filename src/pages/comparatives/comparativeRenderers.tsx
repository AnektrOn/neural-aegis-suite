import type { ReactNode } from "react";
import type { ComparativeLocale } from "./types";
import RewindLimitlessAlternativeArticle from "./articles/rewindLimitlessAlternative";
import ExecutiveCoachingVsLogosArticle from "./articles/executiveCoachingVsLogos";
import VistageYpoAlternativeArticle from "./articles/vistageYpoAlternative";
import NotionSecondBrainVsAegisArticle from "./articles/notionSecondBrainVsAegis";
import CoFounderDisputeResolutionArticle from "./articles/coFounderDisputeResolution";
import BestPkmSecondBrainRoundupArticle from "./articles/bestPkmSecondBrainRoundup";
import BestExecutiveAiAssistantsRoundupArticle from "./articles/bestExecutiveAiAssistantsRoundup";
import EuLifelogging2027AlternativeArticle from "./articles/euLifelogging2027Alternative";

type Renderer = (locale: ComparativeLocale) => ReactNode;

export const comparativeRenderBodies: Record<string, Renderer> = {
  "rewind-limitless": (locale) => <RewindLimitlessAlternativeArticle locale={locale} />,
  "executive-coaching": (locale) => <ExecutiveCoachingVsLogosArticle locale={locale} />,
  "vistage-ypo": (locale) => <VistageYpoAlternativeArticle locale={locale} />,
  "notion-second-brain": (locale) => <NotionSecondBrainVsAegisArticle locale={locale} />,
  "co-founder-dispute-resolution": (locale) => <CoFounderDisputeResolutionArticle locale={locale} />,
  "best-pkm-second-brain": (locale) => <BestPkmSecondBrainRoundupArticle locale={locale} />,
  "best-executive-ai-assistants": (locale) => <BestExecutiveAiAssistantsRoundupArticle locale={locale} />,
  "eu-lifelogging-2027": (locale) => <EuLifelogging2027AlternativeArticle locale={locale} />,
};