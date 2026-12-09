import { describe, expect, it } from "vitest";
import { buildGuidedLogosInjection } from "../logosSessionInjection";
import {
  appendWelcomeDialogueCharter,
  findMetaKbPhraseViolations,
  getWelcomePathReferenceScript,
  listWelcomePathReferenceScripts,
  renderReferenceScriptTurns,
} from "../welcomePathDialogue";

describe("welcomePathDialogue", () => {
  it("lists five reference scripts without meta-KB phrases", () => {
    expect(listWelcomePathReferenceScripts()).toHaveLength(5);
    for (const script of listWelcomePathReferenceScripts()) {
      for (const turn of script.turns) {
        if (turn.speaker !== "logos") continue;
        expect(findMetaKbPhraseViolations(turn.lineFr)).toEqual([]);
        expect(findMetaKbPhraseViolations(turn.lineEn)).toEqual([]);
      }
    }
  });

  it("renders relation script with memory hook", () => {
    const script = getWelcomePathReferenceScript("miroir_relationnel");
    expect(script).toBeTruthy();
    const turns = renderReferenceScriptTurns(
      script!,
      {
        firstName: "Leo",
        pathTitle: "Relation",
        memoryHook: "Tension associé depuis trois semaines.",
      },
      true,
    );
    expect(turns[0].line).toContain("Leo");
    expect(turns[0].line).toContain("Tension associé");
    expect(turns[2].toolCall).toBe("open_people_checkin");
  });

  it("appends charter once to opening_prompt", () => {
    const once = appendWelcomeDialogueCharter("Mandat DB.", "cap_decision");
    const twice = appendWelcomeDialogueCharter(once, "cap_decision");
    expect(once).toContain("CHARTE DIALOGUE WELCOME");
    expect(once).toContain("cap_decision");
    expect(twice).toBe(once);
  });

  it("buildGuidedLogosInjection includes charter in opening_prompt", () => {
    const inj = buildGuidedLogosInjection(
      {
        category: "miroir_relationnel",
        openingPrompt: "Explorer une relation tendue.",
        firstMessage: "On ouvre.",
      },
      "Leo",
    );
    expect(inj.dynamicVariables.opening_prompt).toContain("Explorer une relation");
    expect(inj.dynamicVariables.opening_prompt).toContain("R1");
  });
});