import { BookOpen, ExternalLink } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Locale } from "@/i18n/translations";
import type { ToolboxRenderableItem } from "@/lib/toolbox-renderer-registry";
import { cn } from "@/lib/utils";

interface Props {
  item: ToolboxRenderableItem;
  title: string;
  locale: Locale;
  className?: string;
}

/** Course / external link — no WebGL; centered shell for modal lab & member flows. */
export function ToolboxNebulaShellPanel({ item, title, locale, className }: Props) {
  const isLink = Boolean(item.external_url);
  const loc = locale === "en" ? "en" : "fr";

  return (
    <div
      className={cn(
        "flex h-full min-h-0 w-full items-center justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4",
        className,
      )}
    >
      <div className="w-full max-w-md space-y-4 rounded-2xl border border-border/35 bg-background/85 p-5 text-center shadow-lg backdrop-blur-md">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-border/40 bg-muted/30">
          {isLink ? (
            <ExternalLink className="size-5 text-primary" aria-hidden />
          ) : (
            <BookOpen className="size-5 text-primary" aria-hidden />
          )}
        </div>
        <p className="font-cinzel text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {isLink
            ? loc === "en"
              ? "External resource"
              : "Ressource externe"
            : loc === "en"
              ? "Course module"
              : "Module cours"}
        </p>
        <h2 className="font-cormorant-display text-xl text-foreground">{title}</h2>
        {isLink && item.external_url ? (
          <a
            href={item.external_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 font-cinzel text-xs uppercase tracking-[0.14em] text-primary"
          >
            {loc === "en" ? "Open link" : "Ouvrir le lien"}
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {loc === "en"
              ? "Video or lesson content opens here in the member toolbox — no 3D layer behind it."
              : "Le player ou la leçon s’affiche ici dans la boîte à outils membre — pas de couche 3D derrière."}
          </p>
        )}
        {isLink && item.external_url ? (
          <p className="break-all font-mono text-[10px] text-muted-foreground/80">{item.external_url}</p>
        ) : null}
      </div>
    </div>
  );
}