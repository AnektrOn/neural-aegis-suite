import { useState } from "react";
import { Loader2, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/i18n/LanguageContext";
import { toolsBento, toolsInput, toolsKicker, toolsTitle } from "./toolsDesign";

type Props = {
  id?: string;
  className?: string;
  template?: string;
  title?: string;
  kicker?: { fr: string; en: string };
  description?: { fr: string; en: string };
};

export function GuideEmailCaptureCard({
  id = "guide-email-gift",
  className = "",
  template = "guide-7j-arbitrages-soir",
  title,
  kicker,
  description,
}: Props) {
  const { locale } = useLanguage();
  const isFR = locale === "fr";

  const defaultTitle = isFR
    ? "Recevoir le guide gratuit — protocole 7 jours"
    : "Get the free guide — 7-day protocol";

  const kickerText = isFR
    ? (kicker?.fr ?? "Cadeau gratuit · Plan 7 jours")
    : (kicker?.en ?? "Free gift · 7-day plan");

  const descriptionText = isFR
    ? (description?.fr ??
      "Email Nomos dans la langue de l’interface : article complet + PDF condensé (8–12 pages).")
    : (description?.en ?? "Nomos email in your current UI language: full article + condensed PDF (8–12 pages).");

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setStatus("loading");
    setMessage(null);
    try {
      const { data, error } = await supabase.functions.invoke("send-transactional-guide", {
        body: {
          email: trimmed,
          firstName: firstName.trim() || undefined,
          template,
          locale,
        },
      });
      if (error) throw error;
      const payload = data as { error?: string; success?: boolean; alreadySent?: boolean };
      if (payload?.error) throw new Error(payload.error);
      setStatus("sent");
      setMessage(
        payload?.alreadySent
          ? isFR
            ? "Ce guide vous a déjà été envoyé à cette adresse (dans cette langue) — vérifiez vos spams."
            : "This guide was already sent to this address (in this language) — check spam."
          : isFR
            ? "Envoyé. Ouvrez votre boîte mail (langue : français) pour le guide et le bouton d’accès."
            : "Sent. Check your inbox (English) for the guide and access button.",
      );
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : isFR
            ? "Envoi impossible pour le moment. Réessayez plus tard."
            : "Could not send right now. Please try again later.",
      );
    }
  }

  return (
    <section
      id={id}
      className={`${toolsBento} border-2 border-[#BC9746]/45 shadow-[0_0_24px_hsl(41_60%_39%_/_0.12)] ${className}`}
      aria-labelledby="guide-email-capture-title"
    >
      <p className={toolsKicker}>
        <Mail className="mr-1.5 inline h-3.5 w-3.5 text-[#BC9746]" aria-hidden />
        {kickerText}
      </p>
      <h2 id="guide-email-capture-title" className={`${toolsTitle} mt-2 text-xl`}>
        {title ?? defaultTitle}
      </h2>
      <p className="mt-3 max-w-xl text-sm text-[#9CA3AF]">{descriptionText}</p>

      {status === "sent" ? (
        <p className="mt-6 rounded-lg border border-[#BC9746]/30 bg-[#BC9746]/10 px-4 py-3 text-sm text-[#D1D5DB]">
          {message}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
          <label className="flex min-w-[140px] flex-1 flex-col gap-1.5 text-xs text-[#9CA3AF]">
            {isFR ? "Prénom (optionnel)" : "First name (optional)"}
            <input
              type="text"
              autoComplete="given-name"
              value={firstName}
              onChange={(ev) => setFirstName(ev.target.value)}
              className={toolsInput}
              placeholder={isFR ? "Léo" : "Alex"}
            />
          </label>
          <label className="flex min-w-[200px] flex-[2] flex-col gap-1.5 text-xs text-[#9CA3AF]">
            {isFR ? "Email professionnel" : "Work email"}
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(ev) => setEmail(ev.target.value)}
              className={toolsInput}
              placeholder={isFR ? "vous@entreprise.com" : "you@company.com"}
            />
          </label>
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-solaire inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 disabled:opacity-60"
          >
            {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
            {isFR ? "Recevoir le guide gratuit" : "Get the free guide"}
          </button>
        </form>
      )}

      {status === "error" && message ? (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {message}
        </p>
      ) : null}

      <p className="mt-4 text-[11px] leading-relaxed text-[#6b7280]">
        {isFR
          ? "Un envoi par adresse et par langue. Contenu d’aide à la décision — pas un avis médical, juridique ou financier."
          : "One send per address and language. Decision-support only — not medical, legal, or financial advice."}
      </p>
    </section>
  );
}