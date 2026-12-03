import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import AegisLogo from "@/components/AegisLogo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import PublicFooter from "@/components/public/PublicFooter";
import { toolsHeaderShell, toolsPageShell } from "@/components/tools/toolsDesign";
import { comparativeViewportShell } from "../comparativeDesign";
import { ToolsPublicBackdrop } from "@/components/tools/ToolsPublicBackdrop";

export function ComparativeLayout({ children }: { children: ReactNode }) {
  return (
    <div className={toolsPageShell}>
      <ToolsPublicBackdrop />
      <header className={toolsHeaderShell}>
        <div className={`flex items-center justify-between gap-4 py-4 ${comparativeViewportShell}`}>
          <Link to="/" className="flex items-center gap-3">
            <AegisLogo alt="AEGIS" className="h-9 w-9 rounded-lg object-contain" />
            <span className="font-cormorant-display text-lg font-semibold text-white">AEGIS</span>
          </Link>
          <LanguageSwitcher />
        </div>
      </header>
      <div className="relative w-full">{children}</div>
      <PublicFooter />
    </div>
  );
}