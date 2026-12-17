import { describe, expect, it } from "vitest";
import {
  mergeCatalogWidgetConfigIntoAssignment,
  planAssignmentRefreshPatch,
  resolveCatalogAssignmentStatusUpdate,
} from "@/services/toolboxCatalogImportGuards";

describe("toolboxCatalogImportGuards", () => {
  it("never reactivates an inactive assignment status", () => {
    expect(resolveCatalogAssignmentStatusUpdate("inactive", "active")).toBeUndefined();
    expect(resolveCatalogAssignmentStatusUpdate("inactive", "waiting")).toBeUndefined();
    expect(resolveCatalogAssignmentStatusUpdate("inactive", "assigned")).toBeUndefined();

    const planned = planAssignmentRefreshPatch({
      templateFields: {
        content_type: "stop_protocol",
        title: "Désamorçage du Saboteur",
        title_i18n: { fr: "Désamorçage du Saboteur", en: "Saboteur Disarming" },
        description: null,
        description_i18n: { fr: "", en: "" },
        duration: null,
        external_url: null,
        widget_config: {
          mode: "timed",
          step_duration_sec: 10,
          why_this_for_you: "Texte catalogue",
        },
      },
      existingAssignment: {
        content_type: "stop_protocol",
        title: "Désamorçage du Saboteur",
        title_i18n: { fr: "Désamorçage du Saboteur", en: "Saboteur Disarming" },
        user_delivery_status: "inactive",
        widget_config: { mode: "manual", step_duration_sec: 30 },
      },
      desiredStatus: "active",
    });

    expect(planned.skippedStatusBecauseInactive).toBe(true);
    expect(planned.patch.user_delivery_status).toBeUndefined();
    expect(planned.fields.find((f) => f.path === "user_delivery_status")).toBeUndefined();
    expect(planned.fields.some((f) => f.path === "widget_config.mode")).toBe(true);
  });

  it("does not replace per-user personalization on assignment refresh", () => {
    const catalogCfg = {
      mode: "timed",
      step_duration_sec: 10,
      why_this_for_you: "Pourquoi catalogue générique",
      why_this_for_you_i18n: {
        fr: "Pourquoi catalogue générique",
        en: "Generic catalog why",
      },
      parent_template_key: "catalog_parent",
    };
    const userCfg = {
      mode: "manual",
      step_duration_sec: 30,
      why_this_for_you: "Note clinique propre à cet utilisateur",
      why_this_for_you_i18n: {
        fr: "Note clinique propre à cet utilisateur",
        en: "User-specific clinical note",
      },
      parent_template_key: "aegis_global_stop_vortex",
    };

    const merged = mergeCatalogWidgetConfigIntoAssignment(catalogCfg, userCfg);
    expect(merged.mode).toBe("timed");
    expect(merged.step_duration_sec).toBe(10);
    expect(merged.why_this_for_you).toBe("Note clinique propre à cet utilisateur");
    expect(merged.why_this_for_you_i18n).toEqual(userCfg.why_this_for_you_i18n);
    expect(merged.parent_template_key).toBe("aegis_global_stop_vortex");

    const planned = planAssignmentRefreshPatch({
      templateFields: {
        content_type: "stop_protocol",
        title: "Désamorçage du Saboteur",
        title_i18n: { fr: "Désamorçage du Saboteur", en: "Saboteur Disarming" },
        widget_config: catalogCfg,
      },
      existingAssignment: {
        content_type: "stop_protocol",
        title: "Désamorçage du Saboteur",
        title_i18n: { fr: "Désamorçage du Saboteur", en: "Saboteur Disarming" },
        user_delivery_status: "active",
        widget_config: userCfg,
      },
      desiredStatus: "active",
    });

    expect(planned.preservedPersonalizationKeys).toEqual(
      expect.arrayContaining(["why_this_for_you", "why_this_for_you_i18n", "parent_template_key"]),
    );
    expect(planned.fields.find((f) => f.path === "widget_config.why_this_for_you")).toBeUndefined();
    expect(planned.fields.find((f) => f.path === "widget_config.parent_template_key")).toBeUndefined();
    expect(planned.fields.find((f) => f.path === "widget_config.mode")).toEqual({
      path: "widget_config.mode",
      from: "manual",
      to: "timed",
    });
  });
});
