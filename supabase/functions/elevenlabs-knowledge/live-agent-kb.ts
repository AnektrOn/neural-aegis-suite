export type KbRef = { type?: string; name?: string; id?: string; usage_mode?: string };

export type LiveKbItem = {
  id: string;
  name: string;
  type: string;
  scope: "agent_prompt" | "workflow" | "folder_tree";
  workflow_node?: string;
};

type AgentKbShape = {
  conversation_config?: {
    agent?: {
      prompt?: {
        knowledge_base?: KbRef[];
      };
    };
  };
  workflow?: {
    nodes?: Record<string, { additional_knowledge_base?: KbRef[] }>;
  };
};

/** Merge prompt KB, workflow node KB, and descendants of attached folders into one deduped list (files/text/url only). */
export function mergeLiveKnowledgeItems(
  agent: AgentKbShape,
  folderDescendants: Map<string, { id: string; name: string; type: string }[]>,
): LiveKbItem[] {
  const byId = new Map<string, LiveKbItem>();

  const add = (item: KbRef, scope: LiveKbItem["scope"], workflowNode?: string) => {
    if (!item.id) return;
    const type = item.type ?? "text";
    if (type === "folder") return;
    const prev = byId.get(item.id);
    if (prev) {
      if (workflowNode && !prev.workflow_node) prev.workflow_node = workflowNode;
      if (!prev.name && item.name) prev.name = item.name;
      return;
    }
    byId.set(item.id, {
      id: item.id,
      name: item.name ?? item.id,
      type,
      scope,
      workflow_node: workflowNode,
    });
  };

  const promptKb = agent.conversation_config?.agent?.prompt?.knowledge_base ?? [];
  for (const item of promptKb) add(item, "agent_prompt");

  const nodes = agent.workflow?.nodes ?? {};
  for (const [nodeId, node] of Object.entries(nodes)) {
    for (const item of node.additional_knowledge_base ?? []) add(item, "workflow", nodeId);
  }

  const folderIds = promptKb.filter((i) => i.id && i.type === "folder").map((i) => i.id!) as string[];
  for (const folderId of folderIds) {
    for (const doc of folderDescendants.get(folderId) ?? []) {
      if (doc.type === "folder") continue;
      add({ id: doc.id, name: doc.name, type: doc.type }, "folder_tree");
    }
  }

  return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

export function attachedFolderIds(agent: AgentKbShape): string[] {
  const promptKb = agent.conversation_config?.agent?.prompt?.knowledge_base ?? [];
  return promptKb.filter((i) => i.id && i.type === "folder").map((i) => i.id!) as string[];
}