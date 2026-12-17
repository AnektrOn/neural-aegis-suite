import { SacredGeometry } from "@/features/aegis-pulse/components/SacredGeometry";
import type { RunePrincipleCode } from "@/features/aegis-pulse/domain/types";
import { cn } from "@/lib/utils";

export function ToolboxCircleGeometry({
  code,
  size = 44,
  className,
}: {
  code: RunePrincipleCode;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full border border-[#c9a24b]/25 bg-background/40",
        className,
      )}
      style={{ width: size, height: size, minWidth: size, minHeight: size }}
      aria-hidden
    >
      <SacredGeometry type={code} isGlowing glowIntensity={0.55} />
    </div>
  );
}
