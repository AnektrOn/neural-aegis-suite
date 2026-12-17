import { useMemo, useState } from "react";
import { Library } from "lucide-react";
import {
  filterVortexItems,
  isAssignmentPending,
  pickToolOfTheDay,
  splitPersonalAndArsenal,
  type ToolboxMemberLabCompletion,
  type ToolboxMemberLabItem,
} from "../toolboxMemberLabModel";
import { ToolboxArsenalSheet } from "./ToolboxArsenalSheet";
import { ToolboxCircleFilters } from "./ToolboxCircleFilters";
import { ToolboxCircleHero } from "./ToolboxCircleHero";
import { ToolboxCircleRow } from "./ToolboxCircleRow";
import { labT } from "../toolboxMemberLabI18n";

export function ToolboxCircleView({
  items,
  completions,
  locale,
  onOpenSeal,
}: {
  items: ToolboxMemberLabItem[];
  completions: ToolboxMemberLabCompletion[];
  locale: "fr" | "en";
  onOpenSeal: (item: ToolboxMemberLabItem) => void;
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [vortexOnly, setVortexOnly] = useState(false);
  const [arsenalOpen, setArsenalOpen] = useState(false);

  const scoped = useMemo(
    () => (vortexOnly ? filterVortexItems(items) : items),
    [items, vortexOnly],
  );

  const { personal, arsenal } = useMemo(
    () => splitPersonalAndArsenal(scoped, locale),
    [scoped, locale],
  );

  const toolOfDay = useMemo(
    () => pickToolOfTheDay(personal, completions, locale),
    [personal, completions, locale],
  );

  const otherPersonal = useMemo(
    () => personal.filter((i) => i.id !== toolOfDay?.id),
    [personal, toolOfDay],
  );

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5 px-4 pb-28 pt-4 sm:max-w-2xl sm:px-6">
      <header className="space-y-1">
        <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.28em] text-[#c9a24b]">
          AEGIS
        </p>
        <h1 className="font-cormorant-display text-3xl text-foreground sm:text-4xl">
          {labT(locale, "toolbox.memberLab.circle.title")}
        </h1>
        <p className="font-barlow text-sm text-muted-foreground sm:text-[15px]">
          {labT(locale, "toolbox.memberLab.circle.subtitle")}
        </p>
      </header>

      <ToolboxCircleFilters
        locale={locale}
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        vortexOnly={vortexOnly}
        onVortexOnlyChange={setVortexOnly}
      />

      {toolOfDay ? (
        <ToolboxCircleHero item={toolOfDay} locale={locale} onOpen={onOpenSeal} />
      ) : (
        <div className="aegis-dock-tile p-4">
          <p className="font-barlow text-sm text-muted-foreground">
            {labT(locale, "toolbox.memberLab.circle.noPersonal")}
          </p>
        </div>
      )}

      {otherPersonal.length > 0 ? (
        <section className="space-y-2">
          <h2 className="font-cinzel text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {labT(locale, "toolbox.memberLab.circle.yourCircle")}
          </h2>
          <ul className="space-y-2">
            {otherPersonal.map((item) => (
              <li key={item.id}>
                <ToolboxCircleRow
                  item={item}
                  locale={locale}
                  onOpen={onOpenSeal}
                  dimmed={!isAssignmentPending(item, completions)}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setArsenalOpen(true)}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-border/50 bg-background/40 px-4 font-cinzel text-sm uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-[#c9a24b]/35 hover:text-[#c9a24b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b]/40"
      >
        <Library className="size-4" aria-hidden />
        {labT(locale, "toolbox.memberLab.arsenal.button", { count: arsenal.length })}
      </button>

      <ToolboxArsenalSheet
        open={arsenalOpen}
        onOpenChange={setArsenalOpen}
        items={arsenal}
        locale={locale}
        onOpenItem={onOpenSeal}
      />
    </div>
  );
}
