/** Lovable Cloud redeploy stamp: preview_onboarding_pack+drive_file_id (2026-11-25e). */
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { collectDriveTree, ensureDriveFolder, withDriveRootFolder } from "./drive-sync.ts";
import logosTemplate from "./logos-workflow.json" with { type: "json" };
import { createVoiceConversationToken, mapVoiceSessionError } from "../_shared/voice-session.ts";
import { syncVoiceUsageForUser, utcMonthUnixBounds } from "./voice-usage-sync.ts";
import { buildOnboardingReportAgentBody } from "./onboarding-report-agent.ts";
import {
  resolveLogosWorkflowKnowledgeIds,
  type LogosWorkflow,
} from "../_shared/logos-workflow-kb-resolve.ts";
import { mayUseOnboardingDriveOverride, parseDriveFolderId } from "../_shared/onboarding-lab-drive.ts";
import { fetchOnboardingDriveFilePreview, listOnboardingPackFromDrive } from "../_shared/voice-onboarding-kb.ts";
import { attachedFolderIds, mergeLiveKnowledgeItems, type LiveKbItem } from "./live-agent-kb.ts";

const ONBOARDING_PREVIEW_EDGE_STAMP = "2026-11-25e";

async function readOnboardingPackFilePreview(
  folderId: string,
  fileId: string,
): Promise<{ file: Awaited<ReturnType<typeof fetchOnboardingDriveFilePreview>> }> {
  const pack = await listOnboardingPackFromDrive(folderId);
  if (!pack.files.some((f) => f.id === fileId)) {
    throw new Error("Fichier hors du pack onboarding");
  }
  const file = await fetchOnboardingDriveFilePreview(fileId);
  const meta = pack.files.find((f) => f.id === fileId);
  file.relativePath = meta?.relativePath ?? file.relativePath;
  file.name = meta?.name ?? file.name;
  return { file };
}

const DRIVE = "https://connector-gateway.lovable.dev/google_drive/drive/v3";
function driveHeaders(): HeadersInit {
  const key = Deno.env.get("LOVABLE_API_KEY");
  const connection = Deno.env.get("GOOGLE_DRIVE_API_KEY");
  if (!key || !connection) throw new Error("La connexion Google Drive n'est pas disponible.");
  return { Authorization: `Bearer ${key}`, "X-Connection-Api-Key": connection };
}
async function driveFetch(path: string) {
  const res = await fetch(`${DRIVE}${path}`, { headers: driveHeaders() });
  if (!res.ok) {
    const details = await res.text();
    console.error(`Drive ${res.status}: ${details}`);
    throw new Error(`Drive ${res.status}: ${details}`);
  }
  return res;
}

const EL = "https://api.elevenlabs.io/v1";
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

function elKey() {
  const k = Deno.env.get("ELEVENLABS_API_KEY");
  if (!k) throw new Error("ElevenLabs n'est pas connecté au projet");
  return k;
}

/** fetch with retry on 429 / 5xx / network errors */
async function elFetch(path: string, init: RequestInit = {}, tries = 3): Promise<Response> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(`${EL}${path}`, {
        ...init,
        headers: { "xi-api-key": elKey(), ...(init.headers ?? {}) },
      });
      if (res.status === 429 || res.status >= 500) {
        last = new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
      } else return res;
    } catch (e) {
      last = e;
    }
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  throw last instanceof Error ? last : new Error(String(last));
}

async function elJson(path: string, init: RequestInit = {}) {
  const res = await elFetch(path, init);
  const text = await res.text();
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${text}`);
  return text ? JSON.parse(text) : {};
}

async function elKbItemMissing(kbId: string): Promise<boolean> {
  const res = await elFetch(`/convai/knowledge-base/${encodeURIComponent(kbId)}`, { method: "GET" });
  if (res.status === 404) return true;
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`ElevenLabs ${res.status}: ${text}`);
  }
  return false;
}

/** Drop DB ↔ ElevenLabs folder mappings whose provider folder was deleted (e.g. KB purge). */
async function purgeStaleDriveFolderMappings(
  admin: Admin,
  userId: string,
  agentId: string,
  driveRootId: string,
  folderIds: Map<string, string>,
) {
  for (const [driveFolderId, elFolderId] of [...folderIds.entries()]) {
    if (!(await elKbItemMissing(elFolderId))) continue;
    folderIds.delete(driveFolderId);
    await admin
      .from("elevenlabs_drive_folders")
      .update({
        elevenlabs_folder_id: null,
        sync_claim_token: null,
        sync_claim_expires_at: null,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", userId)
      .eq("target_agent_id", agentId)
      .eq("drive_root_id", driveRootId)
      .eq("drive_folder_id", driveFolderId);
  }
}

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

type KbItem = { type: string; name: string; id: string; usage_mode?: string };

async function setAgentKb(agentId: string, mutate: (items: KbItem[]) => KbItem[], useRag = false) {
  const agent = await elJson(`/convai/agents/${agentId}`);
  const current: KbItem[] = agent?.conversation_config?.agent?.prompt?.knowledge_base ?? [];
  const next = mutate(current);
  const update: RequestInit = {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      conversation_config: {
        agent: {
          prompt: {
            knowledge_base: next,
            ...(useRag ? { rag: { ...agent?.conversation_config?.agent?.prompt?.rag, enabled: true } } : {}),
          },
        },
      },
    }),
  };
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      await elJson(`/convai/agents/${agentId}`, update);
      return;
    } catch (error) {
      if (!(error instanceof Error) || !error.message.includes("rag_index_not_ready") || attempt === 4) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000 * (attempt + 1)));
    }
  }
}

// deno-lint-ignore no-explicit-any
type Admin = any;

async function listKbDocuments(params: Record<string, string>): Promise<{ id: string; name: string; type: string }[]> {
  const out: { id: string; name: string; type: string }[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < 50; page++) {
    const q = new URLSearchParams({ page_size: "100", ...params });
    if (cursor) q.set("cursor", cursor);
    const res = await elJson(`/convai/knowledge-base?${q}`);
    const docs = (res.documents ?? res.data ?? []) as { id?: string; name?: string; type?: string }[];
    for (const d of docs) {
      if (d.id) out.push({ id: d.id, name: d.name ?? d.id, type: d.type ?? "text" });
    }
    const next = (res.next_cursor ?? res.next ?? null) as string | null;
    if (!next || docs.length === 0) break;
    cursor = next;
  }
  return out;
}

async function fetchLiveAgentKnowledge(agentId: string): Promise<LiveKbItem[]> {
  const agent = await elJson(`/convai/agents/${encodeURIComponent(agentId)}`);
  const folderDescendants = new Map<string, { id: string; name: string; type: string }[]>();
  for (const folderId of attachedFolderIds(agent)) {
    try {
      folderDescendants.set(
        folderId,
        await listKbDocuments({ ancestor_folder_id: folderId }),
      );
    } catch (e) {
      console.error("listKbDocuments", folderId, e);
      folderDescendants.set(folderId, []);
    }
  }
  const items = mergeLiveKnowledgeItems(agent, folderDescendants);
  const verified: LiveKbItem[] = [];
  for (const item of items) {
    if (!(await elKbItemMissing(item.id))) verified.push(item);
  }
  return verified;
}

async function detachKbItem(agentId: string, kbId: string) {
  await setAgentKb(agentId, (items) => items.filter((i) => i.id !== kbId));
  const agent = await elJson(`/convai/agents/${encodeURIComponent(agentId)}`);
  const workflow = agent?.workflow;
  if (workflow?.nodes) {
    let changed = false;
    for (const node of Object.values(workflow.nodes) as { additional_knowledge_base?: KbItem[] }[]) {
      const kb = node.additional_knowledge_base;
      if (!Array.isArray(kb) || !kb.some((i) => i.id === kbId)) continue;
      node.additional_knowledge_base = kb.filter((i) => i.id !== kbId);
      changed = true;
    }
    if (changed) {
      await elJson(`/convai/agents/${encodeURIComponent(agentId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow }),
      });
    }
  }
  await elFetch(`/convai/knowledge-base/${encodeURIComponent(kbId)}?force=true`, { method: "DELETE" }).catch(
    () => null,
  );
}

async function resolveTargetAgentId(
  admin: Admin,
  body: Record<string, unknown>,
  userId: string | null,
): Promise<string | null> {
  const target = body?.target === "main" ? "main" : "user";
  const explicit = String(body?.agent_id ?? "").trim();
  if (explicit) return explicit;
  if (target === "main") {
    const { data: s } = await admin.from("elevenlabs_settings").select("main_agent_id").eq("id", true).maybeSingle();
    return s?.main_agent_id ?? null;
  }
  if (!userId) return null;
  const { data: p } = await admin.from("profiles").select("elevenlabs_agent_id").eq("id", userId).maybeSingle();
  return p?.elevenlabs_agent_id ?? null;
}

async function attachDriveRoot(agentId: string, rootId: string, rootName: string) {
  const agent = await elJson(`/convai/agents/${agentId}`);
  const items: KbItem[] = agent?.conversation_config?.agent?.prompt?.knowledge_base ?? [];
  if (items.some((item) => item.id === rootId && item.type === "folder")) return;
  await setAgentKb(agentId, (current) => withDriveRootFolder(current, rootId, rootName), true);
  const updated = await elJson(`/convai/agents/${agentId}`);
  const attached: KbItem[] = updated?.conversation_config?.agent?.prompt?.knowledge_base ?? [];
  if (!attached.some((item) => item.id === rootId && item.type === "folder")) {
    throw new Error("ElevenLabs : le dossier racine n'est pas rattaché à la base de connaissances de l'agent.");
  }
}

async function uploadMarkdown(
  admin: Admin,
  opts: {
    agentId: string;
    userId: string | null;
    name: string;
    text: string;
    source: "manual_md" | "drive_file";
    driveFileId?: string | null;
    parentFolderId?: string;
    relativePath?: string;
  },
): Promise<{ status: "success" | "skipped" | "failed"; error?: string; documentId?: string }> {
  const hash = await sha256(opts.text);
  let q = admin.from("elevenlabs_documents").select("*").eq("target_agent_id", opts.agentId);
  q = opts.driveFileId ? q.eq("drive_file_id", opts.driveFileId) : q.eq("file_name", opts.name);
  const { data: existingRows } = await q.order("created_at", { ascending: false }).limit(1);
  const existing = existingRows?.[0];

  if (existing && existing.status === "success" && existing.content_hash === hash && existing.file_name === opts.name) {
    let forceReupload = false;
    if (existing.elevenlabs_document_id && (await elKbItemMissing(existing.elevenlabs_document_id))) {
      await admin
        .from("elevenlabs_documents")
        .update({
          elevenlabs_document_id: null,
          elevenlabs_parent_folder_id: null,
          status: "failed",
          error_message: "Document ElevenLabs supprimé — resync",
          updated_at: new Date().toISOString(),
        })
        .eq("id", existing.id);
      forceReupload = true;
    } else if (
      opts.parentFolderId &&
      existing.elevenlabs_parent_folder_id !== opts.parentFolderId &&
      existing.elevenlabs_document_id
    ) {
      if (await elKbItemMissing(opts.parentFolderId)) {
        await admin
          .from("elevenlabs_documents")
          .update({
            elevenlabs_parent_folder_id: null,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existing.id);
        forceReupload = true;
      } else {
        try {
          await elJson(`/convai/knowledge-base/${existing.elevenlabs_document_id}/move`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ move_to: opts.parentFolderId }),
          });
          const { error } = await admin
            .from("elevenlabs_documents")
            .update({
              elevenlabs_parent_folder_id: opts.parentFolderId,
              drive_relative_path: opts.relativePath,
            })
            .eq("id", existing.id);
          if (error) throw error;
          return { status: "success", documentId: existing.elevenlabs_document_id };
        } catch (moveErr) {
          const msg = moveErr instanceof Error ? moveErr.message : String(moveErr);
          if (!msg.includes("404") || !msg.includes("document_not_found")) throw moveErr;
          await admin
            .from("elevenlabs_documents")
            .update({
              elevenlabs_document_id: null,
              elevenlabs_parent_folder_id: null,
              status: "failed",
              error_message: "Move KB : dossier parent introuvable — resync",
              updated_at: new Date().toISOString(),
            })
            .eq("id", existing.id);
          forceReupload = true;
        }
      }
    }
    if (!forceReupload) {
      return { status: "skipped", documentId: existing.elevenlabs_document_id };
    }
  }

  const rowId = existing?.id;
  const base = {
    user_id: opts.userId,
    target_agent_id: opts.agentId,
    source_type: opts.source,
    drive_file_id: opts.driveFileId ?? null,
    file_name: opts.name,
    status: "uploading",
    error_message: null,
    updated_at: new Date().toISOString(),
  };
  let id = rowId;
  if (id) await admin.from("elevenlabs_documents").update(base).eq("id", id);
  else {
    const { data } = await admin.from("elevenlabs_documents").insert(base).select("id").single();
    id = data?.id;
  }

  try {
    const doc = await elJson(`/convai/knowledge-base/text`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: opts.text,
        name: opts.name,
        ...(opts.parentFolderId ? { parent_folder_id: opts.parentFolderId } : {}),
      }),
    });
    const newId: string = doc.id;
    const oldId: string | null = existing?.elevenlabs_document_id ?? null;

    await setAgentKb(
      opts.agentId,
      (items) => [
        ...items.filter((i) => i.id !== oldId && i.id !== newId),
        { type: "text", name: opts.name, id: newId, usage_mode: "auto" },
      ],
      opts.source === "drive_file",
    );

    if (oldId && oldId !== newId) {
      await elFetch(`/convai/knowledge-base/${oldId}?force=true`, { method: "DELETE" }).catch(() => null);
    }

    await admin
      .from("elevenlabs_documents")
      .update({
        status: "success",
        elevenlabs_document_id: newId,
        content_hash: hash,
        elevenlabs_parent_folder_id: opts.parentFolderId ?? null,
        drive_relative_path: opts.relativePath ?? null,
        uploaded_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    return { status: "success", documentId: newId };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await admin
      .from("elevenlabs_documents")
      .update({ status: "failed", error_message: msg, updated_at: new Date().toISOString() })
      .eq("id", id);
    return { status: "failed", error: msg };
  }
}

async function listDriveMd(folderId: string) {
  const metadata = await (
    await driveFetch(`/files/${encodeURIComponent(folderId)}?fields=id,name,mimeType&supportsAllDrives=true`)
  ).json();
  if (metadata.mimeType !== "application/vnd.google-apps.folder")
    throw new Error("Cet ID Drive ne correspond pas à un dossier.");
  return collectDriveTree(folderId, metadata.name, async (id, pageToken) => {
    const params = new URLSearchParams({
      q: `'${id.replace(/'/g, "\\'")}' in parents and trashed = false`,
      fields: "nextPageToken,files(id,name,mimeType)",
      pageSize: "200",
      supportsAllDrives: "true",
      includeItemsFromAllDrives: "true",
    });
    if (pageToken) params.set("pageToken", pageToken);
    return (await driveFetch(`/files?${params}`)).json();
  });
}

async function syncUser(admin: Admin, userId: string, offset = 0, batchSize?: number) {
  const { data: p } = await admin
    .from("profiles")
    .select("id, elevenlabs_agent_id, drive_folder_id")
    .eq("id", userId)
    .maybeSingle();
  if (!p?.elevenlabs_agent_id) throw new Error("Cet utilisateur n'a pas d'agent ElevenLabs");
  if (!p?.drive_folder_id) throw new Error("Aucun dossier Drive configuré");
  const tree = await listDriveMd(p.drive_folder_id);
  const { data: mappings, error: mappingError } = await admin
    .from("elevenlabs_drive_folders")
    .select("drive_folder_id,elevenlabs_folder_id")
    .eq("user_id", userId)
    .eq("target_agent_id", p.elevenlabs_agent_id)
    .eq("drive_root_id", p.drive_folder_id);
  if (mappingError) throw mappingError;
  const folderIds = new Map<string, string>(
    (mappings ?? [])
      .filter((m: { elevenlabs_folder_id: string | null }) => m.elevenlabs_folder_id)
      .map((m: { drive_folder_id: string; elevenlabs_folder_id: string }) => [
        m.drive_folder_id,
        m.elevenlabs_folder_id,
      ]),
  );
  const lookup = async (id: string) => folderIds.get(id) ?? null;
  await purgeStaleDriveFolderMappings(admin, userId, p.elevenlabs_agent_id, p.drive_folder_id, folderIds);
  const existingRootId = folderIds.get(p.drive_folder_id);
  const root = tree.folders[0];
  // Also repair resumed batches: workspace folders alone are invisible in the agent's list.
  if (existingRootId && root && !(await elKbItemMissing(existingRootId))) {
    await attachDriveRoot(p.elevenlabs_agent_id, existingRootId, root.name);
  }
  // Folder units precede document units, keeping preparation within the same short batches.
  const units = [...tree.folders.map((folder) => ({ folder })), ...tree.files.map((file) => ({ file }))];
  const batch = units.slice(offset, batchSize ? offset + batchSize : undefined);
  const results: { file: string; status: string; error?: string }[] = [];
  for (const unit of batch) {
    if ("folder" in unit) {
      const folder = unit.folder;
      const existed = folderIds.has(folder.id);
      // Reserve first: concurrent syncs cannot create duplicate provider folders.
      const { error: reserveError } = await admin.from("elevenlabs_drive_folders").upsert(
        {
          user_id: userId,
          target_agent_id: p.elevenlabs_agent_id,
          drive_root_id: p.drive_folder_id,
          drive_folder_id: folder.id,
          parent_drive_folder_id: folder.parentId,
          folder_name: folder.name,
          relative_path: folder.relativePath,
        },
        { onConflict: "user_id,target_agent_id,drive_root_id,drive_folder_id", ignoreDuplicates: true },
      );
      if (reserveError) throw reserveError;
      const claimTime = new Date().toISOString();
      const claimToken = crypto.randomUUID();
      const { data: claim, error: claimError } = await admin
        .from("elevenlabs_drive_folders")
        .update({ sync_claim_token: claimToken, sync_claim_expires_at: new Date(Date.now() + 120000).toISOString() })
        .eq("user_id", userId)
        .eq("target_agent_id", p.elevenlabs_agent_id)
        .eq("drive_root_id", p.drive_folder_id)
        .eq("drive_folder_id", folder.id)
        .is("elevenlabs_folder_id", null)
        .or(`sync_claim_expires_at.is.null,sync_claim_expires_at.lt.${claimTime}`)
        .select("id");
      if (claimError) throw claimError;
      if (!existed && !claim?.length)
        throw new Error("Dossier en cours de synchronisation ; relancez la synchronisation.");
      const id = await ensureDriveFolder(
        folder,
        lookup,
        async (name, parent) => {
          const doc = await elJson("/convai/knowledge-base/folder", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, ...(parent ? { parent_folder_id: parent } : {}) }),
          });
          if (typeof doc.id !== "string" || !doc.id) throw new Error("ElevenLabs : ID de dossier absent");
          return doc.id;
        },
        async (created, id) => {
          const { error } = await admin
            .from("elevenlabs_drive_folders")
            .update({
              elevenlabs_folder_id: id,
              sync_claim_token: null,
              sync_claim_expires_at: null,
              updated_at: new Date().toISOString(),
            })
            .eq("user_id", userId)
            .eq("target_agent_id", p.elevenlabs_agent_id)
            .eq("drive_root_id", p.drive_folder_id)
            .eq("drive_folder_id", created.id)
            .eq("sync_claim_token", claimToken);
          if (error) throw error;
        },
      );
      folderIds.set(folder.id, id);
      if (folder.parentId === null) await attachDriveRoot(p.elevenlabs_agent_id, id, folder.name);
      results.push({ file: `${folder.relativePath || folder.name}/`, status: existed ? "skipped" : "success" });
      continue;
    }
    const f = unit.file;
    try {
      const parentFolderId = folderIds.get(f.parentId);
      if (!parentFolderId) throw new Error(`Dossier parent non synchronisé : ${f.relativePath}`);
      const res = await driveFetch(`/files/${encodeURIComponent(f.id)}?alt=media&supportsAllDrives=true`);
      const text = await res.text();
      const r = await uploadMarkdown(admin, {
        agentId: p.elevenlabs_agent_id,
        userId,
        name: f.name,
        text,
        source: "drive_file",
        driveFileId: f.id,
        parentFolderId,
        relativePath: f.relativePath,
      });
      results.push({ file: f.relativePath, status: r.status, error: r.error });
    } catch (e) {
      results.push({ file: f.relativePath, status: "failed", error: e instanceof Error ? e.message : String(e) });
    }
  }
  const nextOffset = offset + batch.length;
  const done = nextOffset >= units.length;
  if (done) await admin.from("profiles").update({ last_synced_at: new Date().toISOString() }).eq("id", userId);
  return {
    results,
    total: units.length,
    documents_total: tree.files.length,
    folders_total: tree.folders.length,
    next_offset: nextOffset,
    done,
  };
}

async function startJob(admin: Admin, mode: string, userId: string | null) {
  const { data } = await admin
    .from("sync_jobs")
    .insert({ mode, user_id: userId, status: "running" })
    .select("id")
    .single();
  return data?.id as string;
}
async function finishJob(
  admin: Admin,
  id: string,
  results: { status: string; file?: string; error?: string }[],
  summary?: string,
) {
  const failed = results.filter((r) => r.status === "failed").length;
  const ok = results.length - failed;
  await admin
    .from("sync_jobs")
    .update({
      status: results.length === 0 ? "success" : failed === 0 ? "success" : ok === 0 ? "failed" : "partial_success",
      files_processed: results.length,
      files_succeeded: ok,
      files_failed: failed,
      finished_at: new Date().toISOString(),
      summary: summary ?? null,
    })
    .eq("id", id);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) throw new Error("Configuration serveur indisponible");
    const admin = createClient(url, serviceKey);
    const token = (req.headers.get("Authorization") ?? "").replace("Bearer ", "").trim();
    const { data: u } = await admin.auth.getUser(token);
    if (!u?.user) return json({ error: "Unauthorized" }, 401);

    const body = await req.json().catch(() => ({}));
    const action = String(body?.action ?? "");
    const userId: string | null = typeof body?.user_id === "string" ? body.user_id : null;
    if (userId && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId))
      return json({ error: "Identifiant utilisateur invalide" }, 400);

    if (action === "onboarding_report_status") {
      const { data, error: stErr } = await admin
        .from("elevenlabs_settings")
        .select("onboarding_report_agent_id")
        .eq("id", true)
        .maybeSingle();
      if (stErr) {
        console.error("onboarding_report_status", stErr.message);
        return json({ error: "Configuration indisponible" }, 500);
      }
      const agentId = data?.onboarding_report_agent_id?.trim() || null;
      return json({ ok: true, agent_id: agentId, deployed: Boolean(agentId) });
    }

    if (action === "preview_onboarding_pack" || action === "read_onboarding_drive_file_preview") {
      const raw = String(body?.drive_folder_id ?? body?.onboarding_drive_folder_id ?? "").trim();
      const folderId = parseDriveFolderId(raw);
      if (!folderId) return json({ error: "drive_folder_id requis" }, 400);
      if (!(await mayUseOnboardingDriveOverride(admin, u.user.id, folderId))) {
        return json({ error: "Forbidden" }, 403);
      }
      const fileId = String(body?.drive_file_id ?? "").trim();
      try {
        if (fileId) {
          const { file } = await readOnboardingPackFilePreview(folderId, fileId);
          return json({ ok: true, edge_stamp: ONBOARDING_PREVIEW_EDGE_STAMP, drive_folder_id: folderId, file });
        }
        const pack = await listOnboardingPackFromDrive(folderId);
        return json({
          ok: true,
          edge_stamp: ONBOARDING_PREVIEW_EDGE_STAMP,
          drive_folder_id: folderId,
          ...pack,
        });
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        console.error(action, e);
        return json({ error: msg }, 422);
      }
    }

    if (action === "voice_conversation_token") {
      try {
        const agentKind = body?.agent_kind === "onboarding_report" ? "onboarding_report" : "personal_logos";
        let onboarding_drive_root_override: string | undefined;
        if (
          agentKind === "onboarding_report" &&
          typeof body?.onboarding_drive_folder_id === "string" &&
          body.onboarding_drive_folder_id.trim() &&
          (await mayUseOnboardingDriveOverride(admin, u.user.id, body.onboarding_drive_folder_id.trim()))
        ) {
          onboarding_drive_root_override = parseDriveFolderId(body.onboarding_drive_folder_id.trim()) || undefined;
        }
        const payload = await createVoiceConversationToken(admin, u.user.id, {
          agent_kind: agentKind,
          onboarding_drive_root_override,
        });
        return json(payload);
      } catch (e) {
        console.error("elevenlabs-knowledge voice_conversation_token", e);
        const mapped = mapVoiceSessionError(e);
        return json({ error: mapped.message }, mapped.status);
      }
    }

    const { data: roles, error: rolesError } = await admin
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id)
      .in("role", ["admin", "superadmin"]);
    if (u.user.is_anonymous || rolesError || !roles?.length) return json({ error: "Forbidden" }, 403);

    switch (action) {
      case "install_logos_workflow": {
        if (!userId) return json({ error: "user_id requis" }, 400);
        const { data: p, error } = await admin
          .from("profiles")
          .select("elevenlabs_agent_id, display_name")
          .eq("id", userId)
          .maybeSingle();
        if (error) throw error;
        if (!p?.elevenlabs_agent_id) return json({ error: "Cet utilisateur n'a pas d'agent ElevenLabs" }, 400);
        const agentId = p.elevenlabs_agent_id;
        const before = await elJson(`/convai/agents/${agentId}`);
        const agentKb: { type?: string; name?: string; id?: string; usage_mode?: string }[] =
          before?.conversation_config?.agent?.prompt?.knowledge_base ?? [];
        const { workflow: resolvedWorkflow, missing: missingKb } =
          resolveLogosWorkflowKnowledgeIds(logosTemplate.workflow as LogosWorkflow, agentKb);
        if (missingKb.length > 0) {
          return json(
            {
              error:
                "Documents KB absents sur l'agent — resync Drive → ElevenLabs puis réessaie install_logos_workflow.",
              missing_kb: missingKb,
            },
            400,
          );
        }
        await elJson(`/convai/agents/${agentId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            workflow: resolvedWorkflow,
            conversation_config: {
              agent: {
                first_message: logosTemplate.first_message,
                dynamic_variables: {
                  dynamic_variable_placeholders: {
                    ...before?.conversation_config?.agent?.dynamic_variables?.dynamic_variable_placeholders,
                    first_name:
                      String(p.display_name || "")
                        .trim()
                        .split(/\s+/)[0] || "toi",
                    session_mode: "open",
                    opening_prompt: "",
                    opening_path_id: "",
                    opening_path_title: "",
                    opening_first_message: "",
                    aegis_user_id: userId,
                  },
                },
              },
            },
          }),
        });
        const after = await elJson(`/convai/agents/${agentId}`);
        const expectedNodes = Object.keys(logosTemplate.workflow.nodes).sort();
        const actualNodes = Object.keys(after?.workflow?.nodes ?? {}).sort();
        if (
          JSON.stringify(expectedNodes) !== JSON.stringify(actualNodes) ||
          JSON.stringify(Object.keys(logosTemplate.workflow.edges).sort()) !==
            JSON.stringify(Object.keys(after?.workflow?.edges ?? {}).sort())
        ) {
          throw new Error("ElevenLabs : le workflow n'a pas été confirmé après installation.");
        }
        return json({ ok: true, agent_id: agentId, nodes: actualNodes, sources_pending: true });
      }
      case "create_agent": {
        if (!userId) return json({ error: "user_id requis" }, 400);
        const { data: p } = await admin
          .from("profiles")
          .select("display_name, elevenlabs_agent_id")
          .eq("id", userId)
          .maybeSingle();
        if (!p) return json({ error: "Utilisateur introuvable" }, 404);
        if (p.elevenlabs_agent_id) return json({ agent_id: p.elevenlabs_agent_id });
        const agent = await elJson(`/convai/agents/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: `AEGIS — ${p.display_name || userId}`,
            conversation_config: {
              agent: {
                language: "fr",
                first_message: "",
                prompt: {
                  prompt:
                    "Tu es l'agent personnel AEGIS de cet utilisateur. Appuie-toi uniquement sur sa base de connaissances.",
                },
              },
            },
          }),
        });
        await admin.from("profiles").update({ elevenlabs_agent_id: agent.agent_id }).eq("id", userId);
        return json({ agent_id: agent.agent_id });
      }

      case "set_user_agent": {
        if (!userId) return json({ error: "user_id requis" }, 400);
        const agentId = String(body?.agent_id ?? "").trim();
        if (!agentId) return json({ error: "ID d'agent requis" }, 400);
        const { data: p } = await admin.from("profiles").select("id").eq("id", userId).maybeSingle();
        if (!p) return json({ error: "Utilisateur introuvable" }, 404);
        await elJson(`/convai/agents/${agentId}`); // échoue si l'agent n'existe pas dans ElevenLabs
        await admin.from("profiles").update({ elevenlabs_agent_id: agentId }).eq("id", userId);
        return json({ ok: true, agent_id: agentId });
      }

      case "upload": {
        const target = body?.target === "main" ? "main" : "user";
        const docs: { name: string; text: string }[] = Array.isArray(body?.documents) ? body.documents : [];
        if (!docs.length) return json({ error: "Aucun document" }, 400);
        let agentId: string | null = null;
        if (target === "main") {
          const { data: s } = await admin
            .from("elevenlabs_settings")
            .select("main_agent_id")
            .eq("id", true)
            .maybeSingle();
          agentId = s?.main_agent_id ?? null;
          if (!agentId) return json({ error: "Agent principal non configuré" }, 400);
        } else {
          if (!userId) return json({ error: "user_id requis" }, 400);
          const { data: p } = await admin.from("profiles").select("elevenlabs_agent_id").eq("id", userId).maybeSingle();
          agentId = p?.elevenlabs_agent_id ?? null;
          if (!agentId) return json({ error: "Cet utilisateur n'a pas d'agent ElevenLabs" }, 400);
        }
        const jobId = await startJob(admin, "manual_md_upload", target === "main" ? null : userId);
        const results = [];
        for (const d of docs) {
          const name = String(d?.name ?? "")
            .trim()
            .slice(0, 200);
          const text = String(d?.text ?? "");
          if (!name || !text.trim()) {
            results.push({ file: name || "(sans nom)", status: "failed", error: "Nom ou contenu vide" });
            continue;
          }
          const r = await uploadMarkdown(admin, {
            agentId,
            userId: target === "main" ? null : userId,
            name,
            text,
            source: "manual_md",
          });
          results.push({ file: name, status: r.status, error: r.error });
        }
        await finishJob(admin, jobId, results);
        return json({ results });
      }

      case "list_agent_knowledge": {
        const agentId = await resolveTargetAgentId(admin, body, userId);
        if (!agentId) return json({ error: "Agent introuvable pour cette cible" }, 400);
        const items = await fetchLiveAgentKnowledge(agentId);
        return json({ ok: true, agent_id: agentId, items, fetched_at: new Date().toISOString() });
      }

      case "delete_kb_item": {
        const kbId = String(body?.kb_id ?? "").trim();
        if (!kbId) return json({ error: "kb_id requis" }, 400);
        const agentId = await resolveTargetAgentId(admin, body, userId);
        if (!agentId) return json({ error: "Agent introuvable pour cette cible" }, 400);
        await detachKbItem(agentId, kbId);
        await admin.from("elevenlabs_documents").delete().eq("elevenlabs_document_id", kbId);
        return json({ ok: true });
      }

      case "delete_document": {
        const docId = String(body?.document_row_id ?? "");
        const { data: row } = await admin.from("elevenlabs_documents").select("*").eq("id", docId).maybeSingle();
        if (!row) return json({ error: "Document introuvable" }, 404);
        if (row.elevenlabs_document_id) {
          await detachKbItem(row.target_agent_id, row.elevenlabs_document_id);
        }
        await admin.from("elevenlabs_documents").delete().eq("id", docId);
        return json({ ok: true });
      }

      case "set_main_agent": {
        const id = String(body?.agent_id ?? "").trim() || null;
        await admin
          .from("elevenlabs_settings")
          .upsert({ id: true, main_agent_id: id, updated_at: new Date().toISOString() });
        return json({ ok: true });
      }

      case "set_drive": {
        if (!userId) return json({ error: "user_id requis" }, 400);
        const patch: Record<string, unknown> = {};
        if ("drive_folder_id" in body) {
          const folder = String(body?.drive_folder_id ?? "").trim();
          const m = folder.match(/folders\/([a-zA-Z0-9_-]+)/);
          patch.drive_folder_id = (m?.[1] ?? folder) || null;
        }
        if ("onboarding_drive_folder_id" in body) {
          const ob = String(body?.onboarding_drive_folder_id ?? "").trim();
          const m2 = ob.match(/folders\/([a-zA-Z0-9_-]+)/);
          patch.onboarding_drive_folder_id = (m2?.[1] ?? ob) || null;
        }
        if ("enabled" in body) {
          patch.elevenlabs_sync_enabled = !!body?.enabled;
        }
        if (!Object.keys(patch).length) return json({ error: "Aucun champ Drive à mettre à jour" }, 400);
        await admin.from("profiles").update(patch).eq("id", userId);
        return json({ ok: true });
      }

      case "sync_user": {
        if (!userId) return json({ error: "user_id requis" }, 400);
        const offset = Number(body?.offset ?? 0);
        if (!Number.isSafeInteger(offset) || offset < 0)
          return json({ error: "Position de synchronisation invalide" }, 400);
        const jobId = await startJob(admin, "drive_user_sync", userId);
        try {
          const batch = await syncUser(admin, userId, offset, 5);
          await finishJob(admin, jobId, batch.results, `${batch.next_offset}/${batch.total}`);
          return json(batch);
        } catch (e) {
          const msg = e instanceof Error ? e.message : String(e);
          await finishJob(admin, jobId, [{ status: "failed", error: msg }], msg);
          return json({ error: msg }, 400);
        }
      }

      case "deploy_onboarding_report_agent": {
        const voiceId = Deno.env.get("ELEVENLABS_LOGOS_VOICE_ID")?.trim();
        if (!voiceId) {
          return json({ error: "ELEVENLABS_LOGOS_VOICE_ID manquant (secret Supabase Edge)" }, 400);
        }
        const { data: settings, error: settingsError } = await admin
          .from("elevenlabs_settings")
          .select("onboarding_report_agent_id")
          .eq("id", true)
          .maybeSingle();
        if (settingsError) throw settingsError;

        const payload = buildOnboardingReportAgentBody(voiceId);
        let agentId = settings?.onboarding_report_agent_id?.trim() || null;

        if (agentId) {
          await elJson(`/convai/agents/${encodeURIComponent(agentId)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } else {
          const created = (await elJson(`/convai/agents/create`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })) as { agent_id?: string };
          agentId = created?.agent_id ?? null;
          if (!agentId) throw new Error("ElevenLabs : création agent sans agent_id");
        }

        const { error: upsertError } = await admin.from("elevenlabs_settings").upsert({
          id: true,
          onboarding_report_agent_id: agentId,
          updated_at: new Date().toISOString(),
        });
        if (upsertError) throw upsertError;

        const summary = (await elJson(`/convai/agents/${encodeURIComponent(agentId)}`)) as Record<string, unknown>;
        const cc = summary?.conversation_config as Record<string, unknown> | undefined;
        const conv = cc?.conversation as { max_duration_seconds?: number } | undefined;
        const agentCfg = cc?.agent as
          | {
              first_message?: string;
              prompt?: { llm?: string; temperature?: number };
            }
          | undefined;

        return json({
          ok: true,
          agent_id: agentId,
          name: summary?.name ?? payload.name,
          max_duration_seconds: conv?.max_duration_seconds ?? null,
          llm: agentCfg?.prompt?.llm ?? null,
          temperature: agentCfg?.prompt?.temperature ?? null,
          first_message_preview: agentCfg?.first_message?.slice(0, 120) ?? null,
        });
      }

      case "sync_voice_usage": {
        const bounds = utcMonthUnixBounds();
        const targets: { id: string; elevenlabs_agent_id: string }[] = [];
        if (userId) {
          const { data: p, error } = await admin
            .from("profiles")
            .select("id, elevenlabs_agent_id")
            .eq("id", userId)
            .maybeSingle();
          if (error) throw error;
          if (!p?.elevenlabs_agent_id) return json({ error: "Cet utilisateur n'a pas d'agent ElevenLabs" }, 400);
          targets.push({ id: p.id, elevenlabs_agent_id: p.elevenlabs_agent_id });
        } else {
          const { data: users, error } = await admin
            .from("profiles")
            .select("id, elevenlabs_agent_id")
            .not("elevenlabs_agent_id", "is", null);
          if (error) throw error;
          for (const u of users ?? []) {
            if (u.elevenlabs_agent_id) {
              targets.push({ id: u.id, elevenlabs_agent_id: u.elevenlabs_agent_id });
            }
          }
        }
        const results = [];
        for (const t of targets) {
          try {
            results.push(await syncVoiceUsageForUser(admin, elJson, t.id, t.elevenlabs_agent_id, bounds));
          } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            results.push({
              user_id: t.id,
              agent_id: t.elevenlabs_agent_id,
              error: msg,
            });
          }
        }
        return json({ ok: true, results });
      }

      case "sync_all": {
        const { data: users } = await admin
          .from("profiles")
          .select("id, display_name")
          .eq("elevenlabs_sync_enabled", true)
          .not("drive_folder_id", "is", null)
          .not("elevenlabs_agent_id", "is", null);
        const jobId = await startJob(admin, "drive_all_users_sync", null);
        const all: { status: string }[] = [];
        const perUser: { user: string; ok: number; failed: number; skipped: number; error?: string }[] = [];
        for (const usr of users ?? []) {
          try {
            const { results: r } = await syncUser(admin, usr.id);
            all.push(...r);
            perUser.push({
              user: usr.display_name || usr.id,
              ok: r.filter((x) => x.status === "success").length,
              skipped: r.filter((x) => x.status === "skipped").length,
              failed: r.filter((x) => x.status === "failed").length,
            });
          } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            all.push({ status: "failed" });
            perUser.push({ user: usr.display_name || usr.id, ok: 0, skipped: 0, failed: 1, error: msg });
          }
        }
        await finishJob(admin, jobId, all, `${perUser.length} utilisateur(s)`);
        return json({ users: perUser });
      }

      default:
        return json({ error: "Action inconnue" }, 400);
    }
  } catch (e) {
    console.error("elevenlabs-knowledge", e);
    return json({ error: e instanceof Error ? e.message : String(e) }, 500);
  }
});
