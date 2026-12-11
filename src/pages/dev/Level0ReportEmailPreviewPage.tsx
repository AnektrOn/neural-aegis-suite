import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import AegisLogo from "@/components/AegisLogo";

const UTM = "utm_source=email&utm_medium=transactional&utm_campaign=level0_report_ready";
const LECTURE_HREF = `https://aegis.humancatalystbeacon.com/pricing?${UTM}#lecture`;
const SOLO_HREF = `https://aegis.humancatalystbeacon.com/pricing?${UTM}#solo`;
const SOLO_LOGOS_HREF = `https://aegis.humancatalystbeacon.com/pricing?${UTM}#solo-logos`;

type Locale = "fr" | "en";

const COPY = {
  fr: {
    subject: "Votre rapport archétypal AEGIS Niveau 0 est prêt, Elke (PDF joint)",
    preheader: "Elke, votre rapport archétypal Niveau 0 est prêt (PDF joint).",
    kicker: "AEGIS · Rapport Niveau 0",
    h1: "Votre rapport archétypal est prêt, Elke",
    ledeAccent: "PDF joint",
    ledeRest: "— lecture & prochaine étape",
    greeting: "Bonjour Elke,",
    p1: (
      <>
        Votre <strong className="text-[hsl(60,5%,7%)]">rapport archétypal Niveau 0</strong> (cadre
        des Archétypes Sacrés de Caroline Myss) est prêt et joint en PDF.
      </>
    ),
    p2: "À l'intérieur : une exploration structurée des trois archétypes dominants émergés de votre quiz initial — Le Guérisseur, Le Soignant et Le Souverain — ainsi que les signaux des archétypes de survie (Enfant, Prostituée, Saboteur et Victime) et des exercices d'auto-observation pratiques, à votre rythme.",
    safeguardTitle: "Note importante sur la lecture de ce rapport (garde épistémique)",
    safeguards: [
      "Instantané : ce rapport Niveau 0 repose exclusivement sur votre quiz unique passé le 11 décembre 2026 (données Tier 1). Un quiz capture une photographie contextuelle — comment vous vous perceviez ce jour-là — pas une vérité permanente ni la totalité de qui vous êtes.",
      "Pas d'extrapolation biographique : nous n'avons ni transcripts longitudinaux, ni histoire d'enfance, ni carnets de rêves. Rien dans ce rapport n'assume ni n'invente votre passé.",
      "Hypothèses ouvertes, pas de verdicts : rien ici n'est un diagnostic psychologique figé. Chaque motif du PDF est une hypothèse exploratoire à tester sur votre expérience vécue. Vous restez le seul juge souverain de ce qui résonne.",
    ],
    voice:
      "Prenez le temps de le lire. Quand vous vous sentirez prêt(e), démarrer des sessions vocales dans l'application permettra d'affiner cette carte avec bien plus de profondeur et de nuance.",
    nextTitle: "Choisissez votre prochain pas",
    nextSubtitle: "Trois chemins pour passer du diagnostic à l'action.",
    offers: [
      {
        kicker: "One-shot",
        title: "Grande Lecture d'audit LOGOS",
        price: "149 € HT — paiement unique",
        blurb: "Appel vocal 45 min pour débriefer votre dossier et arbitrer à voix haute.",
        cta: "Réserver l'audit — 149 €",
        href: LECTURE_HREF,
        recommended: false,
      },
      {
        kicker: "Autonomie",
        title: "AEGIS Solo",
        price: "35 € HT / mois",
        blurb:
          "Suite cognitive complète : journal, Deep Dive, People Board et outils dirigeants. Analyse de profil sous 4 prismes distincts — et d'autres à venir.",
        cta: "Activer AEGIS Solo",
        href: SOLO_HREF,
        recommended: false,
      },
      {
        kicker: "Complet · Recommandé",
        title: "AEGIS + LOGOS",
        price: "130 € HT / mois",
        blurb: "Tout Solo, plus l'exocortex vocal LOGOS à la demande pour chaque arbitrage critique.",
        cta: "Activer AEGIS + LOGOS",
        href: SOLO_LOGOS_HREF,
        recommended: true,
      },
    ],
    signoff: "Chaleureusement,",
    team: "L'équipe AEGIS",
    legal:
      "AEGIS est une suite cognitive d'aide à la décision. Ce contenu ne constitue pas un avis médical, juridique ou financier.",
  },
  en: {
    subject: "Your AEGIS Level 0 Archetypal Report Is Ready, Elke (PDF Attached)",
    preheader: "Elke, your Level 0 Archetypal Report is ready (PDF attached).",
    kicker: "AEGIS · Level 0 Report",
    h1: "Your archetypal report is ready, Elke",
    ledeAccent: "PDF attached",
    ledeRest: "— reading & next step",
    greeting: "Hi Elke,",
    p1: (
      <>
        Your <strong className="text-[hsl(60,5%,7%)]">Level 0 Archetypal Report</strong> (based on
        Caroline Myss&apos;s Sacred Archetypes framework) is now ready and attached as a PDF.
      </>
    ),
    p2: "Inside, you will find a structured exploration of the three dominant archetypes that emerged in your initial quiz—The Healer, The Caregiver, and The Sovereign—alongside the survival-archetype signals (Child, Prostitute, Saboteur, and Victim) and practical self-observation exercises you can test at your own pace.",
    safeguardTitle: "An important note on how to read this report (Epistemic Safeguard)",
    safeguards: [
      "Moment-in-time snapshot: This Level 0 report is built exclusively from your single quiz taken on December 11, 2026 (Tier 1 data). A quiz captures a contextual, moment-in-time photograph of how you perceived yourself on that day—not a permanent truth or the whole of who you are.",
      "No biographical extrapolation: We have no longitudinal transcripts, biographical or childhood history, or dream records, so nothing in this report assumes or invents anything about your past.",
      "Open hypotheses, not verdicts: Nothing here is a fixed psychological diagnosis. Every pattern described in the PDF is offered as an exploratory hypothesis for you to test against your own lived experience. You remain the sole sovereign judge of what resonates and what does not.",
    ],
    voice:
      "Take your time reading through it, and whenever you feel ready, starting voice sessions in the app will allow us to refine this map with much greater depth and nuance.",
    nextTitle: "Choose your next step",
    nextSubtitle: "Three paths from diagnosis to action.",
    offers: [
      {
        kicker: "One-shot",
        title: "LOGOS audit reading",
        price: "€149 excl. tax — one-time",
        blurb: "45-minute live voice call to debrief your file and arbitrate out loud.",
        cta: "Book the audit — €149",
        href: LECTURE_HREF,
        recommended: false,
      },
      {
        kicker: "Autonomy",
        title: "AEGIS Solo",
        price: "€35 excl. tax / month",
        blurb:
          "Full cognitive suite: decision journal, Deep Dive, People Board, and executive tools. Profile analysis through 4 distinct prisms—with more on the way.",
        cta: "Activate AEGIS Solo",
        href: SOLO_HREF,
        recommended: false,
      },
      {
        kicker: "Complete · Recommended",
        title: "AEGIS + LOGOS",
        price: "€130 excl. tax / month",
        blurb: "Everything in Solo, plus on-demand LOGOS voice exocortex for every critical call.",
        cta: "Activate AEGIS + LOGOS",
        href: SOLO_LOGOS_HREF,
        recommended: true,
      },
    ],
    signoff: "Warmly,",
    team: "The AEGIS Team",
    legal:
      "AEGIS is a cognitive decision-support suite. This is not medical, legal, or financial advice.",
  },
} as const;

/** Preview for level0-report-ready transactional email. */
export default function Level0ReportEmailPreviewPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const c = COPY[locale];

  return (
    <div className="min-h-screen bg-[#0e0f0c] px-4 py-10 text-foreground">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 rounded-xl border border-[#BC9746]/30 bg-[#16150f] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BC9746]">
            Preview · template level0-report-ready
          </p>
          <h1 className="mt-2 text-lg font-semibold text-white">
            Level 0 report ready — PDF + CTAs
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
          <Link to="/dev/email-preview/quiz-completion" className="text-[#BC9746] hover:underline">
            ← Quiz completion preview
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
  return (
    <article className="bg-[#f8f6f1] px-7 py-8 text-[hsl(42,8%,28%)]">
      <AegisLogo className="mb-4 h-[72px] w-[72px]" variant="black" />
      <h2 className="text-[24px] font-bold leading-snug tracking-tight text-[hsl(60,5%,7%)]">
        {c.h1}
      </h2>
      <p className="mt-2 text-sm text-[hsl(42,8%,32%)]">
        <span className="font-semibold text-[#9a7b3c]">{c.ledeAccent}</span> {c.ledeRest}
      </p>
      <p className="mt-6 text-[15px] leading-relaxed">{c.greeting}</p>
      <p className="mt-4 text-[15px] leading-relaxed">{c.p1}</p>
      <p className="mt-4 text-[15px] leading-relaxed">{c.p2}</p>

      <div className="my-6 rounded-xl border-l-[3px] border-[#BC9746] bg-[#16150f] px-5 py-4">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BC9746]">
          {c.safeguardTitle}
        </p>
        <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#b8b4aa]">
          {c.safeguards.map((line) => (
            <li key={line.slice(0, 48)}>• {line}</li>
          ))}
        </ul>
      </div>

      <p className="text-[15px] leading-relaxed">{c.voice}</p>

      <hr className="my-6 border-[#BC9746]/25" />

      <h3 className="text-lg font-bold text-[hsl(60,5%,7%)]">{c.nextTitle}</h3>
      <p className="mt-1 text-sm text-[hsl(42,8%,32%)]">{c.nextSubtitle}</p>

      <div className="mt-4 space-y-3">
        {c.offers.map((offer) => (
          <div
            key={offer.title}
            className={
              offer.recommended
                ? "rounded-xl border border-[#BC9746]/55 bg-[#f3efe4] px-4 py-4"
                : "rounded-xl border border-[#BC9746]/22 bg-[#fffdf8] px-4 py-4"
            }
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#BC9746]">
              {offer.kicker}
            </p>
            <p className="mt-1 text-[16px] font-bold text-[hsl(60,5%,7%)]">{offer.title}</p>
            <p className="mt-1 text-sm font-semibold text-[#9a7b3c]">{offer.price}</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[hsl(42,8%,32%)]">{offer.blurb}</p>
            <div className="mt-3 text-center">
              <a
                href={offer.href}
                className={
                  offer.recommended
                    ? "inline-block rounded-xl border border-[#8a6b2e] bg-[hsl(41,60%,39%)] px-5 py-3 text-sm font-semibold text-white no-underline"
                    : "inline-block rounded-xl border border-[#BC9746]/45 bg-[#16150f] px-5 py-3 text-sm font-semibold text-[#BC9746] no-underline"
                }
              >
                {offer.cta}
              </a>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-6 border-[#BC9746]/25" />

      <p className="text-sm leading-relaxed">
        {c.signoff}
        <br />
        <strong>{c.team}</strong>
        <br />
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
