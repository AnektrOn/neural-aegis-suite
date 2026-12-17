import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";
import type { Locale } from "@/i18n/translations";
import {
  canRenderToolboxWidget,
  renderToolboxWidget,
  type ToolboxRenderableItem,
} from "@/lib/toolbox-renderer-registry";
import { resolveToolboxContentSlug } from "@/lib/toolbox-content-slug";
import type { ToolboxOnAbandon, ToolboxOnComplete } from "@/lib/toolbox-completion";
import {
  isAudioVisualSlug,
  isMatterVisualSlug,
  isParticleVisualSlug,
} from "@/features/toolbox/nebula/toolboxNebulaVisuals";
import { ToolboxParticlePilot } from "@/features/toolbox/nebula/pilots/ToolboxParticlePilot";
import { ToolboxMatterPilot } from "@/features/toolbox/nebula/pilots/ToolboxMatterPilot";
import { ToolboxNebulaShellPanel } from "@/features/toolbox/nebula/ToolboxNebulaShellPanel";

const SHELL_LINK_SLUGS = new Set(["course", "external_link"]);

const MeditationNebula = lazy(() =>
  import("@/features/meditation/components/MeditationNebula").then((mod) => ({
    default: mod.MeditationNebula,
  })),
);

export interface ToolboxNebulaExerciseViewProps {
  item: ToolboxRenderableItem;
  locale: Locale;
  title: string;
  variant?: "modal" | "panel";
  embedded?: boolean;
  sessionKey?: string;
  onComplete?: ToolboxOnComplete;
  onAbandon?: ToolboxOnAbandon;
}

function resolveExerciseSlug(item: ToolboxRenderableItem): string {
  const raw = item.content_type_slug || item.content_type;
  return resolveToolboxContentSlug(raw, item.widget_config);
}

export function ToolboxNebulaExerciseView({
  item,
  locale,
  title,
  variant = "modal",
  embedded = false,
  sessionKey,
  onComplete,
  onAbandon,
}: ToolboxNebulaExerciseViewProps) {
  const slug = resolveExerciseSlug(item);
  const pilotProps = {
    slug,
    item: { ...item, title },
    locale,
    embedded,
    variant,
    sessionKey,
    onComplete,
    onAbandon,
  };

  if (SHELL_LINK_SLUGS.has(slug)) {
    return (
      <ToolboxNebulaShellPanel
        item={item}
        title={title}
        locale={locale}
        className="bg-black"
      />
    );
  }

  if (isParticleVisualSlug(slug)) {
    return <ToolboxParticlePilot {...pilotProps} />;
  }

  if (isMatterVisualSlug(slug)) {
    return <ToolboxMatterPilot {...pilotProps} />;
  }

  if (isAudioVisualSlug(slug)) {
    return (
      <div className="relative min-h-[min(70dvh,560px)] overflow-hidden rounded-[inherit] bg-background">
        <Suspense
          fallback={
            <div className="flex min-h-[min(70dvh,560px)] items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          }
        >
          <MeditationNebula className="absolute inset-0" />
        </Suspense>
      </div>
    );
  }

  if (canRenderToolboxWidget(item)) {
    const isFullscreen = variant === "modal" && !embedded;
    return (
      <div
        className={
          isFullscreen
            ? "flex h-full min-h-0 w-full items-start justify-center overflow-y-auto bg-black px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-12"
            : "min-h-[min(70dvh,560px)] rounded-[inherit] border border-border/30 bg-background/90 p-4"
        }
      >
        <div className={isFullscreen ? "w-full max-w-md" : "w-full"}>
          {renderToolboxWidget({
            item,
            locale,
            title,
            hideTitle: true,
            sessionKey,
            onComplete,
            onAbandon,
          })}
        </div>
      </div>
    );
  }

  return (
    <p className="py-8 text-center text-sm text-muted-foreground">{title}</p>
  );
}
