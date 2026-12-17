import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ToolboxPostState } from "@/lib/toolbox-completion";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/i18n/translations";
import { displayTitle, type ToolboxMemberLabItem } from "../toolboxMemberLabModel";
import { labT } from "../toolboxMemberLabI18n";

const POST_STATE_KEYS: Record<ToolboxPostState, TranslationKey> = {
  tension_released: "toolbox.memberLab.postState.tensionReleased",
  clarity_restored: "toolbox.memberLab.postState.clarityRestored",
  still_in_resistance: "toolbox.memberLab.postState.stillInResistance",
};

const POST_STATE_ORDER: ToolboxPostState[] = [
  "tension_released",
  "clarity_restored",
  "still_in_resistance",
];

export function ToolboxTransmutationSheet({
  item,
  locale,
  open,
  saving,
  onSelect,
  onClose,
}: {
  item: ToolboxMemberLabItem | null;
  locale: "fr" | "en";
  open: boolean;
  saving?: boolean;
  onSelect: (postState: ToolboxPostState) => void;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState<ToolboxPostState | null>(null);
  if (!item) return null;

  const title = displayTitle(item, locale);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setSelected(null);
          onClose();
        }
      }}
    >
      <DialogContent className="ethereal-glass !z-[230] w-[calc(100vw-1.25rem)] max-w-sm overflow-x-hidden border-border/30 p-4 sm:p-6">
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c9a24b]/35 bg-[#c9a24b]/10 text-[#c9a24b]">
            <CheckCircle2 size={22} strokeWidth={1.5} />
          </div>
          <DialogHeader className="space-y-1 text-center">
            <DialogTitle className="text-center font-cormorant-display text-xl text-foreground">
              {labT(locale, "toolbox.memberLab.transmutation.title")}
            </DialogTitle>
            <DialogDescription className="text-center font-barlow text-sm">
              {title}
            </DialogDescription>
          </DialogHeader>

          <div className="w-full space-y-2 rounded-xl border border-[#c9a24b]/20 bg-[#c9a24b]/5 p-3 text-center">
            <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {labT(locale, "toolbox.memberLab.transmutation.postState")}
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {POST_STATE_ORDER.map((id) => {
                const isSelected = selected === id;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      setSelected(id);
                      onSelect(id);
                    }}
                    className={cn(
                      "flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2 py-2 font-barlow text-sm transition-all",
                      isSelected
                        ? "border-[#c9a24b]/50 bg-[#c9a24b]/20 font-medium text-[#c9a24b]"
                        : "border-border/40 bg-background/50 text-muted-foreground hover:border-[#c9a24b]/40 hover:text-foreground",
                    )}
                  >
                    {labT(locale, POST_STATE_KEYS[id])}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelected(null);
              onClose();
            }}
            className="min-h-[40px] rounded-full border border-border/40 px-6 font-cinzel text-[10px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:border-[#c9a24b]/30 hover:text-[#c9a24b]"
          >
            {labT(locale, "toolbox.memberLab.transmutation.close")}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
