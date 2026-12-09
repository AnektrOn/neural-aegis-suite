import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { LogosAvailablePath } from "@/features/logos/logosPathService";
import { buildGuidedLogosInjection } from "@/features/logos/logosSessionInjection";
import {
  LOGOS_WELCOME_DIALOGUE_RULES,
  LOGOS_WELCOME_PATH_CATEGORIES,
  defaultMemoryHookForCategory,
  findMetaKbPhraseViolations,
  getWelcomePathReferenceScript,
  renderReferenceScriptTurns,
  type LogosWelcomePathCategory,
} from "@/features/logos/welcomePathDialogue";

type Props = {
  isFR: boolean;
  firstName: string;
  paths: LogosAvailablePath[];
};

export function WelcomePathDialoguePretest({ isFR, firstName, paths }: Props) {
  const [categoryPick, setCategoryPick] = useState<LogosWelcomePathCategory | "live">("live");
  const [selectedPathId, setSelectedPathId] = useState<string | null>(null);
  const [useSampleMemory, setUseSampleMemory] = useState(true);

  const livePath =
    paths.find((p) => p.id === selectedPathId) ?? paths[0] ?? null;

  const activeCategory =
    categoryPick === "live"
      ? livePath?.category
      : categoryPick;

  const pathTitle = livePath
    ? isFR
      ? livePath.titleFr
      : livePath.titleEn
    : getWelcomePathReferenceScript(activeCategory)?.[isFR ? "titleFr" : "titleEn"] ?? "—";

  const memoryHook = useSampleMemory
    ? defaultMemoryHookForCategory(activeCategory, isFR)
    : isFR
      ? "Pas de mémoire chargée — on ancre sur le titre du chemin seulement."
      : "No memory loaded — we anchor on the path title only.";

  const script = getWelcomePathReferenceScript(activeCategory);
  const renderedTurns = useMemo(() => {
    if (!script) return [];
    return renderReferenceScriptTurns(
      script,
      { firstName, pathTitle, memoryHook },
      isFR,
    );
  }, [script, firstName, pathTitle, memoryHook, isFR]);

  const injectedPreview = useMemo(() => {
    if (!livePath) return null;
    const inj = buildGuidedLogosInjection(
      {
        id: livePath.id,
        titleFr: livePath.titleFr,
        category: livePath.category,
        openingPrompt: livePath.openingPrompt,
        firstMessage: livePath.firstMessage,
      },
      firstName,
    );
    return {
      firstMessage: inj.overrides?.agent.firstMessage ?? "",
      openingPrompt: inj.dynamicVariables.opening_prompt,
    };
  }, [livePath, firstName]);

  return (
    <section
      className="pointer-events-auto mx-auto mt-4 w-full max-w-2xl space-y-4 rounded-lg border border-border/50 bg-background/90 p-4 text-left backdrop-blur-sm"
      aria-label={isFR ? "Pré-test dialogue Welcome" : "Welcome dialogue pre-test"}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-foreground">
          {isFR ? "Pré-test · dialogue après chemin (texte)" : "Pre-test · post-path dialogue (text)"}
        </p>
        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          {isFR ? "0 quota ElevenLabs" : "0 ElevenLabs quota"}
        </span>
      </div>

      <p className="text-[10px] leading-relaxed text-muted-foreground">
        {isFR
          ? `Prénom lab : « ${firstName} ». Valide le ton et les règles R1–R5 avant de modifier le workflow ElevenLabs. L’app injecte déjà la charte dans opening_prompt au choix d’un chemin.`
          : `Lab first name: “${firstName}”. Validate tone and rules R1–R5 before editing the ElevenLabs workflow. The app already injects the charter into opening_prompt when a path is chosen.`}
      </p>

      <ul className="space-y-1 text-[10px] text-muted-foreground">
        {LOGOS_WELCOME_DIALOGUE_RULES.map((r) => (
          <li key={r.id}>
            <span className="font-mono text-foreground/80">{r.id}</span>{" "}
            {isFR ? r.fr : r.en}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={cn(
            "rounded-full border px-2.5 py-1 font-display text-[9px] uppercase tracking-wider",
            categoryPick === "live"
              ? "border-primary/50 bg-primary/10 text-foreground"
              : "border-border/40 text-muted-foreground",
          )}
          onClick={() => setCategoryPick("live")}
        >
          {isFR ? "Chemin DB live" : "Live DB path"}
        </button>
        {LOGOS_WELCOME_PATH_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[9px]",
              categoryPick === c
                ? "border-primary/50 bg-primary/10 text-foreground"
                : "border-border/40 text-muted-foreground",
            )}
            onClick={() => setCategoryPick(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {categoryPick === "live" && paths.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {paths.map((p) => (
            <button
              key={p.id}
              type="button"
              className={cn(
                "rounded border px-2 py-0.5 text-[10px]",
                (selectedPathId ?? paths[0]?.id) === p.id
                  ? "border-primary/40 bg-muted"
                  : "border-border/30 text-muted-foreground",
              )}
              onClick={() => setSelectedPathId(p.id)}
            >
              {isFR ? p.titleFr : p.titleEn}
            </button>
          ))}
        </div>
      ) : null}

      <label className="flex cursor-pointer items-center gap-2 text-[10px] text-muted-foreground">
        <input
          type="checkbox"
          checked={useSampleMemory}
          onChange={(e) => setUseSampleMemory(e.target.checked)}
          className="rounded border-border"
        />
        {isFR ? "Mémoire exemple (tour 1 R2)" : "Sample memory hook (turn 1 R2)"}
      </label>

      {injectedPreview && categoryPick === "live" ? (
        <div className="space-y-2 rounded border border-border/30 bg-muted/30 p-3">
          <p className="font-display text-[9px] uppercase tracking-wider text-muted-foreground">
            {isFR ? "Injection réelle (aperçu)" : "Live injection (preview)"}
          </p>
          <p className="text-[10px] text-muted-foreground">
            <span className="font-medium text-foreground">
              {isFR ? "first_message DB :" : "DB first_message:"}
            </span>{" "}
            {injectedPreview.firstMessage || "—"}
          </p>
          <p className="max-h-32 overflow-y-auto whitespace-pre-wrap font-mono text-[9px] leading-snug text-muted-foreground">
            {injectedPreview.openingPrompt.slice(0, 1200)}
            {injectedPreview.openingPrompt.length > 1200 ? "…" : ""}
          </p>
        </div>
      ) : null}

      {script ? (
        <div className="space-y-2">
          <p className="font-display text-[9px] uppercase tracking-wider text-muted-foreground">
            {isFR ? "Script de référence (3–5 tours)" : "Reference script (3–5 turns)"}
          </p>
          <ol className="space-y-2">
            {renderedTurns.map((turn, i) => {
              const metaViolations =
                turn.speaker === "logos" ? findMetaKbPhraseViolations(turn.line) : [];
              return (
                <li
                  key={i}
                  className={cn(
                    "rounded-md border px-3 py-2 text-sm leading-relaxed",
                    turn.speaker === "logos"
                      ? "border-primary/20 bg-primary/5"
                      : "border-border/25 bg-background",
                  )}
                >
                  <span className="font-display text-[9px] uppercase tracking-wider text-muted-foreground">
                    {turn.speaker === "logos" ? "LOGOS" : isFR ? "Toi" : "You"}
                    {turn.toolCall ? (
                      <span className="ml-2 font-mono text-primary/80">→ {turn.toolCall}</span>
                    ) : null}
                  </span>
                  <p className="mt-1 text-foreground">{turn.line}</p>
                  {metaViolations.length > 0 ? (
                    <p className="mt-1 text-[10px] text-destructive">
                      R1: {metaViolations.join(", ")}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          {isFR
            ? "Choisis une catégorie connue ou un chemin DB pour voir un script."
            : "Pick a known category or a live DB path to see a script."}
        </p>
      )}
    </section>
  );
}