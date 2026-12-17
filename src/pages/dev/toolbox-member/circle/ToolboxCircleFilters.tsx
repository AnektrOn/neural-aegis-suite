import { ChevronDown, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { labT } from "../toolboxMemberLabI18n";

export function ToolboxCircleFilters({
  locale,
  open,
  onOpenChange,
  vortexOnly,
  onVortexOnlyChange,
}: {
  locale: "fr" | "en";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vortexOnly: boolean;
  onVortexOnlyChange: (value: boolean) => void;
}) {
  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        className={cn(
          "flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-border/40 px-3",
          "bg-background/40 text-sm text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b]/40",
        )}
        aria-expanded={open}
      >
        <span className="inline-flex items-center gap-2 font-barlow">
          <Filter className="size-4" aria-hidden />
          {labT(locale, "toolbox.memberLab.circle.filters.refine")}
        </span>
        <ChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open ? (
        <div className="rounded-xl border border-border/30 bg-background/30 p-3">
          <button
            type="button"
            onClick={() => onVortexOnlyChange(!vortexOnly)}
            className={cn(
              "flex min-h-[44px] w-full items-center justify-center rounded-full border px-3 text-sm font-medium transition-colors",
              vortexOnly
                ? "border-red-400/40 bg-red-500/15 text-red-300"
                : "border-border/40 text-muted-foreground hover:border-primary/30 hover:text-foreground",
            )}
            aria-pressed={vortexOnly}
          >
            {labT(locale, "toolbox.memberLab.circle.filters.vortexOnly")}
          </button>
          <p className="mt-2 font-barlow text-xs text-muted-foreground/80">
            {labT(locale, "toolbox.memberLab.circle.filters.vortexHint")}
          </p>
        </div>
      ) : null}
    </div>
  );
}
