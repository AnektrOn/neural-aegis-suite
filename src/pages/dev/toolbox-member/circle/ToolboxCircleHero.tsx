import { useReducedMotion, motion } from "framer-motion";
import { extractWhyThisForYou } from "@/features/toolbox/ui/ToolboxPrescriptionBanner";
import { formatToolboxDurationLabel } from "@/lib/toolbox-widget-duration";
import { cn } from "@/lib/utils";
import {
  displayTitle,
  resolveGeometryCode,
  resolvePassageLabel,
  type ToolboxMemberLabItem,
} from "../toolboxMemberLabModel";
import { ToolboxCircleGeometry } from "./ToolboxCircleGeometry";
import { labT } from "../toolboxMemberLabI18n";

export function ToolboxCircleHero({
  item,
  locale,
  onOpen,
}: {
  item: ToolboxMemberLabItem;
  locale: "fr" | "en";
  onOpen: (item: ToolboxMemberLabItem) => void;
}) {
  const reduceMotion = useReducedMotion();
  const title = displayTitle(item, locale);
  const why = extractWhyThisForYou(item.widget_config, locale);
  const passage = resolvePassageLabel(item, locale);
  const duration = formatToolboxDurationLabel(item.duration, item.content_type, item.widget_config);
  const geometry = resolveGeometryCode(item);

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="aegis-dock-tile relative overflow-hidden p-4 sm:p-5"
    >
      <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.22em] text-[#c9a24b]">
        {labT(locale, "toolbox.memberLab.hero.todaySeal")}
      </p>

      <div className="mt-4 flex items-start gap-4">
        <ToolboxCircleGeometry code={geometry} size={72} className="mt-0.5" />
        <div className="min-w-0 flex-1 space-y-2">
          <h2 className="font-cormorant-display text-[1.65rem] leading-tight text-foreground sm:text-[1.85rem]">
            {title}
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {passage ? <span className="font-barlow">{passage}</span> : null}
            {duration ? (
              <span className="font-mono text-xs tabular-nums text-[#c9a24b]/90">{duration}</span>
            ) : null}
          </div>
          {why ? (
            <p className="font-barlow text-sm leading-relaxed text-foreground/85 line-clamp-3">{why}</p>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(item)}
        className={cn(
          "mt-5 flex min-h-[48px] w-full items-center justify-center rounded-full",
          "border border-[#c9a24b]/45 bg-[#c9a24b]/15 px-4",
          "font-cinzel text-sm font-semibold uppercase tracking-[0.16em] text-[#c9a24b]",
          "transition-colors hover:bg-[#c9a24b]/25",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b]/50",
        )}
      >
        {labT(locale, "toolbox.memberLab.hero.openSeal")}
      </button>
    </motion.section>
  );
}
