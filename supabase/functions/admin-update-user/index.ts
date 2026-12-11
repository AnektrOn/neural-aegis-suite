import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import type StripeNS from "npm:stripe@17";
import { isInternalRequest } from "../_shared/internalAuth.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "No authorization header" }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;

    const callerClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user: authedCaller } } = await callerClient.auth.getUser();
    const adminClient = createClient(supabaseUrl, serviceKey);
    // Service-to-service calls (guest account invite) may only send the password-setup email.
    const internalCall = !authedCaller && (await isInternalRequest(req, adminClient));
    if (!authedCaller && !internalCall) return json({ error: "Unauthorized" }, 401);
    const caller = authedCaller ?? ({ id: "" } as NonNullable<typeof authedCaller>);

    const body = await req.json().catch(() => ({}));
    const action = body.action ?? "update";
    if (internalCall && action !== "reset_password") return json({ error: "Forbidden" }, 403);
    let userId: string | undefined = body.user_id;

    const { resolveCallerRoles } = await import("../_shared/b2b-roles.ts");
    const roles = internalCall ? null : await resolveCallerRoles(adminClient, caller.id);
    const isAdmin = internalCall || !!roles?.isPlatformOperator;
    const isSuperAdmin = internalCall || !!roles?.isSuperAdmin;

    // Self-delete: any authenticated user may delete their own account (no admin role).
    if (action === "self_delete") {
      userId = caller.id;
      const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
      const { data: subs } = await adminClient
        .from("subscriptions")
        .select("id, paddle_subscription_id, status")
        .eq("user_id", userId);

      const cancelResults: Array<{ id: string; mode: string; error?: string }> = [];
      for (const sub of subs ?? []) {
        const status = sub.status as string | null;
        if (!status || !["active", "trialing", "past_due"].includes(status)) continue;
        const stripeId = sub.paddle_subscription_id as string | null;
        if (stripeKey && stripeId?.startsWith("sub_")) {
          try {
            const Stripe = (await import("npm:stripe@17")).default;
            // stripe@17 only types its own latest API version; the account runs Basil.
            const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" as unknown as StripeNS.StripeConfig["apiVersion"] });
            await stripe.subscriptions.cancel(stripeId);
            await adminClient
              .from("subscriptions")
              .update({ status: "canceled", updated_at: new Date().toISOString() })
              .eq("id", sub.id);
            cancelResults.push({ id: sub.id, mode: "stripe_cancel" });
          } catch (e) {
            cancelResults.push({
              id: sub.id,
              mode: "stripe_error",
              error: e instanceof Error ? e.message : String(e),
            });
          }
        } else {
          await adminClient
            .from("subscriptions")
            .update({ status: "canceled", updated_at: new Date().toISOString() })
            .eq("id", sub.id);
          cancelResults.push({ id: sub.id, mode: "db_only" });
        }
      }

      await adminClient.from("admin_audit_log").insert({
        actor_id: caller.id,
        action: "self_delete_user",
        target_user_id: userId,
        meta: { cancelResults },
      });

      const { error } = await adminClient.auth.admin.deleteUser(userId);
      if (error) return json({ error: error.message, cancelResults }, 400);
      return json({ ok: true, deleted: userId, cancelResults });
    }

    if (!isAdmin) return json({ error: "Admin access required" }, 403);

    // Destructive / credential actions: superadmin only
    if ((action === "delete" || action === "reset_password" || action === "update") && !isSuperAdmin) {
      return json({ error: "Superadmin access required" }, 403);
    }

    // Resolve by email when no user_id is supplied
    if (
      !userId &&
      (action === "delete" || action === "get" || action === "reset_password") &&
      typeof body.email === "string" && body.email.trim()
    ) {
      const target = body.email.trim().toLowerCase();
      let page = 1;
      while (page <= 20 && !userId) {
        const { data: list, error: listErr } = await adminClient.auth.admin.listUsers({ page, perPage: 200 });
        if (listErr) return json({ error: listErr.message }, 400);
        const found = list.users.find((u) => (u.email ?? "").toLowerCase() === target);
        if (found) userId = found.id;
        if (list.users.length < 200) break;
        page++;
      }
      if (!userId) return json({ error: `User not found: ${body.email}` }, 404);
    }

    if (!userId) return json({ error: "user_id is required" }, 400);

    // Company administrators may only act on members of their own companies.
    if (!isSuperAdmin) {
      const { assertCanActOnUser } = await import("../_shared/b2b-roles.ts");
      const scope = await assertCanActOnUser(adminClient, caller.id, userId);
      if (!scope.ok) return json({ error: scope.error }, scope.status);
    }

    // Send a branded "create your password" email with a direct set-password link.
    if (action === "reset_password") {
      const { data: target, error: getErr } = await adminClient.auth.admin.getUserById(userId);
      if (getErr) return json({ error: getErr.message }, 400);
      const targetEmail = target.user?.email;
      if (!targetEmail) return json({ error: "This account has no email address" }, 400);

      const DEFAULT_REDIRECT = "https://aegis.humancatalystbeacon.com/create-password";
      const ALLOWED_REDIRECT_ORIGINS = new Set([
        "https://aegis.humancatalystbeacon.com",
        "https://neural-aegis-suite.lovable.app",
      ]);
      let redirectTo = DEFAULT_REDIRECT;
      if (typeof body.redirect_to === "string") {
        try {
          const u = new URL(body.redirect_to);
          if (ALLOWED_REDIRECT_ORIGINS.has(u.origin)) redirectTo = u.toString();
        } catch { /* keep default */ }
      }

      const { data: linkData, error: linkErr } = await adminClient.auth.admin.generateLink({
        type: "recovery",
        email: targetEmail,
        options: { redirectTo },
      });
      if (linkErr) return json({ error: linkErr.message }, 400);

      const hashedToken = linkData?.properties?.hashed_token;
      if (!hashedToken) return json({ error: "Could not generate the password link" }, 400);

      const setPasswordUrl = `${redirectTo}${redirectTo.includes("?") ? "&" : "?"}token_hash=${encodeURIComponent(hashedToken)}&type=recovery`;

      const displayName =
        (target.user?.user_metadata?.display_name as string | undefined) || targetEmail;

      const mailResponse = await fetch(`${supabaseUrl}/functions/v1/send-email-notification`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: internalCall && body.email_type === "guest_account_setup" ? "guest_account_setup" : "password_setup",
          user_id: userId,
          data: { link: setPasswordUrl, display_name: displayName, locale: body.locale === "en" ? "en" : "fr" },
        }),
      });
      const mailResult = await mailResponse.json().catch(() => ({}));
      if (!mailResponse.ok || mailResult?.error) {
        const message = typeof mailResult?.error === "string"
          ? mailResult.error
          : `Email service returned HTTP ${mailResponse.status}`;
        return json({ error: message }, 502);
      }
      if (mailResult?.delivery?.sent !== true) {
        return json({ error: "Email transport unavailable" }, 502);
      }

      return json({ ok: true, sent_to: targetEmail, redirect_to: redirectTo });
    }

    if (action === "pause" || action === "unpause" || action === "pause_status") {
      if (action === "pause_status") {
        const { data } = await adminClient.from("account_pauses").select("*").eq("user_id", userId).maybeSingle();
        return json({ paused: !!data, pause: data });
      }
      if (userId === caller.id) return json({ error: "Cannot pause yourself" }, 400);
      if (action === "pause") {
        const reason = typeof body.reason === "string" ? body.reason.slice(0, 500) : null;
        const { error } = await adminClient.from("account_pauses").upsert({
          user_id: userId, reason, paused_by: caller.id, paused_at: new Date().toISOString(),
        });
        if (error) return json({ error: error.message }, 400);
      } else {
        const { error } = await adminClient.from("account_pauses").delete().eq("user_id", userId);
        if (error) return json({ error: error.message }, 400);
      }
      await adminClient.from("admin_audit_log").insert({
        actor_id: caller.id, action: `${action}_user`, target_user_id: userId, meta: {},
      });
      return json({ ok: true, paused: action === "pause" });
    }

    if (action === "delete") {
      if (userId === caller.id) return json({ error: "Cannot delete yourself" }, 400);

      // Cancel active Stripe subscriptions before deleting the auth user
      const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
      const { data: subs } = await adminClient
        .from("subscriptions")
        .select("id, paddle_subscription_id, status")
        .eq("user_id", userId);

      const cancelResults: Array<{ id: string; mode: string; error?: string }> = [];
      for (const sub of subs ?? []) {
        const status = sub.status as string | null;
        if (!status || !["active", "trialing", "past_due"].includes(status)) continue;
        const stripeId = sub.paddle_subscription_id as string | null;
        if (stripeKey && stripeId?.startsWith("sub_")) {
          try {
            const Stripe = (await import("npm:stripe@17")).default;
            // stripe@17 only types its own latest API version; the account runs Basil.
            const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" as unknown as StripeNS.StripeConfig["apiVersion"] });
            await stripe.subscriptions.cancel(stripeId);
            await adminClient
              .from("subscriptions")
              .update({ status: "canceled", updated_at: new Date().toISOString() })
              .eq("id", sub.id);
            cancelResults.push({ id: sub.id, mode: "stripe_cancel" });
          } catch (e) {
            cancelResults.push({
              id: sub.id,
              mode: "stripe_error",
              error: e instanceof Error ? e.message : String(e),
            });
          }
        } else {
          await adminClient
            .from("subscriptions")
            .update({ status: "canceled", updated_at: new Date().toISOString() })
            .eq("id", sub.id);
          cancelResults.push({ id: sub.id, mode: "db_only" });
        }
      }

      await adminClient.from("admin_audit_log").insert({
        actor_id: caller.id,
        action: "delete_user",
        target_user_id: userId,
        meta: { cancelResults },
      });

      const { error } = await adminClient.auth.admin.deleteUser(userId);
      if (error) return json({ error: error.message, cancelResults }, 400);
      return json({ ok: true, deleted: userId, cancelResults });
    }

    if (action === "get") {
      const { data, error } = await adminClient.auth.admin.getUserById(userId);
      if (error) return json({ error: error.message }, 400);
      return json({
        user: {
          id: data.user?.id,
          email: data.user?.email,
          last_sign_in_at: data.user?.last_sign_in_at,
        },
      });
    }

    const password: string | undefined = body.password?.trim() || undefined;
    const email: string | undefined = body.email?.trim() || undefined;

    if (!password && !email) return json({ error: "Nothing to update" }, 400);
    if (password && password.length < 8) {
      return json({ error: "Password must be at least 8 characters" }, 400);
    }

    const { data, error } = await adminClient.auth.admin.updateUserById(userId, {
      ...(password ? { password } : {}),
      ...(email ? { email, email_confirm: true } : {}),
    });
    if (error) return json({ error: error.message }, 400);

    return json({ ok: true, user: { id: data.user?.id, email: data.user?.email } });
  } catch (err: unknown) {
    return json({ error: err instanceof Error ? err.message : String(err) }, 500);
  }
});
