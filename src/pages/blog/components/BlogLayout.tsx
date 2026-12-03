import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import AegisLogo from "@/components/AegisLogo";
import PublicFooter from "@/components/public/PublicFooter";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  blogHeaderShell,
  blogKicker,
  blogPageShell,
} from "../blogDesign";
import "../blog-shell.css";

type Props = {
  children: ReactNode;
};

/** Shared blog chrome — dark landing HUD (aligned with WelcomeView). */
export function BlogLayout({ children }: Props) {
  const { locale, setLocale } = useLanguage();
  const blogLabel = locale === "fr" ? "Blog" : "Blog";
  const isFR = locale === "fr";

  return (
    <div className={blogPageShell}>
      <div className="welcome-hud-bg welcome-hud-bg--landing-public" aria-hidden />

      <header className={`relative z-20 ${blogHeaderShell}`}>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))] md:px-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <AegisLogo alt="AEGIS" className="h-9 w-9 rounded-lg object-contain" width={36} height={36} />
              <span className="hidden font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#BC9746] sm:inline">
                AEGIS
              </span>
            </Link>
            <Link
              to="/blog"
              className={`hidden min-h-11 items-center sm:inline-flex ${blogKicker} text-[#9CA3AF] transition-colors hover:text-[#BC9746]`}
            >
              {blogLabel}
            </Link>
            <Link
              to="/comparatifs"
              className={`hidden min-h-11 items-center lg:inline-flex ${blogKicker} text-[#9CA3AF] transition-colors hover:text-[#BC9746]`}
            >
              {isFR ? "Comparatifs" : "Comparisons"}
            </Link>
          </div>

          <div
            className="flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.14em]"
            role="group"
            aria-label={isFR ? "Choisir la langue" : "Choose language"}
          >
            <button
              type="button"
              className={`min-h-[44px] min-w-[44px] ${isFR ? "text-[#BC9746]" : "text-[#9CA3AF]"}`}
              aria-pressed={isFR}
              onClick={() => setLocale("fr")}
            >
              FR
            </button>
            <span className="text-white/20" aria-hidden>
              /
            </span>
            <button
              type="button"
              className={`min-h-[44px] min-w-[44px] ${!isFR ? "text-[#BC9746]" : "text-[#9CA3AF]"}`}
              aria-pressed={!isFR}
              onClick={() => setLocale("en")}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
      <div className="relative z-10 border-t border-white/10 bg-[#0A0A0B]/60">
        <PublicFooter />
      </div>
    </div>
  );
}