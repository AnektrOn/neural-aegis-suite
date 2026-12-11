import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/i18n/LanguageContext";
import { NeuralCard } from "@/components/ui/neural-card";
import { Button } from "@/components/ui/button";

type InviteState = "idle" | "sending" | "sent" | "error";

/**
 * Shown to quiz guests once their results exist: the password creation link is
 * emailed automatically (once per guest, enforced server-side) and can be resent.
 */
export default function GuestAccountInviteCard() {
  const { user, isGuest } = useAuth();
  const { t, locale } = useLanguage();
  const [state, setState] = useState<InviteState>("idle");
  const [resent, setResent] = useState(false);
  const startedFor = useRef<string | null>(null);

  const send = useCallback(
    async (resend: boolean) => {
      setState("sending");
      const { data, error } = await supabase.functions.invoke("guest-account-invite", {
        body: { locale: locale === "en" ? "en" : "fr", resend },
      });
      const status = (data as { status?: string } | null)?.status;
      if (error || !status) {
        setState("error");
        return;
      }
      if (status === "not_guest" || status === "quiz_pending") {
        setState("idle");
        return;
      }
      setState("sent");
      if (resend && status === "sent") setResent(true);
    },
    [locale],
  );

  useEffect(() => {
    if (!isGuest || !user?.id || !user.email) return;
    if (startedFor.current === user.id) return;
    startedFor.current = user.id;
    void send(false);
  }, [isGuest, user?.id, user?.email, send]);

  if (!isGuest || !user?.email || state === "idle") return null;

  return (
    <NeuralCard className="p-5 space-y-3" data-export-hide data-testid="guest-account-invite">
      <div className="flex items-start gap-3">
        {state === "sending" ? (
          <Loader2 className="w-5 h-5 text-primary shrink-0 mt-0.5 animate-spin" />
        ) : (
          <MailCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        )}
        <div className="flex-1 min-w-0 space-y-1">
          <h2 className="font-serif text-lg">{t("visitor.invite.title")}</h2>
          {state === "sending" && (
            <p className="text-sm text-muted-foreground">{t("visitor.invite.sending")}</p>
          )}
          {state === "sent" && (
            <p className="text-sm text-muted-foreground">
              {t("visitor.invite.sentPrefix")}{" "}
              <span className="text-foreground font-medium break-all">{user.email}</span>.{" "}
              {t("visitor.invite.sentSuffix")}
            </p>
          )}
          {state === "error" && (
            <p className="text-sm text-destructive">{t("visitor.invite.error")}</p>
          )}
        </div>
      </div>
      {state !== "sending" && (
        <Button variant="outline" size="sm" onClick={() => void send(true)} disabled={resent}>
          {resent ? t("visitor.invite.resent") : t("visitor.invite.resend")}
        </Button>
      )}
    </NeuralCard>
  );
}
