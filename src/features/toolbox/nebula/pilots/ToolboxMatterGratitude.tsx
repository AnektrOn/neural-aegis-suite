import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useWidgetAbandonGuard } from "@/hooks/useWidgetAbandonGuard";
import {
  useSaveToolboxWritingToJournal,
  type ToolboxJournalMeta,
} from "@/features/journal/useSaveToolboxWritingToJournal";
import type { ToolboxOnAbandon, ToolboxOnComplete } from "@/lib/toolbox-completion";
import {
  ToolboxNebulaOverlayControls,
  ToolboxNebulaOverlayHeader,
  ToolboxNebulaOverlayPrimaryButton,
  ToolboxWidgetField,
  ToolboxWidgetInput,
  toolboxNebulaOverlayRootClass,
} from "@/features/toolbox/ui";
import { driveForMatterEngine, withMatterAmbient } from "../toolboxMatterDrives";
import { useLiveElapsedSec } from "../useLiveExerciseElapsed";
import { useToolboxParticleDriveRef } from "../useToolboxParticleDriveRef";
import type { ToolboxNebulaPilotProps } from "./toolboxNebulaPilotTypes";
import { ToolboxMatterShell } from "./ToolboxMatterShell";
import type { ToolboxMatterDrive } from "./ToolboxMatterEngine";

interface Props extends Pick<
  ToolboxNebulaPilotProps,
  "slug" | "embedded" | "variant" | "onComplete" | "onAbandon"
> {
  config: { entries_count?: number };
  title: string;
  journal?: ToolboxJournalMeta;
}

export function ToolboxMatterGratitude({
  slug,
  config,
  title,
  journal,
  embedded,
  variant = "panel",
  onComplete,
  onAbandon,
}: Props) {
  const { t } = useLanguage();
  const { saveWriting, saving } = useSaveToolboxWritingToJournal(journal);
  const n = Math.min(10, Math.max(1, config.entries_count ?? 3));
  const [values, setValues] = useState<string[]>(() => Array.from({ length: n }, () => ""));
  const completedRef = useRef(false);
  const touchedRef = useRef(false);
  const liveElapsedRef = useLiveElapsedSec(0, true, false);

  useEffect(() => {
    setValues(Array.from({ length: n }, () => ""));
    touchedRef.current = false;
    completedRef.current = false;
  }, [n]);

  useWidgetAbandonGuard(touchedRef, completedRef, onAbandon as ToolboxOnAbandon | undefined);

  const driveRef = useToolboxParticleDriveRef<ToolboxMatterDrive>(() =>
    withMatterAmbient(driveForMatterEngine(slug, liveElapsedRef.current), liveElapsedRef.current, 0.55),
  );

  const setAt = (i: number, v: string) => {
    touchedRef.current = true;
    setValues((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
  };

  const allFilled = values.every((v) => v.trim().length > 0);

  const submit = async () => {
    if (!allFilled || saving) return;
    const content = values.map((v, i) => `${i + 1}. ${v.trim()}`).join("\n");
    const ok = await saveWriting(content, { extraTags: ["gratitude"] });
    if (!ok) return;
    completedRef.current = true;
    onComplete?.({ elapsedSec: 0 });
  };

  return (
    <ToolboxMatterShell embedded={embedded} variant={variant} driveRef={driveRef}>
      <div className={toolboxNebulaOverlayRootClass}>
        <ToolboxNebulaOverlayHeader title={title} headline={t("toolbox.gratitudeIntro")} />
        <div className="max-h-[min(26dvh,11rem)] space-y-2 overflow-y-auto overscroll-contain pr-0.5 [-webkit-overflow-scrolling:touch] sm:max-h-none sm:space-y-2.5">
          {values.map((v, i) => (
            <ToolboxWidgetField
              key={i}
              label={t("toolbox.gratitudeEntry", { n: i + 1 })}
              className="gap-1"
            >
              <ToolboxWidgetInput
                type="text"
                value={v}
                onChange={(e) => setAt(i, e.target.value)}
                placeholder={t("toolbox.gratitudePlaceholder")}
                className="h-9 text-sm"
              />
            </ToolboxWidgetField>
          ))}
        </div>
        <ToolboxNebulaOverlayControls>
          <ToolboxNebulaOverlayPrimaryButton
            type="button"
            onClick={() => void submit()}
            disabled={!allFilled || saving}
          >
            {t("toolbox.widgetValidate")}
          </ToolboxNebulaOverlayPrimaryButton>
        </ToolboxNebulaOverlayControls>
      </div>
    </ToolboxMatterShell>
  );
}