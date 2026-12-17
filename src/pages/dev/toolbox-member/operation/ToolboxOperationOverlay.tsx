import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { ToolboxNebulaExerciseView } from "@/features/toolbox/nebula/ToolboxNebulaExerciseView";
import type { Locale } from "@/i18n/translations";
import type { ToolboxCompletionPayload } from "@/lib/toolbox-completion";
import type { ToolboxRenderableItem } from "@/lib/toolbox-renderer-registry";
import { formatToolboxDurationLabel } from "@/lib/toolbox-widget-duration";
import { cn } from "@/lib/utils";
import { displayTitle, type ToolboxMemberLabItem } from "../toolboxMemberLabModel";
import { labT } from "../toolboxMemberLabI18n";

function toRenderable(item: ToolboxMemberLabItem): ToolboxRenderableItem {
  return {
    id: item.id,
    content_type: item.content_type,
    title: item.title,
    widget_config: item.widget_config,
    duration: item.duration,
    external_url: item.external_url,
  };
}

export function ToolboxOperationOverlay({
  item,
  locale,
  open,
  onClose,
  onComplete,
}: {
  item: ToolboxMemberLabItem | null;
  locale: "fr" | "en";
  open: boolean;
  onClose: () => void;
  onComplete: (item: ToolboxMemberLabItem, payload?: ToolboxCompletionPayload) => void;
}) {
  if (!item || !open) return null;

  const title = displayTitle(item, locale);
  const renderable = toRenderable(item);
  const duration = formatToolboxDurationLabel(
    item.duration,
    item.content_type,
    item.widget_config,
  );
  const sessionKey = `toolbox-lab:${item.id}`;

  return (
    <Dialog open modal onOpenChange={() => {}}>
      <DialogContent
        overlayClassName="!z-[220] bg-black/90"
        showCloseButton={false}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => {
          e.preventDefault();
          onClose();
        }}
        className={cn(
          "!fixed !inset-0 !left-0 !top-0 !z-[220] flex h-[100dvh] max-h-[100dvh] w-[100dvw] max-w-[100dvw] !translate-x-0 !translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-black p-0 data-[state=open]:!zoom-in-100",
        )}
      >
        <div className="pointer-events-none relative z-30 flex shrink-0 items-start justify-between gap-3 p-2 sm:p-3">
          <div className="pointer-events-auto min-w-0 max-w-[min(100%,20rem)] rounded-2xl border border-border/30 bg-background/70 px-3 py-2 backdrop-blur-md sm:max-w-xs sm:px-4">
            <p className="font-cinzel truncate text-[10px] uppercase tracking-[0.2em] text-[#c9a24b]">
              {labT(locale, "toolbox.memberLab.operation.title")}
              {duration ? <span className="opacity-70"> · {duration}</span> : null}
            </p>
            <p className="truncate font-cormorant-display text-base text-foreground">{title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pointer-events-auto flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-border/40 bg-background/70 text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/30 hover:text-foreground"
            aria-label={labT(locale, "toolbox.memberLab.operation.close")}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative min-h-0 w-full flex-1">
          <ToolboxNebulaExerciseView
            key={sessionKey}
            item={renderable}
            locale={locale as Locale}
            title={title}
            variant="modal"
            sessionKey={sessionKey}
            onComplete={(payload) => onComplete(item, payload)}
            onAbandon={() => onClose()}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
