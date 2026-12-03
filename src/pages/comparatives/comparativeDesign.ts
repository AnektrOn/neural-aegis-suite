/** Layout tokens for comparative pages — HUD theme unchanged, structure only. */

/** Desktop: 10% viewport gutter each side → 80vw content (reference-style full width). */
export const comparativeViewportShell =
  "mx-auto w-full px-5 sm:px-6 lg:w-[80vw] lg:max-w-[80vw] lg:px-0";

export const comparativePageMain = `relative ${comparativeViewportShell} py-8 pb-24 md:py-12`;

export const comparativeHeroGrid =
  "relative grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.4fr)] lg:items-start lg:gap-10 xl:gap-12 2xl:gap-16";

export const comparativeFactSheet =
  "rounded-2xl border border-white/12 bg-white/[0.05] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md md:p-6";

export const comparativeFactRow =
  "flex items-start justify-between gap-4 border-b border-white/8 py-3 text-sm last:border-0";

export const comparativeFactLabel = "shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6b7280]";

export const comparativeFactValue = "text-right font-medium text-[#E8D5A8]";

export const comparativeTakeawayGrid = "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

export const comparativeTakeawayCard =
  "flex gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 md:p-5";

export const comparativeContentGrid =
  "mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-14 xl:gap-16";

export const comparativeArticleColumn =
  "min-w-0 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-8 md:px-8 md:py-10";

export const comparativeProseWrap =
  "blog-prose prose prose-invert max-w-none prose-headings:scroll-mt-28 prose-headings:font-cormorant-display prose-headings:font-light prose-headings:text-white prose-p:text-[#D1D5DB] prose-a:text-[#BC9746] prose-li:text-[#D1D5DB]";

export const comparativeSideNav =
  "sticky top-24 hidden rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:block";

export const comparativeBottomGrid = "mt-14 grid gap-8 lg:grid-cols-2 lg:items-start";

export const comparativePanel =
  "rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8";