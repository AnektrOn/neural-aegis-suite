/** Mirrors programBuilderService.ToolboxUserDeliveryStatus (kept local to avoid cycles). */
export type CatalogAssignmentStatus = "assigned" | "waiting" | "active" | "inactive";

/** Clinical / per-user fields that must survive a catalog re-import. */
export const TOOLBOX_ASSIGNMENT_PERSONALIZATION_KEYS = [
  "why_this_for_you",
  "why_this_for_you_i18n",
  "parent_template_key",
] as const;

export type CatalogImportFieldChange = {
  path: string;
  from: unknown;
  to: unknown;
};

export type CatalogImportPlanEntry = {
  entity: "toolbox_template" | "toolbox_assignment";
  action: "create" | "update" | "skip";
  external_key?: string | null;
  id?: string | null;
  user_id?: string;
  reason?: string;
  fields: CatalogImportFieldChange[];
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function stableSerialize(v: unknown): string {
  if (v === undefined) return "__undefined__";
  if (v === null) return "null";
  if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map(stableSerialize).join(",")}]`;
  if (isPlainObject(v)) {
    return `{${Object.keys(v)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableSerialize(v[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(v);
}

function valuesEqual(a: unknown, b: unknown): boolean {
  return stableSerialize(a) === stableSerialize(b);
}

/** Flatten object diffs into path / from / to rows (arrays compared as wholes). */
export function diffCatalogFields(
  before: Record<string, unknown> | null | undefined,
  after: Record<string, unknown> | null | undefined,
  prefix = "",
): CatalogImportFieldChange[] {
  const left = before && typeof before === "object" ? before : {};
  const right = after && typeof after === "object" ? after : {};
  const keys = new Set([...Object.keys(left), ...Object.keys(right)]);
  const out: CatalogImportFieldChange[] = [];

  for (const key of [...keys].sort()) {
    const path = prefix ? `${prefix}.${key}` : key;
    const from = left[key];
    const to = right[key];
    if (valuesEqual(from, to)) continue;
    if (isPlainObject(from) && isPlainObject(to)) {
      out.push(...diffCatalogFields(from, to, path));
      continue;
    }
    out.push({ path, from: from === undefined ? null : from, to: to === undefined ? null : to });
  }
  return out;
}

function hasWhyPersonalization(cfg: Record<string, unknown>): boolean {
  if (typeof cfg.why_this_for_you === "string" && cfg.why_this_for_you.trim()) return true;
  const i18n = cfg.why_this_for_you_i18n;
  if (i18n && typeof i18n === "object") {
    const o = i18n as Record<string, unknown>;
    if (String(o.fr ?? "").trim() || String(o.en ?? "").trim()) return true;
  }
  return false;
}

/** Extract non-empty per-user personalization from an assignment widget_config. */
export function pickAssignmentPersonalization(
  cfg: Record<string, unknown> | null | undefined,
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!cfg || typeof cfg !== "object") return out;

  if (hasWhyPersonalization(cfg)) {
    if (typeof cfg.why_this_for_you === "string" && cfg.why_this_for_you.trim()) {
      out.why_this_for_you = cfg.why_this_for_you;
    }
    if (cfg.why_this_for_you_i18n && typeof cfg.why_this_for_you_i18n === "object") {
      out.why_this_for_you_i18n = cfg.why_this_for_you_i18n;
    }
  }

  if (typeof cfg.parent_template_key === "string" && cfg.parent_template_key.trim()) {
    out.parent_template_key = cfg.parent_template_key;
  }

  return out;
}

/**
 * Catalog/template config wins for exercise content; existing assignment
 * personalization (why / parent key) is never overwritten when present.
 */
export function mergeCatalogWidgetConfigIntoAssignment(
  catalogOrTemplateCfg: Record<string, unknown>,
  existingAssignmentCfg: Record<string, unknown> | null | undefined,
): Record<string, unknown> {
  return {
    ...catalogOrTemplateCfg,
    ...pickAssignmentPersonalization(existingAssignmentCfg),
  };
}

/**
 * Never reactivate an inactive assignment. Returns the status to write, or
 * `undefined` when the column must be left untouched.
 */
export function resolveCatalogAssignmentStatusUpdate(
  currentStatus: string | null | undefined,
  desiredStatus: CatalogAssignmentStatus,
): CatalogAssignmentStatus | undefined {
  const cur = String(currentStatus ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");
  if (cur === "inactive") return undefined;
  if (cur === desiredStatus) return undefined;
  return desiredStatus;
}

/** Build the assignment patch that a catalog refresh would apply (no I/O). */
export function planAssignmentRefreshPatch(params: {
  templateFields: Record<string, unknown>;
  existingAssignment: {
    widget_config?: Record<string, unknown> | null;
    user_delivery_status?: string | null;
    title?: string;
    title_i18n?: unknown;
    description?: string | null;
    description_i18n?: unknown;
    duration?: string | null;
    external_url?: string | null;
    content_type?: string;
  };
  desiredStatus: CatalogAssignmentStatus;
}): {
  patch: Record<string, unknown>;
  fields: CatalogImportFieldChange[];
  skippedStatusBecauseInactive: boolean;
  preservedPersonalizationKeys: string[];
} {
  const existingCfg = (params.existingAssignment.widget_config || {}) as Record<string, unknown>;
  const preserved = pickAssignmentPersonalization(existingCfg);
  const mergedWidget = mergeCatalogWidgetConfigIntoAssignment(
    (params.templateFields.widget_config || {}) as Record<string, unknown>,
    existingCfg,
  );

  const nextRow: Record<string, unknown> = {
    content_type: params.templateFields.content_type,
    title: params.templateFields.title,
    title_i18n: params.templateFields.title_i18n,
    duration: params.templateFields.duration ?? null,
    description: params.templateFields.description ?? null,
    description_i18n: params.templateFields.description_i18n,
    external_url: params.templateFields.external_url ?? null,
    widget_config: mergedWidget,
  };

  const beforeRow: Record<string, unknown> = {
    content_type: params.existingAssignment.content_type,
    title: params.existingAssignment.title,
    title_i18n: params.existingAssignment.title_i18n,
    duration: params.existingAssignment.duration ?? null,
    description: params.existingAssignment.description ?? null,
    description_i18n: params.existingAssignment.description_i18n,
    external_url: params.existingAssignment.external_url ?? null,
    widget_config: existingCfg,
  };

  const statusUpdate = resolveCatalogAssignmentStatusUpdate(
    params.existingAssignment.user_delivery_status,
    params.desiredStatus,
  );
  const skippedStatusBecauseInactive =
    String(params.existingAssignment.user_delivery_status ?? "")
      .trim()
      .toLowerCase() === "inactive";

  const patch: Record<string, unknown> = { ...nextRow };
  if (statusUpdate !== undefined) {
    patch.user_delivery_status = statusUpdate;
  }

  const afterForDiff: Record<string, unknown> = { ...nextRow };
  if (statusUpdate !== undefined) {
    afterForDiff.user_delivery_status = statusUpdate;
  } else {
    afterForDiff.user_delivery_status = params.existingAssignment.user_delivery_status ?? null;
  }
  const beforeForDiff: Record<string, unknown> = {
    ...beforeRow,
    user_delivery_status: params.existingAssignment.user_delivery_status ?? null,
  };

  return {
    patch,
    fields: diffCatalogFields(beforeForDiff, afterForDiff),
    skippedStatusBecauseInactive,
    preservedPersonalizationKeys: Object.keys(preserved),
  };
}
