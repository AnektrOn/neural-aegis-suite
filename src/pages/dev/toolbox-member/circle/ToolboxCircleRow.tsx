import { ChevronRight } from "lucide-react";
import { useReducedMotion, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatToolboxDurationLabel } from "@/lib/toolbox-widget-duration";
import {
  displayTitle,
  resolveGeometryCode,
  resolvePassageLabel,
  type ToolboxMemberLabItem,
} from "../toolboxMemberLabModel";
import { ToolboxCircleGeometry } from "./ToolboxCircleGeometry";

export function ToolboxCircleRow({
  item,
  locale,
  onOpen,
  dimmed,
}: {
  item: ToolboxMemberLabItem;
  locale: "fr" | "en";
  onOpen: (item: ToolboxMemberLabItem) => void;
  dimmed?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const title = displayTitle(item, locale);
  const passage = resolvePassageLabel(item, locale);
  const duration = formatToolboxDurationLabel(item.duration, item.content_type, item.widget_config);
  const geometry = resolveGeometryCode(item);

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      className={cn(
        "aegis-dock-tile flex w-full min-h-[56px] items-center gap-3 px-3 py-3 text-left",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b]/50",
        dimmed && "opacity-60",
      )}
    >
      <ToolboxCircleGeometry code={geometry} size={44} />
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="font-cormorant-display text-[17px] leading-snug text-foreground truncate">{title}</p>
        {passage ? (
          <p className="font-barlow text-sm text-muted-foreground truncate">{passage}</p>
        ) : null}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        {duration ? (
          <span className="font-mono text-xs tabular-nums tracking-wide text-[#c9a24b]/90">{duration}</span>
        ) : null}
        <ChevronRight className="size-4 text-muted-foreground/70" aria-hidden />
      </div>
    </motion.button>
  );
}
