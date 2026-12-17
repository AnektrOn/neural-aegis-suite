import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ToolboxMemberLabItem } from "../toolboxMemberLabModel";
import { labT } from "../toolboxMemberLabI18n";
import { ToolboxCircleRow } from "./ToolboxCircleRow";

export function ToolboxArsenalSheet({
  open,
  onOpenChange,
  items,
  locale,
  onOpenItem,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: ToolboxMemberLabItem[];
  locale: "fr" | "en";
  onOpenItem: (item: ToolboxMemberLabItem) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85dvh] overflow-y-auto border-border/40 bg-background/95 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-cinzel text-base uppercase tracking-[0.18em] text-[#c9a24b]">
            {labT(locale, "toolbox.memberLab.arsenal.title")}
          </DialogTitle>
          <DialogDescription className="font-barlow text-sm text-muted-foreground">
            {labT(locale, "toolbox.memberLab.arsenal.subtitle")}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 pt-1">
          {items.length === 0 ? (
            <p className="font-barlow text-sm text-muted-foreground">
              {labT(locale, "toolbox.memberLab.arsenal.empty")}
            </p>
          ) : (
            items.map((item) => (
              <ToolboxCircleRow
                key={item.id}
                item={item}
                locale={locale}
                onOpen={(it) => {
                  onOpenChange(false);
                  onOpenItem(it);
                }}
              />
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
