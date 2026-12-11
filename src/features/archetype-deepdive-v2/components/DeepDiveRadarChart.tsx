/**
 * 12-archetype radar chart for the Deep Dive report.
 *
 * Plots intensity (0..1) for each of the 12 major archetypes around the wheel.
 * Light/shadow shown as overlay rings. Pure presentational — derives data
 * from a SampleProfile + the ARCH_ALL_KEYS list.
 *
 * Uses measured fixed width/height (not ResponsiveContainer %) so the SVG
 * viewBox stays aligned with the grid — avoids the classic Recharts shift
 * under backdrop-blur / transform parents and during html2canvas export.
 */

import { useLayoutEffect, useRef, useState } from "react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Tooltip,
} from "recharts";
import { Card } from "@/components/ui/card";
import { Compass } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import type { SampleProfile } from "../domain/sampleProfile";
import type { AnyArchetypeKey } from "../domain/types";

/** Canonical 12 major archetypes (Myss wheel). */
const TWELVE_ARCHETYPES: AnyArchetypeKey[] = [
  "sovereign", "warrior", "lover", "caregiver",
  "creator", "explorer", "rebel", "sage",
  "mystic", "healer", "magician", "jester",
];

const ARCH_LABEL_FR: Record<AnyArchetypeKey, string> = {
  sovereign: "Sovereign", warrior: "Warrior", lover: "Lover", caregiver: "Caregiver",
  creator: "Creator", explorer: "Explorer", rebel: "Rebel", sage: "Sage",
  mystic: "Mystique", healer: "Healer", magician: "Magicien", jester: "Jester",
  child: "Child", victim: "Victim", saboteur: "Saboteur", prostitute: "Prostituée",
};

const CHART_H_DESKTOP = 420;
const CHART_H_MOBILE = 340;
const MIN_W = 200;
/** Matches exportDeepDiveScreenshot DESKTOP_EXPORT_WIDTH_PX - 120 */
const EXPORT_CHART_W = 1160;

/** Solid colors — html2canvas mishandles hsl(var(--token)) on SVG strokes. */
const STROKE_GRID = "rgba(255,255,255,0.22)";
const STROKE_TICK = "rgba(232,220,205,0.85)";
const COLOR_INTENSITY = "#e8955a";
const COLOR_LIGHT = "#3ecf9a";
const COLOR_SHADOW = "#e8b84a";

interface DeepDiveRadarChartProps {
  profile: SampleProfile;
  /** Optional title override. */
  title?: string;
  /** Snap / panel host already provides chrome + title. */
  embedded?: boolean;
}

/**
 * Build a per-archetype score map from the profile.
 * Archetypes not present in `majors` get a baseline derived from their wheel
 * bucket (veryActive=0.7, moderate=0.5, discreet=0.25, default=0.2).
 */
function buildScores(profile: SampleProfile) {
  const explicit = new Map<AnyArchetypeKey, { intensity: number; light: number; shadow: number }>();
  for (const m of profile.majors) {
    explicit.set(m.archetype, { intensity: m.intensity, light: m.light, shadow: m.shadow });
  }

  const bucketDefaults: Record<string, number> = {
    veryActive: 0.72,
    moderate: 0.5,
    discreet: 0.28,
  };

  function bucketFor(arch: AnyArchetypeKey): number {
    if (profile.wheelBuckets.veryActive.includes(arch)) return bucketDefaults.veryActive;
    if (profile.wheelBuckets.moderate.includes(arch))   return bucketDefaults.moderate;
    if (profile.wheelBuckets.discreet.includes(arch))   return bucketDefaults.discreet;
    return 0.22;
  }

  return TWELVE_ARCHETYPES.map((arch) => {
    const e = explicit.get(arch);
    if (e) {
      return {
        archetype: ARCH_LABEL_FR[arch],
        key: arch,
        intensity: Math.round(e.intensity * 100),
        light: Math.round(e.light * e.intensity * 100),
        shadow: Math.round(e.shadow * e.intensity * 100),
      };
    }
    const baseline = bucketFor(arch);
    return {
      archetype: ARCH_LABEL_FR[arch],
      key: arch,
      intensity: Math.round(baseline * 100),
      light: Math.round(baseline * 0.6 * 100),
      shadow: Math.round(baseline * 0.4 * 100),
    };
  });
}

export function DeepDiveRadarChart({ profile, title, embedded = false }: DeepDiveRadarChartProps) {
  const { t } = useLanguage();
  const displayTitle = title ?? t("archetype.radarTitle");
  const data = buildScores(profile);
  /** Shell we measure — must not shrink-wrap the SVG. */
  const shellRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: MIN_W, h: embedded ? CHART_H_MOBILE : CHART_H_DESKTOP });

  useLayoutEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    const measure = () => {
      const capturing =
        !!el.closest(".deep-dive-jpeg-capture-active") ||
        document.body.classList.contains("deep-dive-jpeg-capture-active");
      const rect = el.getBoundingClientRect();
      const nextW = capturing
        ? EXPORT_CHART_W
        : Math.max(MIN_W, Math.floor(rect.width));
      const nextH = capturing
        ? CHART_H_DESKTOP
        : Math.max(embedded ? 280 : CHART_H_MOBILE, Math.floor(rect.height || 0));
      setSize((prev) =>
        prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH },
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const mo = new MutationObserver(measure);
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    const root = document.getElementById("deep-dive-report-export");
    if (root) mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [embedded]);

  const width = size.w;
  const narrow = width < 480;
  const chartH = embedded
    ? Math.max(280, size.h)
    : narrow
      ? CHART_H_MOBILE
      : CHART_H_DESKTOP;
  const outerRadius = Math.round(
    Math.min(width, chartH) * (embedded ? 0.38 : narrow ? 0.27 : 0.34),
  );
  const pad = embedded ? 28 : narrow ? 22 : 40;
  const tickSize = embedded || narrow ? 9 : 11;

  const legend = (
    <div
      className={cn(
        "flex flex-wrap items-center gap-4 text-[11px] text-text-tertiary tracking-wider",
        embedded ? "mt-2 justify-center font-cinzel" : "mt-3 font-display",
      )}
    >
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full" style={{ background: COLOR_INTENSITY }} />{" "}
        {t("archetype.intensity")}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full" style={{ background: COLOR_LIGHT }} />{" "}
        {t("archetype.light")}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full border border-dashed" style={{ borderColor: COLOR_SHADOW }} />{" "}
        {t("archetype.shadow")}
      </span>
    </div>
  );

  const radar = width > 0 ? (
    <RadarChart
      width={width}
      height={chartH}
      data={data}
      cx={width / 2}
      cy={chartH / 2}
      outerRadius={outerRadius}
      margin={{ top: pad, right: pad, bottom: pad, left: pad }}
    >
      <PolarGrid stroke={STROKE_GRID} />
      <PolarAngleAxis
        dataKey="archetype"
        tick={{
          fill: STROKE_TICK,
          fontSize: tickSize,
          fontFamily: "Cinzel, Georgia, serif",
          letterSpacing: embedded || narrow ? "0.02em" : "0.06em",
        }}
      />
      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} tickCount={5} />
      <Radar
        name={t("archetype.intensity")}
        dataKey="intensity"
        stroke={COLOR_INTENSITY}
        fill={COLOR_INTENSITY}
        fillOpacity={0.22}
        strokeWidth={1.5}
        isAnimationActive={false}
      />
      <Radar
        name={t("archetype.light")}
        dataKey="light"
        stroke={COLOR_LIGHT}
        fill={COLOR_LIGHT}
        fillOpacity={0.1}
        strokeWidth={1.25}
        isAnimationActive={false}
      />
      <Radar
        name={t("archetype.shadow")}
        dataKey="shadow"
        stroke={COLOR_SHADOW}
        fill="transparent"
        strokeWidth={1.25}
        strokeDasharray="4 3"
        isAnimationActive={false}
      />
      <Tooltip
        wrapperClassName="deep-dive-radar-tooltip"
        contentStyle={{
          background: "#141c24",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 8,
          fontSize: 12,
          fontFamily: "'Space Grotesk', sans-serif",
          color: "#f5ebe0",
        }}
        labelStyle={{ color: "#f5ebe0", fontFamily: "Cinzel, serif", letterSpacing: "0.08em" }}
      />
    </RadarChart>
  ) : null;

  if (embedded) {
    return (
      <div className="deep-dive-radar flex h-full min-h-0 w-full flex-col overflow-hidden p-1">
        <div ref={shellRef} className="deep-dive-radar-host min-h-0 w-full flex-1 overflow-hidden">
          {radar}
        </div>
        <div className="shrink-0">{legend}</div>
      </div>
    );
  }

  return (
    <Card className="neural-card deep-dive-radar overflow-visible p-6 backdrop-blur-3xl bg-white/[0.03] border border-white/10 mb-8">
      <div className="flex items-center gap-2 text-text-tertiary text-xs uppercase tracking-[0.2em] font-display mb-1">
        <Compass size={14} strokeWidth={1.5} />
        {displayTitle}
      </div>
      <p className="text-xs text-text-tertiary mb-4">
        Cartographie de l'intensité (orange) avec décomposition lumière (vert) / ombre (ambre) sur les 12 archétypes majeurs.
      </p>
      <div
        ref={shellRef}
        className="deep-dive-radar-host w-full overflow-visible"
        style={{ height: chartH, scrollMarginBottom: "6.5rem" }}
      >
        {radar}
      </div>
      {legend}
    </Card>
  );
}
