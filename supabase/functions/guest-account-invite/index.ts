import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { resolveCallerRoles } from "../_shared/b2b-roles.ts";
import { isInternalRequest } from "../_shared/internalAuth.ts";
import { decideInvite, inviteEventKey, type InviteRow } from "./invite-rules.ts";

const DEFAULT_ORIGIN = "https://aegis.humancatalystbeacon.com";
const ALLOWED_ORIGINS = new Set([DEFAULT_ORIGIN, "https://neural-aegis-suite.lovable.app"]);

const BodySchema = z.object({
  user_id: z.string().uuid().optional(),
  locale: z.enum(["fr", "en"]).optional(),
  resend: z.boolean().optional(),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const admin = createClient(supabaseUrl, serviceKey);

    const parsed = BodySchema.safeParse(await req.json().catch(() => ({})));
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const { user_id: requestedId, resend = false } = parsed.data;

    // Service-role bearer or x-internal-secret (pg_net / SQL) may target a guest by user_id.
    const internal = await isInternalRequest(req, admin);
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");

    let targetId: string;
    let byOperator = false;
    let caller: { id: string; email?: string | null; is_anonymous?: boolean } | null = null;

    if (internal) {
      if (!requestedId) return json({ error: "user_id required for internal calls" }, 400);
      targetId = requestedId;
      byOperator = true;
    } else {
      if (!token) return json({ error: "Unauthorized" }, 401);
      const { data: callerData } = await admin.auth.getUser(token);
      caller = callerData?.user ?? null;
      if (!caller || caller.is_anonymous) return json({ error: "Unauthorized" }, 401);
      // Guests invite themselves; only platform operators may target another account.
      targetId = caller.id;
      if (requestedId && requestedId !== caller.id) {
        const roles = await resolveCallerRoles(admin, caller.id);
        if (!roles.isSuperAdmin) return json({ error: "Forbidden" }, 403);
        targetId = requestedId;
        byOperator = true;
      }
    }

    const { data: profile } = await admin
      .from("profiles")
      .select("account_type, preferred_language")
      .eq("id", targetId)
      .maybeSingle();
    if (profile?.account_type !== "guest") return json({ ok: true, status: "not_guest" });

    let email = caller?.email?.toLowerCase() ?? "";
    if (byOperator) {
      const { data: targetData } = await admin.auth.admin.getUserById(targetId);
      email = targetData?.user?.email?.toLowerCase() ?? "";
    }
    if (!email) return json({ ok: true, status: "not_guest" });

    if (!byOperator) {
      const { data: session } = await admin
        .from("assessment_sessions")
        .select("id")
        .eq("user_id", targetId)
        .eq("status", "submitted")
        .limit(1)
        .maybeSingle();
      if (!session) return json({ ok: true, status: "quiz_pending" });
    }

    const eventKey = inviteEventKey(targetId);
    const now = new Date();
    const claimedAt = now.toISOString();
    const { data: existing } = await admin
      .from("activity_email_deliveries")
      .select("status, created_at, sent_at")
      .eq("event_key", eventKey)
      .eq("recipient_email", email)
      .maybeSingle();

    const decision = decideInvite(existing as InviteRow | null, now, resend);
    if (decision !== "send") return json({ ok: true, status: decision, email });

    if (!existing) {
      const { error: insertError } = await admin.from("activity_email_deliveries").insert({
        event_key: eventKey,
        recipient_email: email,
        status: "sending",
        created_at: claimedAt,
      });
      if (insertError) {
        if (insertError.code === "23505") return json({ ok: true, status: "busy", email });
        throw insertError;
      }
    } else {
      // Compare-and-swap on the previous attempt so only one concurrent resend wins.
      const { data: reclaimed } = await admin
        .from("activity_email_deliveries")
        .update({ status: "sending", created_at: claimedAt, sent_at: null, error_message: null })
        .eq("event_key", eventKey)
        .eq("recipient_email", email)
        .eq("status", (existing as InviteRow).status)
        .eq("created_at", (existing as InviteRow).created_at)
        .select("status")
        .maybeSingle();
      if (!reclaimed) return json({ ok: true, status: "busy", email });
    }

    const finalize = (values: Record<string, string | null>) =>
      admin
        .from("activity_email_deliveries")
        .update(values)
        .eq("event_key", eventKey)
        .eq("recipient_email", email)
        .eq("status", "sending")
        .eq("created_at", claimedAt);

    try {
      const requestOrigin = req.headers.get("Origin") || "";
      const origin = ALLOWED_ORIGINS.has(requestOrigin) ? requestOrigin : DEFAULT_ORIGIN;
      const locale = parsed.data.locale ?? (profile?.preferred_language === "en" ? "en" : "fr");

      // The existing password-setup sender owns link creation and delivery.
      const mailResponse = await fetch(`${supabaseUrl}/functions/v1/admin-update-user`, {
        method: "POST",
        headers: { Authorization: `Bearer ${serviceKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reset_password",
          user_id: targetId,
          redirect_to: `${origin}/create-password`,
          email_type: "guest_account_setup",
          locale,
        }),
      });
      const mailResult = await mailResponse.json().catch(() => ({}));
      if (!mailResponse.ok || mailResult?.ok !== true) {
        throw new Error(
          typeof mailResult?.error === "string" ? mailResult.error : `Password link sender returned HTTP ${mailResponse.status}`,
        );
      }
      await finalize({ status: "sent", sent_at: new Date().toISOString() });
      return json({ ok: true, status: "sent", email });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Delivery failed";
      await finalize({ status: "failed", error_message: message.slice(0, 500) });
      console.error("guest account invite failed", message);
      return json({ error: "Email could not be sent" }, 502);
    }
  } catch (err) {
    console.error("guest-account-invite error", err instanceof Error ? err.message : err);
    return json({ error: "Internal error" }, 500);
  }
});
