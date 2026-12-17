import { useReducedMotion, motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { extractWhyThisForYou } from "@/features/toolbox/ui/ToolboxPrescriptionBanner";
import { formatToolboxDurationLabel } from "@/lib/toolbox-widget-duration";
import { cn } from "@/lib/utils";
import { ToolboxCircleGeometry } from "../circle/ToolboxCircleGeometry";
import type { TranslationKey } from "@/i18n/translations";
import {
  displayTitle,
  resolveGeometryCode,
  resolvePassageLabel,
  resolveSealReadings,
  type SealReadingKind,
  type ToolboxMemberLabItem,
} from "../toolboxMemberLabModel";
import { labT } from "../toolboxMemberLabI18n";

const SEAL_READING_TITLE: Record<SealReadingKind, TranslationKey> = {
  ombre: "toolbox.memberLab.seal.readingShadow",
  corps: "toolbox.memberLab.seal.readingBody",
  hermetisme: "toolbox.memberLab.seal.readingHermetic",
};

export function ToolboxSealSheet({
  item,
  locale,
  open,
  onOpenChange,
  onBeginOperation,
}: {
  item: ToolboxMemberLabItem | null;
  locale: "fr" | "en";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBeginOperation: (item: ToolboxMemberLabItem) => void;
}) {
  const reduceMotion = useReducedMotion();
  if (!item) return null;

  const why = extractWhyThisForYou(item.widget_config, locale);
  const title = displayTitle(item, locale);
  const passage = resolvePassageLabel(item, locale);
  const duration = formatToolboxDurationLabel(
    item.duration,
    item.content_type,
    item.widget_config,
  );
  const readings = resolveSealReadings(item, locale);
  const geometry = resolveGeometryCode(item);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto border-border/40 bg-background/95 sm:max-w-md">
        <DialogHeader className="space-y-3 text-left">
          <div className="flex items-center gap-3">
            <ToolboxCircleGeometry code={geometry} size={52} />
            <div className="min-w-0 space-y-1">
              <DialogTitle className="font-cormorant-display text-2xl leading-tight text-foreground">
                {title}
              </DialogTitle>
              <DialogDescription className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#c9a24b]">
                {labT(locale, "toolbox.memberLab.seal.title")}
              </DialogDescription>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 font-barlow text-sm text-muted-foreground">
            {passage ? <span>{passage}</span> : null}
            {duration ? (
              <span className="font-mono text-xs tabular-nums text-[#c9a24b]/90">{duration}</span>
            ) : null}
          </div>
        </DialogHeader>

        {why ? (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-barlow text-base leading-relaxed text-foreground/90"
          >
            {why}
          </motion.p>
        ) : null}

        {readings.length > 0 ? (
          <div className="space-y-2">
            <p className="font-cinzel text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {labT(locale, "toolbox.memberLab.seal.readings")}
            </p>
            <ul className="space-y-2">
              {readings.map((r) => (
                <li
                  key={r.kind}
                  className="rounded-xl border border-border/35 bg-secondary/10 px-3 py-2.5"
                >
                  <p className="font-cinzel text-[10px] uppercase tracking-[0.16em] text-[#c9a24b]">
                    {labT(locale, SEAL_READING_TITLE[r.kind])}
                  </p>
                  <p className="mt-1 font-barlow text-sm leading-relaxed text-foreground/85">
                    {r.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => onBeginOperation(item)}
          className={cn(
            "flex min-h-[48px] w-full items-center justify-center rounded-full",
            "border border-[#c9a24b]/45 bg-[#c9a24b]/15 px-4",
            "font-cinzel text-sm font-semibold uppercase tracking-[0.16em] text-[#c9a24b]",
            "transition-colors hover:bg-[#c9a24b]/25",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b]/50",
          )}
        >
          {labT(locale, "toolbox.memberLab.seal.beginOperation")}
        </button>
      </DialogContent>
    </Dialog>
  );
}
