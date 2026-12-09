import { lazy, Suspense, useEffect, useState } from "react";
import AegisLogo from "@/components/AegisLogo";
import { cn } from "@/lib/utils";
import {
  LANDING_LOGOS_DEMO_PATHS,
  LANDING_LOGOS_DEMO_UI,
  type Bilingual,
} from "@/features/welcome/welcomeLandingContent";

const WelcomeQuantumNebula = lazy(() =>
  import("./WelcomeQuantumNebula").then((m) => ({ default: m.WelcomeQuantumNebula })),
);

function t(item: Bilingual, isFR: boolean) {
  return isFR ? item.fr : item.en;
}

export interface WelcomeLandingLogosPreviewProps {
  isFR: boolean;
}

/** Embedded welcome-style LOGOS shell (nebula repos + daily path prompts) — landing only. */
export function WelcomeLandingLogosPreview({ isFR }: WelcomeLandingLogosPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slots = isFR ? LANDING_LOGOS_DEMO_UI.slotLabels.fr : LANDING_LOGOS_DEMO_UI.slotLabels.en;

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % LANDING_LOGOS_DEMO_PATHS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const greeting = isFR
    ? `Bonjour, ${LANDING_LOGOS_DEMO_UI.demoGreetingName.fr}.`
    : `Hello, ${LANDING_LOGOS_DEMO_UI.demoGreetingName.en}.`;

  return (
    <div
      className="relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/12 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:max-w-2xl"
      style={{ minHeight: "min(72vh, 640px)" }}
      aria-hidden={false}
    >
      <div className="absolute inset-0">
        <Suspense fallback={<div className="absolute inset-0 bg-black" aria-hidden />}>
          <WelcomeQuantumNebula contained />
        </Suspense>
        <div className="welcome-hud-bg pointer-events-none absolute inset-0 opacity-90" aria-hidden />
      </div>

      <div className="relative z-10 flex min-h-[min(72vh,640px)] flex-col px-4 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-5">
        <header className="flex flex-col items-center text-center">
          <AegisLogo
            alt=""
            className="h-9 w-9 rounded-lg object-contain opacity-95"
            width={36}
            height={36}
          />
          <p className="mt-2 font-cinzel text-[9px] font-semibold uppercase tracking-[0.28em] text-white/55">
            AEGIS — LOGOS
          </p>
          <p className="mt-2 font-display text-[9px] uppercase tracking-[0.3em] text-[#BC9746]/90">
            {isFR ? "Exocortex" : "Exocortex"}
          </p>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="welcome-hud-hero-glow pointer-events-none opacity-70" aria-hidden />
          <h3 className="relative font-cormorant-display text-[2rem] leading-[1.08] tracking-tight text-white sm:text-[2.35rem]">
            {greeting}
          </h3>
          <p className="mt-3 max-w-xs font-body text-xs leading-relaxed text-white/65 sm:max-w-sm sm:text-sm">
            {t(LANDING_LOGOS_DEMO_UI.pathsSub, isFR)}
          </p>
        </div>

        <div className="mt-auto space-y-3">
          <p className="text-center font-display text-[9px] uppercase tracking-[0.28em] text-[#BC9746]/85">
            {t(LANDING_LOGOS_DEMO_UI.pathsHeading, isFR)}
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-3 sm:gap-3" role="list">
            {LANDING_LOGOS_DEMO_PATHS.map((path, index) => {
              const active = activeIndex === index;
              return (
                <li key={path.id}>
                  <div
                    className={cn(
                      "flex h-full flex-col rounded-xl border bg-black/35 p-3 backdrop-blur-md transition-[border-color,box-shadow] duration-500 sm:min-h-[9.5rem]",
                      active
                        ? "border-[#BC9746]/45 shadow-[0_0_24px_rgba(188,151,70,0.12)]"
                        : "border-white/10",
                    )}
                  >
                    <span className="font-display text-[8px] uppercase tracking-[0.22em] text-white/45">
                      {slots[index] ?? (isFR ? `Chemin ${index + 1}` : `Path ${index + 1}`)}
                    </span>
                    <span className="mt-2 font-cormorant-display text-lg leading-snug text-white sm:text-[1.05rem]">
                      {t(path.title, isFR)}
                    </span>
                    <p
                      className={cn(
                        "mt-2 flex-1 font-body text-[11px] leading-relaxed text-white/60 sm:text-xs",
                        !active && "line-clamp-3",
                      )}
                    >
                      {t(path.openingPrompt, isFR)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="pt-1 text-center font-display text-[8px] uppercase tracking-[0.2em] text-white/40">
            {t(LANDING_LOGOS_DEMO_UI.ownPath, isFR)}
          </p>
        </div>
      </div>
    </div>
  );
}