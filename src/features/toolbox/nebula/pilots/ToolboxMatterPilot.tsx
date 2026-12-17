import type { VisualizationConfig } from "@/components/widgets/VisualizationWidget";
import type { BodyScanConfig } from "@/components/widgets/BodyScanWidget";
import type { MicroPracticeConfig } from "@/components/widgets/MicroPracticeWidget";
import type { ToolboxRenderableItem } from "@/lib/toolbox-renderer-registry";
import { applySlugTheme } from "@/lib/toolbox-slug-themes";
import {
  BODY_MOVE_NEBULA_SLUGS,
  BODY_SCAN_NEBULA_SLUGS,
} from "../toolboxBodyNebula";
import { JOURNAL_NEBULA_SLUGS } from "../toolboxJournalNebula";
import { SEQUENCE_NEBULA_SLUGS } from "../toolboxSequenceNebula";
import { MICRO_PRACTICE_MATTER_SLUGS } from "../toolboxMicroNebula";
import { BESPOKE_NEBULA_SLUGS } from "../toolboxBespokeNebula";
import { ToolboxMatterBespoke } from "./ToolboxMatterBespoke";
import { resolveMatterBreathConfig } from "../resolveMatterBreathConfig";
import type { ToolboxNebulaPilotProps } from "./toolboxNebulaPilotTypes";
import { ToolboxMatterBodyScan } from "./ToolboxMatterBodyScan";
import { ToolboxMatterBreathwork } from "./ToolboxMatterBreathwork";
import { ToolboxMatterGeneric } from "./ToolboxMatterGeneric";
import { ToolboxMatterJournal } from "./ToolboxMatterJournal";
import { ToolboxMatterMovement } from "./ToolboxMatterMovement";
import { ToolboxMatterVisualization } from "./ToolboxMatterVisualization";
import { ToolboxMatterAttend } from "./ToolboxMatterAttend";
import { ToolboxMatterGratitude } from "./ToolboxMatterGratitude";
import { ToolboxMatterAffirmations } from "./ToolboxMatterAffirmations";
import { ToolboxMatterIntention } from "./ToolboxMatterIntention";

const BREATH_SLUGS = new Set([
  "breathwork",
  "breath_box",
  "breath_coherence",
  "physiological_sigh",
  "vagal_hum",
]);
const VIZ_SLUGS = new Set(["visualization", "safe_place", "open_monitoring"]);
const ATTEND_SLUGS = new Set(["focus_introspectif"]);
const GRATITUDE_SLUGS = new Set(["gratitude", "gratitude_triple"]);
const AFFIRMATION_SLUGS = new Set(["affirmations", "affirmations_cycle"]);
const INTENTION_SIMPLE_SLUGS = new Set(["intention", "intention_morning"]);

interface ToolboxMatterPilotProps extends ToolboxNebulaPilotProps {
  item: ToolboxRenderableItem;
}

export function ToolboxMatterPilot({
  slug,
  item,
  locale,
  embedded,
  variant = "panel",
  sessionKey,
  onComplete,
  onAbandon,
}: ToolboxMatterPilotProps) {
  const cfg = item.widget_config as Record<string, unknown>;
  const title = item.title;
  const shared = { embedded, variant, sessionKey, onComplete, onAbandon };

  if (BREATH_SLUGS.has(slug)) {
    return (
      <ToolboxMatterBreathwork
        config={resolveMatterBreathConfig(slug, cfg)}
        title={title}
        {...shared}
      />
    );
  }

  if (VIZ_SLUGS.has(slug)) {
    return (
      <ToolboxMatterVisualization
        config={cfg as unknown as VisualizationConfig}
        title={title}
        {...shared}
      />
    );
  }

  if (ATTEND_SLUGS.has(slug)) {
    return (
      <ToolboxMatterAttend
        slug={slug}
        config={cfg}
        title={title}
        {...shared}
      />
    );
  }

  if (GRATITUDE_SLUGS.has(slug)) {
    return (
      <ToolboxMatterGratitude
        slug={slug}
        config={cfg as { entries_count?: number }}
        title={title}
        journal={{ slug, title }}
        {...shared}
      />
    );
  }

  if (AFFIRMATION_SLUGS.has(slug)) {
    return (
      <ToolboxMatterAffirmations
        slug={slug}
        config={cfg as Parameters<typeof ToolboxMatterAffirmations>[0]["config"]}
        title={title}
        {...shared}
      />
    );
  }

  if (INTENTION_SIMPLE_SLUGS.has(slug)) {
    return (
      <ToolboxMatterIntention
        slug={slug}
        config={cfg as import("@/components/widgets/IntentionWidget").IntentionConfig}
        title={title}
        journal={{ slug, title }}
        {...shared}
      />
    );
  }

  if (JOURNAL_NEBULA_SLUGS.has(slug)) {
    return (
      <ToolboxMatterJournal
        slug={slug}
        config={cfg}
        title={title}
        journal={{ slug, title }}
        {...shared}
      />
    );
  }

  if (BODY_SCAN_NEBULA_SLUGS.has(slug)) {
    return (
      <ToolboxMatterBodyScan
        config={cfg as unknown as BodyScanConfig}
        title={title}
        {...shared}
      />
    );
  }

  if (
    BODY_MOVE_NEBULA_SLUGS.has(slug) ||
    SEQUENCE_NEBULA_SLUGS.has(slug) ||
    MICRO_PRACTICE_MATTER_SLUGS.has(slug)
  ) {
    const movementConfig = applySlugTheme(slug, cfg) as MicroPracticeConfig;
    return (
      <ToolboxMatterMovement
        slug={slug}
        config={movementConfig}
        title={title}
        {...shared}
      />
    );
  }

  if (BESPOKE_NEBULA_SLUGS.has(slug)) {
    return (
      <ToolboxMatterBespoke
        slug={slug}
        item={item}
        locale={locale}
        embedded={embedded}
        variant={variant}
        sessionKey={sessionKey}
        onComplete={onComplete}
        onAbandon={onAbandon}
      />
    );
  }

  return (
    <ToolboxMatterGeneric
      slug={slug}
      item={item}
      locale={locale}
      embedded={embedded}
      variant={variant}
      sessionKey={sessionKey}
      onComplete={onComplete}
      onAbandon={onAbandon}
    />
  );
}