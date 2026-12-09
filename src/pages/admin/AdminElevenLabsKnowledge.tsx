import { useCallback, useEffect, useState } from "react";
import { Bot, FileText, FolderSync, Loader2, RefreshCw, Search, Trash2, Upload, Workflow } from "lucide-react";
import { toast } from "sonner";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { LogosVoiceQuotaPanel } from "@/pages/admin/LogosVoiceQuotaPanel";
import { formatVoiceUsageLabel } from "@/features/logos/voiceSessionCost";
import { fetchVoiceUsageBudget } from "@/features/logos/voiceBudgetService";

interface UserRow {
  id: string;
  display_name: string | null;
  elevenlabs_agent_id: string | null;
  drive_folder_id: string | null;
  onboarding_drive_folder_id: string | null;
  elevenlabs_sync_enabled: boolean;
  last_synced_at: string | null;
}
interface LiveKbRow {
  id: string;
  name: string;
  type: string;
  scope: "agent_prompt" | "workflow" | "folder_tree";
  workflow_node?: string;
}
type Pending = { name: string; text: string; status: "pending" | "uploading" | "success" | "skipped" | "failed"; error?: string };

async function call(body: Record<string, unknown>) {
  const { data, error } = await supabase.functions.invoke("elevenlabs-knowledge", { body });
  if (error) {
    let msg = error.message;
    if (error instanceof FunctionsHttpError) {
      try {
        const j = await error.context.json();
        msg = j?.error ?? msg;
        if (Array.isArray(j?.missing_kb) && j.missing_kb.length) {
          msg = `${msg} — manquant : ${j.missing_kb.join(", ")}`;
        }
      } catch { /* ignore */ }
    }
    throw new Error(msg);
  }
  if (data?.error) throw new Error(data.error);
  return data;
}

const card = "rounded-2xl border border-border/20 bg-secondary/10 p-5 space-y-4";
const input = "w-full bg-secondary/20 border border-border/20 rounded-xl px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none";
const btn = "px-4 py-2 rounded-xl border border-border/30 text-xs uppercase tracking-[0.15em] text-foreground hover:bg-secondary/30 transition-colors disabled:opacity-40 inline-flex items-center gap-2";
const fmt = (d: string | null) => (d ? new Date(d).toLocaleString("fr-FR") : "—");
const STATUS_LABEL: Record<string, string> = {
  pending: "En attente", uploading: "Envoi…", success: "Réussi", skipped: "Inchangé (ignoré)", failed: "Échec",
};
const SCOPE_LABEL: Record<LiveKbRow["scope"], string> = {
  agent_prompt: "Prompt agent",
  workflow: "Nœud workflow",
  folder_tree: "Dossier Drive (EL)",
};

function UploadBox({ onUpload, disabled }: { onUpload: (docs: Pending[]) => Promise<Pending[]>; disabled: boolean }) {
  const [items, setItems] = useState<Pending[]>([]);
  const [pasteName, setPasteName] = useState("");
  const [pasteText, setPasteText] = useState("");
  const [busy, setBusy] = useState(false);

  const addFiles = async (files: FileList | null) => {
    if (!files) return;
    const next: Pending[] = [];
    for (const f of Array.from(files)) {
      if (!f.name.toLowerCase().endsWith(".md")) {
        toast.error(`${f.name} n'est pas un fichier .md`);
        continue;
      }
      next.push({ name: f.name, text: await f.text(), status: "pending" });
    }
    setItems((s) => [...s, ...next]);
  };

  const addPaste = () => {
    if (!pasteName.trim() || !pasteText.trim()) {
      toast.error("Donnez un nom au document et collez du contenu");
      return;
    }
    const name = pasteName.trim().endsWith(".md") ? pasteName.trim() : `${pasteName.trim()}.md`;
    setItems((s) => [...s, { name, text: pasteText, status: "pending" }]);
    setPasteName("");
    setPasteText("");
  };

  const send = async () => {
    setBusy(true);
    setItems((s) => s.map((i) => (i.status === "pending" || i.status === "failed" ? { ...i, status: "uploading" } : i)));
    try {
      const res = await onUpload(items.filter((i) => i.status !== "success" && i.status !== "skipped"));
      setItems((s) => s.map((i) => res.find((r) => r.name === i.name) ?? i));
    } catch (e) {
      const msg = (e as Error).message;
      toast.error(msg);
      setItems((s) => s.map((i) => (i.status === "uploading" ? { ...i, status: "failed", error: msg } : i)));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <input type="file" accept=".md,text/markdown" multiple onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
        className="text-sm text-muted-foreground file:mr-3 file:rounded-xl file:border file:border-border/30 file:bg-secondary/20 file:px-3 file:py-1.5 file:text-foreground" />
      <div className="grid gap-2">
        <input value={pasteName} onChange={(e) => setPasteName(e.target.value)} placeholder="Nom du document (si contenu collé)" className={input} />
        <textarea value={pasteText} onChange={(e) => setPasteText(e.target.value)} placeholder="Ou collez du Markdown ici…" rows={5} className={input} />
        <div><button type="button" onClick={addPaste} className={btn}>Ajouter le texte collé</button></div>
      </div>
      {items.length > 0 && (
        <ul className="space-y-1 text-sm">
          {items.map((i, idx) => (
            <li key={idx} className="flex flex-wrap items-center gap-2">
              <FileText size={13} className="text-muted-foreground" />
              <span className="text-foreground">{i.name}</span>
              <span className={i.status === "failed" ? "text-destructive" : i.status === "success" ? "text-primary" : "text-muted-foreground"}>
                {i.status === "uploading" ? <Loader2 size={12} className="inline animate-spin" /> : null} {STATUS_LABEL[i.status]}
              </span>
              {i.error && <span className="text-xs text-destructive/80 break-all">— {i.error}</span>}
              {i.status === "pending" && (
                <button type="button" className="text-xs text-muted-foreground underline" onClick={() => setItems((s) => s.filter((_, j) => j !== idx))}>retirer</button>
              )}
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={send} disabled={disabled || busy || !items.some((i) => i.status === "pending" || i.status === "failed")} className={btn}>
        {busy ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />} Envoyer vers l'agent
      </button>
    </div>
  );
}

function LiveKbList({
  items,
  fetchedAt,
  loading,
  onRefresh,
  onDelete,
}: {
  items: LiveKbRow[];
  fetchedAt: string | null;
  loading: boolean;
  onRefresh: () => void;
  onDelete: (kbId: string) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>Source : API ElevenLabs (KB réelle de l&apos;agent).</span>
        {fetchedAt ? <span>Dernière lecture : {fmt(fetchedAt)}</span> : null}
        <button type="button" className={btn} disabled={loading} onClick={onRefresh}>
          {loading ? <Loader2 size={12} className="animate-spin" /> : <RefreshCw size={12} />} Actualiser
        </button>
      </div>
      {!items.length ? (
        <p className="text-sm text-muted-foreground">Aucun document dans la KB ElevenLabs de cet agent.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="py-2 pr-3">Fichier</th>
                <th className="pr-3">ID ElevenLabs</th>
                <th className="pr-3">Type</th>
                <th className="pr-3">Rattaché via</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((d) => (
                <tr key={d.id} className="border-t border-border/10 align-top">
                  <td className="py-2 pr-3 text-foreground">{d.name}</td>
                  <td className="pr-3 font-mono text-xs text-muted-foreground break-all">{d.id}</td>
                  <td className="pr-3 text-muted-foreground">{d.type}</td>
                  <td className="pr-3 text-muted-foreground">
                    {SCOPE_LABEL[d.scope]}
                    {d.workflow_node ? ` (${d.workflow_node})` : ""}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onDelete(d.id)}
                      className="text-destructive/80 hover:text-destructive"
                      aria-label="Supprimer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        Suppression : détache le document de l&apos;agent (prompt + nœuds workflow) puis le retire de la KB ElevenLabs.
      </p>
    </div>
  );
}

export default function AdminElevenLabsKnowledge() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [liveKb, setLiveKb] = useState<LiveKbRow[]>([]);
  const [liveKbFetchedAt, setLiveKbFetchedAt] = useState<string | null>(null);
  const [liveKbLoading, setLiveKbLoading] = useState(false);
  const [mainLiveKb, setMainLiveKb] = useState<LiveKbRow[]>([]);
  const [mainLiveKbFetchedAt, setMainLiveKbFetchedAt] = useState<string | null>(null);
  const [mainLiveKbLoading, setMainLiveKbLoading] = useState(false);
  const [mainAgent, setMainAgent] = useState("");
  const [mainAgentSaved, setMainAgentSaved] = useState<string | null>(null);
  const [onboardingAgentSaved, setOnboardingAgentSaved] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [driveFolder, setDriveFolder] = useState("");
  const [onboardingDriveFolder, setOnboardingDriveFolder] = useState("");
  const [driveEnabled, setDriveEnabled] = useState(false);
  const [userAgentId, setUserAgentId] = useState("");
  const [syncResults, setSyncResults] = useState<{ file: string; status: string; error?: string }[] | null>(null);
  const [drivePreview, setDrivePreview] = useState<{
    folder_name: string | null;
    counts: { markdown: number; other: number; folders: number };
  } | null>(null);
  const [bulkResult, setBulkResult] = useState<{ user: string; ok: number; failed: number; skipped: number; error?: string }[] | null>(null);
  const [selectedVoiceBudget, setSelectedVoiceBudget] = useState<{
    used_seconds: number;
    limit_seconds: number;
    remaining_seconds: number;
  } | null>(null);

  const load = useCallback(async () => {
    const [{ data: u }, { data: s }] = await Promise.all([
      supabase
        .from("profiles")
        .select(
          "id, display_name, elevenlabs_agent_id, drive_folder_id, onboarding_drive_folder_id, elevenlabs_sync_enabled, last_synced_at",
        )
        .order("display_name")
        .limit(1000),
      supabase
        .from("elevenlabs_settings")
        .select("main_agent_id, onboarding_report_agent_id")
        .eq("id", true)
        .maybeSingle(),
    ]);
    setUsers((u ?? []) as UserRow[]);
    setMainAgentSaved(s?.main_agent_id ?? null);
    setMainAgent(s?.main_agent_id ?? "");
    setOnboardingAgentSaved(s?.onboarding_report_agent_id ?? null);
  }, []);

  const loadLiveKb = useCallback(async (target: "user" | "main", userId?: string) => {
    const setLoading = target === "main" ? setMainLiveKbLoading : setLiveKbLoading;
    const setItems = target === "main" ? setMainLiveKb : setLiveKb;
    const setFetched = target === "main" ? setMainLiveKbFetchedAt : setLiveKbFetchedAt;
    setLoading(true);
    try {
      const res = await call({
        action: "list_agent_knowledge",
        target,
        ...(target === "user" && userId ? { user_id: userId } : {}),
      });
      setItems((res?.items ?? []) as LiveKbRow[]);
      setFetched((res?.fetched_at as string) ?? new Date().toISOString());
    } catch (e) {
      setItems([]);
      setFetched(null);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const selected = users.find((u) => u.id === selectedId) ?? null;
  useEffect(() => {
    setSyncResults(null);
    setDriveFolder(selected?.drive_folder_id ?? "");
    setOnboardingDriveFolder(selected?.onboarding_drive_folder_id ?? "");
    setDriveEnabled(!!selected?.elevenlabs_sync_enabled);
    setUserAgentId(selected?.elevenlabs_agent_id ?? "");
    setSelectedVoiceBudget(null);
    setLiveKb([]);
    setLiveKbFetchedAt(null);
    if (!selected?.id || !selected.elevenlabs_agent_id) return;
    void loadLiveKb("user", selected.id).catch((e) => toast.error((e as Error).message));
    let cancelled = false;
    void fetchVoiceUsageBudget(selected.id).then((b) => {
      if (!cancelled && b) {
        setSelectedVoiceBudget({
          used_seconds: b.used_seconds,
          limit_seconds: b.limit_seconds,
          remaining_seconds: b.remaining_seconds,
        });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selected?.id, selected?.drive_folder_id, selected?.elevenlabs_sync_enabled, selected?.elevenlabs_agent_id, loadLiveKb]);

  useEffect(() => {
    if (!mainAgentSaved) {
      setMainLiveKb([]);
      setMainLiveKbFetchedAt(null);
      return;
    }
    void loadLiveKb("main").catch((e) => toast.error((e as Error).message));
  }, [mainAgentSaved, loadLiveKb]);

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase();
    return !q || (u.display_name ?? "").toLowerCase().includes(q) || u.id.includes(q);
  });

  const run = async (key: string, fn: () => Promise<void>) => {
    setBusy(key);
    try { await fn(); } catch (e) { toast.error((e as Error).message); } finally { setBusy(null); }
  };

  const upload = (target: "user" | "main") => async (items: Pending[]) => {
    const res = await call({ action: "upload", target, user_id: selected?.id, documents: items.map((i) => ({ name: i.name, text: i.text })) });
    await load();
    if (target === "main" && mainAgentSaved) await loadLiveKb("main");
    else if (target === "user" && selected?.id) await loadLiveKb("user", selected.id);
    const results = (res?.results ?? []) as { file: string; status: Pending["status"]; error?: string }[];
    const failed = results.filter((r) => r.status === "failed").length;
    if (failed) toast.error(`${failed} fichier(s) en échec`);
    else toast.success("Documents envoyés");
    return items.map((i) => {
      const r = results.find((x) => x.file === i.name);
      return r ? { ...i, status: r.status, error: r.error } : i;
    });
  };

  const delLive = (target: "user" | "main", kbId: string) => {
    if (!confirm("Supprimer ce document de la KB ElevenLabs et le détacher de l'agent ?")) return;
    run("del", async () => {
      await call({
        action: "delete_kb_item",
        target,
        kb_id: kbId,
        ...(target === "user" && selected?.id ? { user_id: selected.id } : {}),
      });
      toast.success("Document supprimé");
      if (target === "main") await loadLiveKb("main");
      else if (selected?.id) await loadLiveKb("user", selected.id);
    });
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <p className="text-neural-label mb-3 text-neural-accent/60">Administration</p>
        <h1 className="text-neural-title text-3xl text-foreground">ElevenLabs Knowledge</h1>
        <p className="mt-2 text-sm text-muted-foreground">Chaque utilisateur a son propre agent ElevenLabs. Ses documents ne sont attachés qu'à son agent.</p>
      </div>

      <LogosVoiceQuotaPanel
        searchQuery={query}
        selectedUserId={selectedId}
        onSelectUser={(id) => setSelectedId(id)}
      />

      <section className={card}>
        <h2 className="flex items-center gap-2 text-lg text-foreground">
          <Bot size={16} /> LOGOS — Onboarding Report
        </h2>
        <p className="text-sm text-muted-foreground">
          Agent global (30 min, débrief rapport stratégique). Secret Edge requis :{" "}
          <code className="text-xs">ELEVENLABS_LOGOS_VOICE_ID</code>.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-foreground break-all">
            {onboardingAgentSaved ?? "Non déployé"}
          </span>
          <button
            type="button"
            className={btn}
            disabled={busy === "onboarding-deploy"}
            onClick={() =>
              run("onboarding-deploy", async () => {
                const res = await call({ action: "deploy_onboarding_report_agent" });
                if (res?.error) throw new Error(String(res.error));
                toast.success(
                  res?.agent_id
                    ? `Onboarding Report publié (${String(res.agent_id)})`
                    : "Onboarding Report publié",
                );
                await load();
              })
            }
          >
            {busy === "onboarding-deploy" && <Loader2 size={12} className="animate-spin" />}
            Déployer / republier
          </button>
        </div>
      </section>

      {/* Main agent */}
      <section className={card}>
        <h2 className="flex items-center gap-2 text-lg text-foreground"><Bot size={16} /> Agent principal</h2>
        <div className="flex flex-wrap gap-2">
          <input value={mainAgent} onChange={(e) => setMainAgent(e.target.value)} placeholder="ID de l'agent principal ElevenLabs" className={`${input} flex-1 min-w-[240px]`} />
          <button type="button" className={btn} disabled={busy === "main"} onClick={() => run("main", async () => { await call({ action: "set_main_agent", agent_id: mainAgent }); toast.success("Agent principal enregistré"); await load(); })}>
            {busy === "main" && <Loader2 size={12} className="animate-spin" />} Enregistrer
          </button>
        </div>
        {mainAgentSaved ? (
          <>
            <p className="text-xs text-muted-foreground">Ces fichiers vont uniquement sur l'agent principal, jamais sur les agents des utilisateurs.</p>
            <UploadBox onUpload={upload("main")} disabled={false} />
            <LiveKbList
              items={mainLiveKb}
              fetchedAt={mainLiveKbFetchedAt}
              loading={mainLiveKbLoading}
              onRefresh={() => run("live-main", async () => loadLiveKb("main"))}
              onDelete={(id) => delLive("main", id)}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Enregistrez d'abord l'ID de l'agent principal.</p>
        )}
      </section>

      {/* Users */}
      <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className={card}>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un utilisateur" className={`${input} pl-9`} />
          </div>
          <ul className="max-h-[560px] overflow-y-auto space-y-1">
            {filtered.map((u) => (
                <li key={u.id}>
                  <button type="button" onClick={() => setSelectedId(u.id)}
                    className={`w-full rounded-xl px-3 py-2 text-left text-sm transition-colors ${selectedId === u.id ? "bg-primary/10 text-foreground" : "hover:bg-secondary/30 text-muted-foreground"}`}>
                    <div className="text-foreground">{u.display_name || u.id.slice(0, 8)}</div>
                    <div className="text-xs">
                      {u.elevenlabs_agent_id ? "Agent ElevenLabs lié" : "Agent non créé"}
                    </div>
                  </button>
                </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          {!selected ? (
            <div className={card}><p className="text-sm text-muted-foreground">Sélectionnez un utilisateur.</p></div>
          ) : (
            <>
              <div className={card}>
                <h2 className="text-lg text-foreground">{selected.display_name || selected.id}</h2>
                <dl className="grid gap-1 text-sm sm:grid-cols-2">
                  <dt className="text-muted-foreground">Agent ElevenLabs</dt>
                  <dd className="font-mono text-xs text-foreground break-all">{selected.elevenlabs_agent_id ?? "Non créé"}</dd>
                  <dt className="text-muted-foreground">Documents (KB live)</dt>
                  <dd className="text-foreground">{liveKbLoading ? "…" : liveKb.length}</dd>
                  <dt className="text-muted-foreground">Lecture KB</dt>
                  <dd className="text-foreground">{fmt(liveKbFetchedAt)}</dd>
                  {selected.elevenlabs_agent_id && selectedVoiceBudget ? (
                    <>
                      <dt className="text-muted-foreground">Quota vocal (mois)</dt>
                      <dd className="text-foreground font-mono text-xs tabular-nums">
                        {formatVoiceUsageLabel(selectedVoiceBudget.used_seconds)} utilisées ·{" "}
                        <span
                          className={
                            selectedVoiceBudget.remaining_seconds < 120 ? "text-destructive" : ""
                          }
                        >
                          {formatVoiceUsageLabel(selectedVoiceBudget.remaining_seconds)} restantes
                        </span>
                        {" "}
                        / {formatVoiceUsageLabel(selectedVoiceBudget.limit_seconds)}
                      </dd>
                    </>
                  ) : null}
                </dl>
                <div className="flex flex-wrap gap-2">
                  <input value={userAgentId} onChange={(e) => setUserAgentId(e.target.value)} placeholder="Ou collez ici l'ID d'un agent existant" className={`${input} flex-1 min-w-[240px]`} />
                  <button type="button" className={btn} disabled={busy === "link"} onClick={() => run("link", async () => {
                    await call({ action: "set_user_agent", user_id: selected.id, agent_id: userAgentId });
                    toast.success("Agent lié à cet utilisateur");
                    await load();
                  })}>
                    {busy === "link" && <Loader2 size={12} className="animate-spin" />} Lier cet agent
                  </button>
                </div>
                {!selected.elevenlabs_agent_id && (
                  <button type="button" className={btn} disabled={busy === "agent"} onClick={() => run("agent", async () => { await call({ action: "create_agent", user_id: selected.id }); toast.success("Agent créé"); await load(); })}>
                    {busy === "agent" ? <Loader2 size={12} className="animate-spin" /> : <Bot size={12} />} Créer l'agent ElevenLabs
                  </button>
                )}
                {selected.elevenlabs_agent_id ? (
                  <div className="pt-3 border-t border-border/20 space-y-2">
                    <p className="text-xs text-muted-foreground">
                      Applique le template <span className="font-mono">logos-workflow.json</span> (triage, prismes, tools).
                      Sync Drive d&apos;abord si l&apos;install renvoie des fichiers KB manquants.
                    </p>
                    <button
                      type="button"
                      className={btn}
                      disabled={busy === "logos-workflow"}
                      onClick={() => {
                        if (
                          !confirm(
                            "Installer le workflow LOGOS depuis le repo pour cet utilisateur ? Le graphe actuel sur ElevenLabs sera remplacé.",
                          )
                        ) {
                          return;
                        }
                        run("logos-workflow", async () => {
                          const res = await call({
                            action: "install_logos_workflow",
                            user_id: selected.id,
                          });
                          const n = Array.isArray(res?.nodes) ? res.nodes.length : null;
                          toast.success(
                            n != null
                              ? `Workflow LOGOS installé (${n} nœuds) — ${String(res.agent_id)}`
                              : "Workflow LOGOS installé",
                          );
                          if (selected.id) await loadLiveKb("user", selected.id);
                        });
                      }}
                    >
                      {busy === "logos-workflow" ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Workflow size={12} />
                      )}
                      Installer workflow LOGOS
                    </button>
                  </div>
                ) : null}
              </div>

              {selected.elevenlabs_agent_id && (
                <div className={card}>
                  <h3 className="flex items-center gap-2 text-foreground"><Upload size={14} /> Envoi manuel de Markdown</h3>
                  <p className="text-xs text-muted-foreground">Cible : {selected.display_name || selected.id} — agent <span className="font-mono">{selected.elevenlabs_agent_id}</span></p>
                  <UploadBox key={selected.id} onUpload={upload("user")} disabled={false} />
                </div>
              )}

              <div className={card}>
                <h3 className="text-foreground">Documents de l&apos;utilisateur (KB ElevenLabs)</h3>
                {selected.elevenlabs_agent_id ? (
                  <LiveKbList
                    items={liveKb}
                    fetchedAt={liveKbFetchedAt}
                    loading={liveKbLoading}
                    onRefresh={() => run("live-user", async () => loadLiveKb("user", selected.id))}
                    onDelete={(id) => delLive("user", id)}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground">Créez ou liez un agent pour voir la KB live.</p>
                )}
              </div>

              <div className={card}>
                <h3 className="flex items-center gap-2 text-foreground"><FolderSync size={14} /> Drive Sync</h3>
                <input value={driveFolder} onChange={(e) => setDriveFolder(e.target.value)} placeholder="ID ou lien Vault LOGOS (sync agent perso)" className={input} />
                <p className="text-xs text-muted-foreground">
                  Dossier Onboarding Obsidian (username) — lu au démarrage du débrief vocal, sans sync LOGOS :
                </p>
                <input
                  value={onboardingDriveFolder}
                  onChange={(e) => setOnboardingDriveFolder(e.target.value)}
                  placeholder="ID dossier user Obsidian (prioritaire pour onboarding report)"
                  className={input}
                />
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <input type="checkbox" checked={driveEnabled} onChange={(e) => setDriveEnabled(e.target.checked)} /> Synchronisation Drive activée
                </label>
                <p className="text-xs text-muted-foreground">Compte Google Drive connecté à l'app. Dernière synchro : {fmt(selected.last_synced_at)}</p>
                {drivePreview && (
                  <p className="text-xs text-muted-foreground">
                    Aperçu « {drivePreview.folder_name ?? "—"} » : {drivePreview.counts.markdown} Markdown, {drivePreview.counts.folders} sous-dossiers, {drivePreview.counts.other} autre(s) fichier(s) non synchronisé(s).
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={btn} disabled={busy === "drive"} onClick={() => run("drive", async () => {
                    await call({
                      action: "set_drive",
                      user_id: selected.id,
                      drive_folder_id: driveFolder,
                      onboarding_drive_folder_id: onboardingDriveFolder,
                      enabled: driveEnabled,
                    });
                    toast.success("Réglages Drive enregistrés");
                    await load();
                  })}>
                    Enregistrer
                  </button>
                  <Button type="button" variant="outline" className={btn} disabled={busy === "preview" || !driveFolder.trim()} onClick={() => run("preview", async () => {
                    const res = await call({ action: "preview_drive", drive_folder_id: driveFolder });
                    setDrivePreview({ folder_name: res.folder_name ?? null, counts: res.counts });
                    toast.success("Aperçu Drive chargé");
                  })}>
                    {busy === "preview" ? <Loader2 size={12} className="animate-spin" /> : <Search size={12} />} Aperçu Drive
                  </Button>
                  <Button type="button" variant="outline" className={btn} disabled={busy === "sync" || !selected.drive_folder_id || !selected.elevenlabs_agent_id} onClick={() => run("sync", async () => {
                    setSyncResults(null);
                    const r: { file: string; status: string; error?: string }[] = [];
                    let offset = 0;
                    let done = false;
                    while (!done) {
                      const res = await call({ action: "sync_user", user_id: selected.id, offset });
                      r.push(...(res?.results ?? []));
                      setSyncResults([...r]);
                      done = res?.done !== false;
                      const next = Number(res?.next_offset);
                      if (!done && (!Number.isSafeInteger(next) || next <= offset)) throw new Error("La synchronisation n'avance plus.");
                      offset = next;
                    }
                    const message = `${r.filter((x) => x.status === "success").length} envoyé(s), ${r.filter((x) => x.status === "skipped").length} inchangé(s), ${r.filter((x) => x.status === "failed").length} échec(s)`;
                    if (r.some((x) => x.status === "failed")) toast.error(message);
                    else toast.success(message);
                    await load();
                    await loadLiveKb("user", selected.id);
                  })}>
                    {busy === "sync" ? <Loader2 size={12} className="animate-spin" /> : <RefreshCw size={12} />} Synchroniser ce dossier
                  </Button>
                </div>
                {syncResults && <ul className="max-h-64 overflow-y-auto space-y-2 text-sm" aria-label="Résultats de synchronisation">
                  {syncResults.map((r, index) => <li key={index} className="break-words text-foreground">
                    {r.file} — {STATUS_LABEL[r.status] ?? r.status}
                    {r.error && <p className="text-destructive text-xs break-all">{r.error}</p>}
                  </li>)}
                </ul>}
              </div>
            </>
          )}
        </div>
      </section>

      <section className={card}>
        <h2 className="flex items-center gap-2 text-lg text-foreground"><FolderSync size={16} /> Synchronisation de tous les utilisateurs</h2>
        <p className="text-sm text-muted-foreground">
          {users.filter((u) => u.elevenlabs_sync_enabled && u.drive_folder_id && u.elevenlabs_agent_id).length} utilisateur(s) prêts (agent + dossier + synchro activée).
        </p>
        <button type="button" className={btn} disabled={busy === "bulk"} onClick={() => {
          if (!confirm("Lancer la synchronisation Drive pour tous les utilisateurs concernés ?")) return;
          run("bulk", async () => { const res = await call({ action: "sync_all" }); setBulkResult(res?.users ?? []); await load(); });
        }}>
          {busy === "bulk" ? <Loader2 size={12} className="animate-spin" /> : <RefreshCw size={12} />} Synchroniser tous les utilisateurs
        </button>
        {bulkResult && (
          <ul className="text-sm space-y-1">
            {bulkResult.length === 0 && <li className="text-muted-foreground">Aucun utilisateur à synchroniser.</li>}
            {bulkResult.map((r, i) => (
              <li key={i} className="text-foreground">
                {r.user} — {r.ok} envoyé(s), {r.skipped} inchangé(s), <span className={r.failed ? "text-destructive" : ""}>{r.failed} échec(s)</span>
                {r.error && <span className="text-xs text-destructive/80"> — {r.error}</span>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
