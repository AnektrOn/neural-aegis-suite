/** Resolve workflow additional_knowledge_base ids from the agent's attached KB (by document name). */

export type LogosWorkflowKbRef = {
  type?: string;
  name?: string;
  id?: string;
  usage_mode?: string;
};

export type LogosWorkflowNode = {
  additional_knowledge_base?: LogosWorkflowKbRef[];
  [key: string]: unknown;
};

export type LogosWorkflow = {
  nodes: Record<string, LogosWorkflowNode>;
  edges?: Record<string, unknown>;
  [key: string]: unknown;
};

function kbIndexByName(agentKb: LogosWorkflowKbRef[]): Map<string, LogosWorkflowKbRef> {
  const map = new Map<string, LogosWorkflowKbRef>();
  for (const item of agentKb) {
    const name = item.name?.trim();
    if (name) map.set(name, item);
  }
  return map;
}

/**
 * Replaces each node KB ref `id` (and `type` when present on agent) when `name` exists on the agent.
 * Returns missing names for refs required on nodes but absent from the agent KB.
 */
export function resolveLogosWorkflowKnowledgeIds(
  workflow: LogosWorkflow,
  agentKb: LogosWorkflowKbRef[],
): { workflow: LogosWorkflow; missing: string[] } {
  const byName = kbIndexByName(agentKb);
  const missing: string[] = [];
  const nodes: Record<string, LogosWorkflowNode> = {};

  for (const [nodeId, node] of Object.entries(workflow.nodes ?? {})) {
    const list = node.additional_knowledge_base;
    if (!list?.length) {
      nodes[nodeId] = node;
      continue;
    }
    const resolvedList: LogosWorkflowKbRef[] = [];
    for (const ref of list) {
      const name = ref.name?.trim();
      if (!name) {
        resolvedList.push(ref);
        continue;
      }
      const hit = byName.get(name);
      if (!hit?.id) {
        missing.push(`${nodeId} → ${name}`);
        resolvedList.push(ref);
        continue;
      }
      resolvedList.push({
        ...ref,
        id: hit.id,
        type: hit.type ?? ref.type,
      });
    }
    nodes[nodeId] = { ...node, additional_knowledge_base: resolvedList };
  }

  return { workflow: { ...workflow, nodes }, missing };
}