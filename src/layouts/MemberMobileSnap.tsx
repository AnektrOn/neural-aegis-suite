import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { ChevronDown } from "lucide-react";
import { scrollMemberMainToTop } from "@/layouts/useMemberMainScroll";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";

type SnapVariant = "default" | "dashboard";

const SnapFeedContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function useSnapFeed() {
  return useContext(SnapFeedContext);
}

type SnapFeedProps = {
  children: ReactNode;
  className?: string;
  variant?: SnapVariant;
};

/** Vertical snap scrollport — one gesture = one slide, no nested scroll traps. */
export function MemberMobileSnapFeed({ children, className, variant = "default" }: SnapFeedProps) {
  const feedRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    scrollMemberMainToTop();
    feedRef.current?.scrollTo(0, 0);
  }, []);

  return (
    <SnapFeedContext.Provider value={feedRef}>
      <div
        ref={feedRef}
        data-member-snap-feed
        data-member-snap-variant={variant}
        className={cn(
          "member-mobile-snap-feed w-full max-w-none min-h-0",
          "max-lg:overflow-y-auto max-lg:overscroll-y-auto max-lg:snap-y max-lg:snap-mandatory",
          "max-lg:[-webkit-overflow-scrolling:touch]",
          variant === "dashboard" ? "member-mobile-snap-feed--dashboard" : "member-mobile-snap-feed--default",
          className,
        )}
      >
        {children}
      </div>
    </SnapFeedContext.Provider>
  );
}

type SnapSectionProps = {
  children: ReactNode;
  className?: string;
  fill?: boolean;
  id?: string;
  "aria-labelledby"?: string;
};

export function MemberMobileSnapSection({
  children,
  className,
  fill = true,
  id,
  "aria-labelledby": ariaLabelledby,
}: SnapSectionProps) {
  return (
    <section
      id={id}
      data-member-snap-section
      aria-labelledby={ariaLabelledby}
      className={cn(
        "member-mobile-snap-section box-border w-full max-w-none shrink-0 snap-start snap-stop-normal",
        "px-3 py-3 sm:px-4 sm:py-4",
        fill && "member-mobile-snap-section--fill",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Fallback when swipe snap is finicky (Capacitor WebView). */
export function MemberMobileSnapAdvance({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  const { t } = useLanguage();
  const feedRef = useSnapFeed();

  const advance = useCallback(() => {
    const el = feedRef?.current;
    if (!el) return;
  const slideH = el.clientHeight;
    el.scrollBy({ top: slideH, behavior: "smooth" });
  }, [feedRef]);

  return (
    <button
      type="button"
      onClick={advance}
      className={cn(
        "flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border/40 bg-background/50 font-cinzel text-[10px] font-semibold uppercase tracking-wider text-foreground/90",
        className,
      )}
    >
      <span>{label ?? t("persona.snap.next")}</span>
      <ChevronDown size={16} aria-hidden />
    </button>
  );
}