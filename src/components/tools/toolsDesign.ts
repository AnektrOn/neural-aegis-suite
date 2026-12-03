/** Public tools — même HUD sombre que /, /blog (bronze #BC9746, verre, Cormorant). */

export const toolsPageShell =
  "welcome-hud welcome-hud--landing tools-route relative flex min-h-[100dvh] flex-col overflow-x-hidden text-foreground";

export const toolsHeaderShell =
  "relative z-20 sticky top-0 z-30 border-b border-white/10 bg-[#0A0A0B]/80 backdrop-blur-md";

export const toolsKicker =
  "font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-[#BC9746]";

export const toolsTitle =
  "font-cormorant-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.08] text-white";

export const toolsCardTitle = "font-cormorant-display text-xl leading-snug text-white";

export const toolsLead = "text-base leading-relaxed text-[#D1D5DB] md:text-lg";

export const publicBrandMark =
  "font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#BC9746]";

export const toolsBento =
  "rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-6 md:p-8";

export const toolsBentoHover =
  "transition-all duration-200 hover:border-[#BC9746]/35 hover:shadow-[0_8px_32px_rgba(0,0,0,0.45)]";

export const toolsBentoElevated =
  "rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-sm";

export const toolsSlider =
  "[&_[role=slider]]:border-[#BC9746] [&_[role=slider]]:bg-[#0A0A0B] [&_.bg-primary]:bg-[#BC9746]";

export const toolsMetricHero =
  "font-cormorant-display text-3xl tabular-nums leading-none text-[#BC9746]";

export const toolsMetricValue =
  "font-cormorant-display text-2xl font-light tabular-nums text-white";

export const toolsMetricLabel =
  "font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-[#9CA3AF]";

const toolsChipBase =
  "rounded-lg border px-4 py-2 text-sm transition-colors duration-200";

export const toolsChipInactive = `${toolsChipBase} border-white/10 bg-white/[0.04] text-[#D1D5DB] hover:border-[#BC9746]/40 hover:text-white`;

export const toolsChipActive = `${toolsChipBase} border-[#BC9746]/55 bg-[#BC9746]/15 text-white font-medium shadow-[0_4px_18px_rgba(188,151,70,0.2)]`;

export const toolsProse =
  "prose prose-invert max-w-none prose-headings:font-cormorant-display prose-headings:font-light prose-headings:text-white prose-p:text-[#D1D5DB] prose-a:text-[#BC9746]";

export const toolsSectionHeading = "font-cormorant-display text-2xl font-light text-white";

export const toolsPrimaryButton =
  "btn-solaire inline-flex min-h-[44px] items-center justify-center gap-2 px-5 disabled:opacity-40";

export const toolsSecondaryButton =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 font-mono text-xs uppercase tracking-[0.12em] text-[#9CA3AF] transition hover:border-[#BC9746]/40 hover:text-[#BC9746]";

export const toolsInput =
  "w-full rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2.5 text-sm text-white placeholder:text-[#9CA3AF] focus:border-[#BC9746]/50 focus:outline-none focus:ring-1 focus:ring-[#BC9746]/25";

export const toolsDialogContent =
  "aegis-tools-dialog max-h-[90dvh] overflow-y-auto border border-white/10 bg-[#121212] p-6 text-foreground sm:max-w-lg";

export const toolsDialogOverlay = "aegis-tools-dialog-overlay";

export const toolsSectionLabel = "text-sm font-medium text-white";