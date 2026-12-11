import type { ComponentType } from 'npm:react@18.3.1'
import { template as welcome } from './appsumo-welcome.tsx'
import { template as admin } from './appsumo-admin.tsx'
import { template as guide7jArbitragesSoir } from './guide-7j-arbitrages-soir.tsx'
import { template as guideCoutInaction7j } from './guide-cout-inaction-7j.tsx'
import { template as guideDireNon7j } from './guide-dire-non-7j.tsx'
import { template as guideCoachingReel7j } from './guide-coaching-reel-7j.tsx'
import { template as quizCompletionWelcome } from './quiz-completion-welcome.tsx'
import { template as level0ReportReady } from './level0-report-ready.tsx'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 *
 * Example:
 *   import { template as welcomeTemplate } from './welcome.tsx'
 *   // then add to TEMPLATES: 'welcome': welcomeTemplate
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'appsumo-welcome': welcome,
  'appsumo-admin': admin,
  'guide-7j-arbitrages-soir': guide7jArbitragesSoir,
  'guide-cout-inaction-7j': guideCoutInaction7j,
  'guide-dire-non-7j': guideDireNon7j,
  'guide-coaching-reel-7j': guideCoachingReel7j,
  'quiz-completion-welcome': quizCompletionWelcome,
  'level0-report-ready': level0ReportReady,
}
