import { describe, expect, it } from "vitest";
import { mergeLiveKnowledgeItems } from "../../supabase/functions/elevenlabs-knowledge/live-agent-kb.ts";

describe("mergeLiveKnowledgeItems", () => {
  it("dedupes prompt, workflow, and folder descendants", () => {
    const agent = {
      conversation_config: {
        agent: {
          prompt: {
            knowledge_base: [
              { type: "folder", id: "fld_root", name: "Vault" },
              { type: "text", id: "txt_a", name: "A.md" },
            ],
          },
        },
      },
      workflow: {
        nodes: {
          triage: {
            additional_knowledge_base: [{ type: "text", id: "txt_a", name: "A.md" }],
          },
          machiavel: {
            additional_knowledge_base: [{ type: "text", id: "txt_b", name: "B.md" }],
          },
        },
      },
    };
    const descendants = new Map([
      [
        "fld_root",
        [
          { id: "txt_c", name: "C.md", type: "text" },
          { id: "fld_child", name: "sub", type: "folder" },
        ],
      ],
    ]);
    const items = mergeLiveKnowledgeItems(agent, descendants);
    expect(items.map((i) => i.id).sort()).toEqual(["txt_a", "txt_b", "txt_c"]);
    const a = items.find((i) => i.id === "txt_a")!;
    expect(a.scope).toBe("agent_prompt");
    expect(items.find((i) => i.id === "txt_b")?.workflow_node).toBe("machiavel");
    expect(items.find((i) => i.id === "txt_c")?.scope).toBe("folder_tree");
  });
});