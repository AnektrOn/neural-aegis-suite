import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import AegisLogo from "@/components/AegisLogo";

const DASHBOARD_URL =
  "https://aegis.humancatalystbeacon.com/dashboard?utm_source=email&utm_medium=transactional&utm_campaign=quiz_completion_welcome";

type Locale = "fr" | "en";

const ARCHETYPES = {
  fr: [
    {
      name: "Le Guérisseur",
      blurb: "présence thérapeutique, compassion lucide et capacité d'intégration.",
    },
    {
      name: "Le Soignant",
      blurb: "empathie, écoute attentive et générosité relationnelle.",
    },
    {
      name: "Le Souverain",
      blurb: "vision, clarté de décision et sens des responsabilités.",
    },
  ],
  en: [
    {
      name: "The Healer",
      blurb: "therapeutic presence, lucid compassion, and integrative capacity.",
    },
    {
      name: "The Caregiver",
      blurb: "empathy, attentive listening, and relational generosity.",
    },
    {
      name: "The Sovereign",
      blurb: "vision, decision clarity, and a sense of responsibility.",
    },
  ],
} as const;

const COPY = {
  fr: {
    subject: "AEGIS — Bienvenue, Elke. Votre rapport est en cours de création",
    preheader: "Elke, votre évaluation est enregistrée — rapport en cours de création.",
    kicker: "AEGIS · Architecture de souveraineté",
    h1: "Bienvenue, Elke",
    ledeAccent: "Évaluation enregistrée",
    ledeRest: "rapport en préparation",
    greeting: "Bonjour Elke,",
    p1Before: "Nous sommes ravis de vous accueillir dans votre espace personnel ",
    p1After:
      ". Votre première évaluation archétypale a bien été enregistrée et intégrée.",
    statusLabel: "Statut de votre analyse",
    statusTitle: "Votre rapport personnalisé est actuellement en cours de création.",
    statusBody:
      "Nos prismes d'analyse élaborent en ce moment votre cartographie complète à partir de vos réponses initiales. Vous recevrez une notification dès qu'il sera prêt à être consulté.",
    photoLead:
      "À titre de première photographie — momentanée et exploratoire — votre questionnaire met déjà en lumière trois dynamiques archétypales dominantes :",
    nuance:
      "Ce premier quiz constitue un point de départ vivant : il ne vous enferme dans aucune case, mais ouvre des pistes d'observation que votre prochain rapport viendra structurer avec nuance (entre vos ressources lumineuses et vos zones de vigilance).",
    deepDiveBefore:
      "D'ici là, vous n'avez rien à faire de particulier. Si vous le souhaitez, vous pourrez également compléter par la suite le ",
    deepDiveAfter:
      " (70 questions) dans l'application pour affiner encore davantage votre profil.",
    cta: "Ouvrir mon espace AEGIS",
    signoff: "À très vite pour la découverte de votre rapport, Elke.",
    footer:
      "L'équipe AEGIS · Cet e-mail a été préparé suite à votre inscription du 11 décembre 2026.",
    legal:
      "AEGIS est une suite cognitive d'aide à la décision. Ce contenu ne constitue pas un avis médical, juridique ou financier.",
  },
  en: {
    subject: "AEGIS — Welcome, Elke. Your report is being prepared",
    preheader: "Elke, your assessment is saved — your report is being prepared.",
    kicker: "AEGIS · Sovereignty architecture",
    h1: "Welcome, Elke",
    ledeAccent: "Assessment recorded",
    ledeRest: "report in preparation",
    greeting: "Hello Elke,",
    p1Before: "We're glad to welcome you into your personal ",
    p1After: " space. Your first archetypal assessment has been recorded and integrated.",
    statusLabel: "Analysis status",
    statusTitle: "Your personalized report is currently being created.",
    statusBody:
      "Our analysis prisms are building your full cartography from your initial answers. You'll receive a notification as soon as it's ready to view.",
    photoLead:
      "As a first — provisional and exploratory — snapshot, your questionnaire already highlights three dominant archetypal dynamics:",
    nuance:
      "This first quiz is a living starting point: it doesn't lock you into a box, but opens observation trails that your upcoming report will structure with nuance (between luminous resources and vigilance zones).",
    deepDiveBefore:
      "Until then, there's nothing particular you need to do. If you wish, you can later complete the ",
    deepDiveAfter: " (70 questions) in the app to refine your profile further.",
    cta: "Open my AEGIS space",
    signoff: "See you soon for the discovery of your report, Elke.",
    footer: "The AEGIS team · This email follows your signup of December 11, 2026.",
    legal:
      "AEGIS is a cognitive decision-support suite. This is not medical, legal, or financial advice.",
  },
} as const;

/**
 * In-browser preview of the post-quiz welcome email (FR / EN).
 * Mirrors supabase/functions/_shared/transactional-email-templates/quiz-completion-welcome.tsx
 */
export default function QuizCompletionEmailPreviewPage() {
  const [locale, setLocale] = useState<Locale>("fr");
  const c = COPY[locale];

  return (
    <div className="min-h-screen bg-[#0e0f0c] px-4 py-10 text-foreground">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 rounded-xl border border-[#BC9746]/30 bg-[#16150f] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
            Preview · template quiz-completion-welcome
          </p>
          <h1 className="mt-2 text-lg font-semibold text-white">
            Post-quiz email — welcome + report pending
          </h1>

          <div className="mt-4 flex gap-2">
            {(["fr", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
                className={
                  locale === lang
                    ? "rounded-lg border border-[#BC9746] bg-[#BC9746]/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#BC9746]"
                    : "rounded-lg border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] hover:border-[#BC9746]/40 hover:text-[#BC9746]"
                }
              >
                {lang}
              </button>
            ))}
          </div>

          <dl className="mt-4 grid gap-2 text-sm text-[#9CA3AF]">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#BC9746]">
                Subject
              </dt>
              <dd className="mt-1 text-white">{c.subject}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#BC9746]">
                Preheader
              </dt>
              <dd className="mt-1">{c.preheader}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-[#6b7280]">
            React Email template:{" "}
            <code className="text-[#BC9746]">quiz-completion-welcome</code>. Pass{" "}
            <code className="text-[#BC9746]">locale: &quot;en&quot;</code> or{" "}
            <code className="text-[#BC9746]">&quot;fr&quot;</code>.
          </p>
        </header>

        <InboxChrome subject={c.subject} preheader={c.preheader}>
          <div className="overflow-hidden rounded-b-2xl border border-t-0 border-[#BC9746]/35">
            <div className="border-b border-[#BC9746]/25 bg-[#16150f] px-6 py-2.5 text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
                {c.kicker}
              </span>
            </div>
            <EmailCardBody locale={locale} />
          </div>
          <p className="mt-4 px-2 text-center text-[11px] leading-relaxed text-[#6b7280]">
            {c.legal}
          </p>
        </InboxChrome>

        <footer className="mt-8 text-center text-xs text-[#6b7280]">
          <Link to="/dev/email-preview/guide-7j-arbitrages" className="text-[#BC9746] hover:underline">
            ← Other email previews
          </Link>
        </footer>
      </div>
    </div>
  );
}

function InboxChrome({
  children,
  subject,
  preheader,
}: {
  children: ReactNode;
  subject: string;
  preheader: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl">
      <div className="rounded-t-xl border border-b-0 border-[#BC9746]/35 bg-[#1a1914] px-4 py-3">
        <p className="truncate text-sm font-medium text-white">{subject}</p>
        <p className="mt-1 truncate text-xs text-[#9CA3AF]">{preheader}</p>
        <p className="mt-2 text-[11px] text-[#6b7280]">
          From: Protocol Nomos &lt;contact@protocolenomos.com&gt;
        </p>
      </div>
      {children}
    </div>
  );
}

function EmailCardBody({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const archetypes = ARCHETYPES[locale];

  return (
    <article className="bg-[#f8f6f1] px-7 py-8 text-[hsl(42,8%,28%)]">
      <AegisLogo className="mb-4 h-[72px] w-[72px]" variant="black" />
      <h2 className="text-[26px] font-bold leading-snug tracking-tight text-[hsl(60,5%,7%)]">
        {c.h1}
      </h2>
      <p className="mt-2 text-sm text-[hsl(42,8%,32%)]">
        <span className="font-semibold text-[#9a7b3c]">{c.ledeAccent}</span>
        {" · "}
        {c.ledeRest}
      </p>

      <p className="mt-6 text-[15px] leading-relaxed">{c.greeting}</p>
      <p className="mt-4 text-[15px] leading-relaxed">
        {c.p1Before}
        <strong className="text-[hsl(60,5%,7%)]">AEGIS</strong>
        {c.p1After}
      </p>

      <div className="my-6 rounded-xl border-l-[3px] border-[#BC9746] bg-[#16150f] px-5 py-4">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BC9746]">
          {c.statusLabel}
        </p>
        <p className="mt-2 text-[15px] font-semibold leading-snug text-[#f5f3ee]">{c.statusTitle}</p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#b8b4aa]">{c.statusBody}</p>
      </div>

      <p className="text-[15px] leading-relaxed">{c.photoLead}</p>

      <div className="mt-4 space-y-2.5">
        {archetypes.map((a, i) => (
          <div
            key={a.name}
            className="rounded-[10px] border border-[#BC9746]/22 bg-[#fffdf8] px-4 py-3.5"
          >
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#BC9746]">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[15px] font-bold text-[#9a7b3c]">{a.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-[hsl(42,8%,32%)]">— {a.blurb}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 text-[15px] leading-relaxed">{c.nuance}</p>
      <p className="mt-4 text-[15px] leading-relaxed">
        {c.deepDiveBefore}
        <em>Deep Dive</em>
        {c.deepDiveAfter}
      </p>

      <div className="mt-8 text-center">
        <a
          href={DASHBOARD_URL}
          className="inline-block rounded-xl border border-[#8a6b2e] bg-[hsl(41,60%,39%)] px-7 py-3.5 text-[15px] font-semibold text-white no-underline shadow-md transition hover:brightness-110"
        >
          {c.cta}
        </a>
      </div>

      <hr className="my-6 border-[#BC9746]/25" />

      <p className="text-center text-sm font-medium text-[#9a7b3c]">{c.signoff}</p>
      <p className="mt-2 text-center text-xs text-[#6f6c66]">{c.footer}</p>
      <p className="mt-2 text-center text-sm">
        <a
          href="https://aegis.humancatalystbeacon.com"
          className="text-[hsl(41,60%,32%)] no-underline"
        >
          aegis.humancatalystbeacon.com
        </a>
      </p>
    </article>
  );
}
