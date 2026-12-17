import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutList,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Locale, TranslationKey } from "@/i18n/translations";
import { TOOLBOX_TYPE_META } from "@/lib/toolbox-renderer-registry";
import { cn } from "@/lib/utils";
import { matterPilotFamilyLabelKey } from "@/features/toolbox/nebula/toolboxMatterPilotFamilies";
import { ToolboxNebulaExerciseView } from "@/features/toolbox/nebula/ToolboxNebulaExerciseView";
import { labT } from "../toolbox-member/toolboxMemberLabI18n";
import {
  TOOLBOX_TYPE_DESIGN_FLAT_ORDER,
  TOOLBOX_TYPE_DESIGN_SECTIONS,
  adjacentTypeDesignSlug,
  getTypeDesignEntry,
  resolveTypeDesignDemoItem,
  typeDesignMeta,
} from "./toolboxTypeDesignCatalog";
import {
  isDesignValidatedSlug,
  isPilotRoutedSlug,
  pilotRoutedCount,
  slugsByPilotFamily,
  validatedCount,
} from "./toolboxTypeDesignValidation";
import { SeoHelmet } from "@/seo/SeoHelmet";
import { seoCanonical } from "@/seo/site";

const GROUP_LABEL_KEYS: Record<string, TranslationKey> = {
  breath: "toolbox.typeDesign.group.breath",
  interrupt: "toolbox.typeDesign.group.interrupt",
  attention: "toolbox.typeDesign.group.attention",
  body: "toolbox.typeDesign.group.body",
  journal: "toolbox.typeDesign.group.journal",
  gratitude: "toolbox.typeDesign.group.gratitude",
  affirmations: "toolbox.typeDesign.group.affirmations",
  intention: "toolbox.typeDesign.group.intention",
  cognitive: "toolbox.typeDesign.group.cognitive",
  inner_parts: "toolbox.typeDesign.group.innerParts",
  myss_symbol: "toolbox.typeDesign.group.myssSymbol",
  boundaries: "toolbox.typeDesign.group.boundaries",
  relations: "toolbox.typeDesign.group.relations",
  shells: "toolbox.typeDesign.group.shells",
};

function visualLabel(locale: Locale, visual: string): string {
  const key = `toolbox.typeDesign.visual.${visual}` as TranslationKey;
  return labT(locale, key);
}

export default function ToolboxTypeDesignLabPage() {
  const { slug: slugParam } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const { locale, t } = useLanguage();
  const loc = locale === "en" ? "en" : "fr";

  const [previewSlug, setPreviewSlug] = useState<string | null>(null);
  const [exerciseOpen, setExerciseOpen] = useState(false);
  const [listOpen, setListOpen] = useState(true);

  const selectType = useCallback(
    (slug: string, openExercise: boolean) => {
      setPreviewSlug(slug);
      setExerciseOpen(openExercise);
      void navigate(`/dev/toolbox-type-design/${slug}`, { replace: true });
    },
    [navigate],
  );

  const openPreview = useCallback(
    (slug: string) => {
      setListOpen(false);
      selectType(slug, true);
    },
    [selectType],
  );

  const closeExercise = useCallback(() => {
    setExerciseOpen(false);
  }, []);

  useEffect(() => {
    if (!slugParam) return;
    if (TOOLBOX_TYPE_DESIGN_FLAT_ORDER.includes(slugParam)) {
      setPreviewSlug(slugParam);
      setExerciseOpen(true);
      setListOpen(false);
    }
  }, [slugParam]);

  const activeEntry = previewSlug ? getTypeDesignEntry(previewSlug) : null;
  const activeItem = previewSlug ? resolveTypeDesignDemoItem(previewSlug) : null;
  const activeMeta = previewSlug ? typeDesignMeta(previewSlug) : null;
  const flatIndex = previewSlug ? TOOLBOX_TYPE_DESIGN_FLAT_ORDER.indexOf(previewSlug) : -1;

  const prevSlug = previewSlug ? adjacentTypeDesignSlug(previewSlug, -1) : null;
  const nextSlug = previewSlug ? adjacentTypeDesignSlug(previewSlug, 1) : null;

  const title = useMemo(() => {
    if (!activeEntry) return "";
    return loc === "en" ? activeEntry.labelEn : activeEntry.labelFr;
  }, [activeEntry, loc]);

  const pageTitle = useMemo(() => {
    const base = t("toolbox.typeDesign.title");
    if (!previewSlug || !title) return `Dev · ${base}`;
    return `Dev · ${title} · ${base}`;
  }, [previewSlug, t, title]);

  const progressLabel = t("toolbox.typeDesign.progress", {
    validated: validatedCount(),
    routed: pilotRoutedCount(),
    total: TOOLBOX_TYPE_DESIGN_FLAT_ORDER.length,
    families: slugsByPilotFamily().size,
  });

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SeoHelmet
        title={pageTitle}
        description={t("toolbox.typeDesign.subtitle")}
        canonical={seoCanonical(
          `/dev/toolbox-type-design${previewSlug ? `/${previewSlug}` : ""}`,
        )}
        noindex
      />
      <div className="sticky top-0 z-20 border-b border-border/30 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center gap-2 px-4 py-3 sm:max-w-4xl sm:px-6">
          <Link
            to="/dev"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border/40 px-3 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Dev
          </Link>
          <Link
            to="/dev/toolbox-member"
            className="hidden min-h-[44px] items-center rounded-full border border-border/40 px-3 text-xs text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            {t("toolbox.typeDesign.linkMemberLab")}
          </Link>
          <span className="font-cinzel text-[11px] uppercase tracking-[0.16em] text-[#c9a24b]">
            {t("toolbox.typeDesign.title")}
          </span>
          <button
            type="button"
            onClick={() => setListOpen((v) => !v)}
            className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border/40 px-3 text-xs text-muted-foreground"
          >
            <LayoutList className="size-3.5" aria-hidden />
            {listOpen ? t("toolbox.typeDesign.hideList") : t("toolbox.typeDesign.showList")}
          </button>
        </div>
        <div className="mx-auto max-w-4xl space-y-1 px-4 pb-3 sm:px-6">
          <p className="font-barlow text-sm text-muted-foreground">{t("toolbox.typeDesign.subtitle")}</p>
          <p className="font-mono text-[10px] text-muted-foreground/90">{progressLabel}</p>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-4 sm:px-6 lg:flex-row lg:items-start">
        {listOpen ? (
          <nav className="w-full shrink-0 space-y-6 lg:max-w-sm" aria-label={t("toolbox.typeDesign.catalog")}>
            {TOOLBOX_TYPE_DESIGN_SECTIONS.map((section) => (
              <section key={section.id} className="space-y-2">
                <h2 className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {labT(loc, GROUP_LABEL_KEYS[section.id] ?? "toolbox.typeDesign.group.shells")}
                </h2>
                <ul className="space-y-1">
                  {section.entries.map((entry) => {
                    const validated = isDesignValidatedSlug(entry.slug);
                    const pilotRouted = isPilotRoutedSlug(entry.slug);
                    const isActive = previewSlug === entry.slug;
                    const meta = typeDesignMeta(entry.slug);
                    const label = loc === "en" ? entry.labelEn : entry.labelFr;
                    return (
                      <li key={entry.slug}>
                        <button
                          type="button"
                          onClick={() => openPreview(entry.slug)}
                          className={cn(
                            "flex w-full min-h-[48px] flex-col items-start gap-0.5 rounded-xl border px-3 py-2 text-left transition-colors",
                            isActive
                              ? "border-[#c9a24b]/45 bg-[#c9a24b]/10"
                              : "border-border/35 bg-background/40 hover:border-[#c9a24b]/25",
                          )}
                        >
                          <span className="flex w-full items-center gap-2">
                            <span className="font-barlow text-sm font-medium text-foreground">{label}</span>
                            <span className="ml-auto flex shrink-0 items-center gap-1">
                              {pilotRouted && !validated ? (
                                <span className="rounded-full border border-border/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wide text-muted-foreground">
                                  {t("toolbox.typeDesign.pilotRouted")}
                                </span>
                              ) : null}
                              {validated ? (
                                <Check className="size-3.5 text-[#c9a24b]" aria-hidden />
                              ) : null}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {entry.slug} · {visualLabel(loc, meta.visual)} ·{" "}
                            {labT(loc, matterPilotFamilyLabelKey(meta.pilotFamily) as TranslationKey)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </nav>
        ) : null}

        <div className="min-w-0 flex-1">
          {!previewSlug ? (
            <div className="aegis-dock-tile space-y-3 p-6 text-center">
              <p className="font-cormorant-display text-xl text-foreground">
                {t("toolbox.typeDesign.pickType")}
              </p>
              <p className="font-barlow text-sm text-muted-foreground">
                {t("toolbox.typeDesign.pickTypeHint", { count: TOOLBOX_TYPE_DESIGN_FLAT_ORDER.length })}
              </p>
              <button
                type="button"
                onClick={() => openPreview(TOOLBOX_TYPE_DESIGN_FLAT_ORDER[0]!)}
                className="mx-auto flex min-h-[44px] items-center justify-center rounded-full border border-[#c9a24b]/40 bg-[#c9a24b]/15 px-5 font-cinzel text-xs uppercase tracking-[0.14em] text-[#c9a24b]"
              >
                {t("toolbox.typeDesign.startWalk")}
              </button>
            </div>
          ) : (
            <motionlessPreviewPanel
              loc={loc}
              t={t}
              title={title}
              slug={previewSlug}
              flatIndex={flatIndex}
              total={TOOLBOX_TYPE_DESIGN_FLAT_ORDER.length}
              validated={isDesignValidatedSlug(previewSlug)}
              meta={activeMeta}
              onOpenFullscreen={() => setExerciseOpen(true)}
              onPrev={prevSlug ? () => selectType(prevSlug, true) : undefined}
              onNext={nextSlug ? () => selectType(nextSlug, true) : undefined}
            />
          )}
        </div>
      </div>

      <Dialog open={Boolean(exerciseOpen && previewSlug && activeItem)} modal onOpenChange={(o) => !o && closeExercise()}>
        <DialogContent
          overlayClassName="!z-[220] bg-black/92"
          showCloseButton={false}
          className="!fixed !inset-0 !left-0 !top-0 !z-[220] flex h-[100dvh] max-h-[100dvh] w-[100dvw] max-w-[100dvw] !translate-x-0 !translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-black p-0 data-[state=open]:!zoom-in-100 data-[state=open]:!slide-in-from-left-0 data-[state=open]:!slide-in-from-top-0"
        >
          <div className="pointer-events-none relative z-30 flex shrink-0 items-start justify-between gap-2 p-2 sm:p-3">
            <div className="pointer-events-auto min-w-0 max-w-[min(100%,22rem)] rounded-2xl border border-border/30 bg-background/75 px-3 py-2 backdrop-blur-md">
              <p className="font-cinzel text-[10px] uppercase tracking-[0.18em] text-[#c9a24b]">
                {previewSlug}
                {activeMeta ? ` · ${visualLabel(loc, activeMeta.visual)}` : ""}
              </p>
              <p className="truncate font-barlow text-sm font-medium text-foreground">{title}</p>
              {flatIndex >= 0 ? (
                <p className="font-mono text-[10px] text-muted-foreground">
                  {t("toolbox.typeDesign.position", {
                    current: flatIndex + 1,
                    total: TOOLBOX_TYPE_DESIGN_FLAT_ORDER.length,
                  })}
                </p>
              ) : null}
            </div>
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                disabled={!prevSlug}
                onClick={() => prevSlug && selectType(prevSlug, true)}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-border/40 bg-background/75 text-muted-foreground disabled:opacity-30"
                aria-label={t("toolbox.typeDesign.prevType")}
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                disabled={!nextSlug}
                onClick={() => nextSlug && selectType(nextSlug, true)}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-border/40 bg-background/75 text-muted-foreground disabled:opacity-30"
                aria-label={t("toolbox.typeDesign.nextType")}
              >
                <ChevronRight className="size-4" />
              </button>
              <button
                type="button"
                onClick={closeExercise}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-border/40 bg-background/75 text-muted-foreground"
                aria-label={t("toolbox.typeDesign.closePreview")}
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
          <div className="relative min-h-0 w-full flex-1">
            {activeItem && previewSlug ? (
              <ToolboxNebulaExerciseView
                key={previewSlug}
                item={activeItem}
                locale={loc}
                title={title}
                variant="modal"
                sessionKey={`type-design:${previewSlug}`}
              />
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function motionlessPreviewPanel({
  loc,
  t,
  title,
  slug,
  flatIndex,
  total,
  validated,
  meta,
  onOpenFullscreen,
  onPrev,
  onNext,
}: {
  loc: Locale;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  title: string;
  slug: string;
  flatIndex: number;
  total: number;
  validated: boolean;
  meta: ReturnType<typeof typeDesignMeta> | null;
  onOpenFullscreen: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const typeMeta = TOOLBOX_TYPE_META[slug];
  const note = meta
    ? loc === "en"
      ? meta.implementationNoteEn
      : meta.implementationNoteFr
    : undefined;

  return (
    <div className="aegis-dock-tile space-y-4 p-5">
      <div className="flex flex-wrap items-start gap-2">
        {validated ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#c9a24b]/40 bg-[#c9a24b]/15 px-2 py-0.5 font-cinzel text-[10px] uppercase tracking-[0.12em] text-[#c9a24b]">
            <Check className="size-3" aria-hidden />
            {t("toolbox.typeDesign.validated")}
          </span>
        ) : (
          <span className="rounded-full border border-border/40 px-2 py-0.5 font-cinzel text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {t("toolbox.typeDesign.toReview")}
          </span>
        )}
        {meta ? (
          <span className="font-mono text-[10px] text-muted-foreground">
            {meta.engine} · {visualLabel(loc, meta.visual)} ·{" "}
            {labT(loc, matterPilotFamilyLabelKey(meta.pilotFamily) as TranslationKey)} ·{" "}
            {meta.presetState}
          </span>
        ) : null}
      </div>
      <div>
        <h2 className="font-cormorant-display text-2xl text-foreground">{title}</h2>
        <p className="font-mono text-xs text-muted-foreground">{slug}</p>
        {typeMeta ? (
          <p className="mt-1 font-barlow text-sm text-muted-foreground">{t(typeMeta.labelKey as TranslationKey)}</p>
        ) : null}
      </div>
      {note ? <p className="font-barlow text-sm leading-relaxed text-foreground/85">{note}</p> : null}
      <p className="font-mono text-xs text-muted-foreground">
        {t("toolbox.typeDesign.position", { current: flatIndex + 1, total })}
      </p>
      <div className="flex flex-wrap gap-2 pt-2">
        <button
          type="button"
          disabled={!onPrev}
          onClick={onPrev}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-border/40 px-4 text-sm disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
          {t("toolbox.typeDesign.prevType")}
        </button>
        <button
          type="button"
          onClick={onOpenFullscreen}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[#c9a24b]/45 bg-[#c9a24b]/15 px-4 font-cinzel text-xs uppercase tracking-[0.14em] text-[#c9a24b] sm:flex-none"
        >
          {t("toolbox.typeDesign.openFullscreen")}
        </button>
        <button
          type="button"
          disabled={!onNext}
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-border/40 px-4 text-sm disabled:opacity-30"
        >
          {t("toolbox.typeDesign.nextType")}
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}