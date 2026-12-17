import { canRenderToolboxWidget } from "@/lib/toolbox-renderer-registry";
import { ENGINE_SCENARIO_MAP } from "@/features/toolbox/nebula/toolboxEngineScenarios";
import {
  engineIdForSlug,
  isAudioVisualSlug,
  isMatterVisualSlug,
  scenarioForSlug,
  visualLanguageForSlug,
} from "@/features/toolbox/nebula/toolboxNebulaVisuals";
import {
  matterPilotFamilyForSlug,
  type MatterPilotFamilyId,
} from "@/features/toolbox/nebula/toolboxMatterPilotFamilies";
import { MATTER_CAMERA_DISTANCE_FACTOR, MATTER_MOTION_FACTOR } from "@/features/toolbox/nebula/pilots/toolboxMatterTuning";
import {
  TOOLBOX_TYPE_DESIGN_FLAT_ORDER,
  getTypeDesignEntry,
  resolveTypeDesignDemoItem,
} from "@/pages/dev/toolbox-type-design/toolboxTypeDesignCatalog";
const SHELL_SLUGS = new Set(["course", "external_link"]);

function pilotRouted(slug: string): boolean {
  return matterPilotFamilyForSlug(slug) !== "unknown";
}

export type ToolboxTypeDesignValidationRow = {
  slug: string;
  ok: boolean;
  errors: string[];
  pilotFamily: MatterPilotFamilyId;
  visual: string;
  engine: string | undefined;
};

export type ToolboxTypeDesignValidationReport = {
  generatedAt: string;
  ok: boolean;
  total: number;
  passed: number;
  failed: number;
  matterTuning: {
    cameraDistanceFactor: number;
    motionFactor: number;
  };
  rows: ToolboxTypeDesignValidationRow[];
};

function exerciseRenderableOk(slug: string): string | null {
  const item = resolveTypeDesignDemoItem(slug);
  if (!item) return "missing demo item";

  if (SHELL_SLUGS.has(slug)) return null;
  if (isAudioVisualSlug(slug)) return null;

  const visual = visualLanguageForSlug(slug);
  if (visual === "none") {
    if (!canRenderToolboxWidget(item)) return "widget-only slug cannot render demo item";
    return null;
  }

  if (isMatterVisualSlug(slug)) {
    if (!pilotRouted(slug)) return "matter slug has no pilot family";
    return null;
  }

  if (!canRenderToolboxWidget(item)) return "cannot render toolbox widget for demo item";
  return null;
}

function validateSlug(slug: string): ToolboxTypeDesignValidationRow {
  const errors: string[] = [];
  const pilotFamily = matterPilotFamilyForSlug(slug);
  const visual = visualLanguageForSlug(slug);
  const engine = engineIdForSlug(slug);

  if (!getTypeDesignEntry(slug)) errors.push("missing catalog entry");
  if (!TOOLBOX_TYPE_DESIGN_FLAT_ORDER.includes(slug)) errors.push("not in flat catalog order");

  const renderErr = exerciseRenderableOk(slug);
  if (renderErr) errors.push(renderErr);

  if (!engine) errors.push("missing engine id");
  else if (!ENGINE_SCENARIO_MAP.has(engine)) errors.push(`unknown engine scenario: ${engine}`);
  else {
    const scenario = scenarioForSlug(slug);
    if (!scenario) errors.push("scenarioForSlug returned undefined");
    else if (scenario.visual !== visual) errors.push(`visual mismatch: slug=${visual} scenario=${scenario.visual}`);
  }

  if (pilotFamily === "unknown") errors.push("unknown pilot family");

  return { slug, ok: errors.length === 0, errors, pilotFamily, visual, engine };
}

function validateMatterTuning(errors: string[]): void {
  if (MATTER_CAMERA_DISTANCE_FACTOR < 0.5) {
    errors.push("MATTER_CAMERA_DISTANCE_FACTOR below minimum 0.5");
  }
  if (MATTER_MOTION_FACTOR <= 0 || MATTER_MOTION_FACTOR > 1) {
    errors.push("MATTER_MOTION_FACTOR must be in (0, 1]");
  }
}

/** CI / scripts: full automated sign-off for toolbox type design lab. */
export function runToolboxTypeDesignAutomatedValidation(): ToolboxTypeDesignValidationReport {
  const tuningErrors: string[] = [];
  validateMatterTuning(tuningErrors);

  const rows = TOOLBOX_TYPE_DESIGN_FLAT_ORDER.map(validateSlug);
  if (tuningErrors.length > 0) {
    rows.push({
      slug: "__matter_tuning__",
      ok: false,
      errors: tuningErrors,
      pilotFamily: "unknown",
      visual: "matter",
      engine: undefined,
    });
  }

  const passed = rows.filter((r) => r.ok).length;
  const failed = rows.filter((r) => !r.ok).length;

  return {
    generatedAt: new Date().toISOString(),
    ok: failed === 0,
    total: rows.length,
    passed,
    failed,
    matterTuning: {
      cameraDistanceFactor: MATTER_CAMERA_DISTANCE_FACTOR,
      motionFactor: MATTER_MOTION_FACTOR,
    },
    rows,
  };
}

export function automatedValidatedSlugSet(): Set<string> {
  const report = runToolboxTypeDesignAutomatedValidation();
  return new Set(report.rows.filter((r) => r.ok && !r.slug.startsWith("__")).map((r) => r.slug));
}