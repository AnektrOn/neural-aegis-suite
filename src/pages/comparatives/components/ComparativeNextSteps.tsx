import { Link } from "react-router-dom";
import { comparativePanel } from "../comparativeDesign";
import type { ComparativeLocale } from "../types";

type Props = {
  locale: ComparativeLocale;
  toolHref?: string;
  toolLabel?: string;
};

export function ComparativeNextSteps({ locale, toolHref, toolLabel }: Props) {
  const isFR = locale === "fr";
  const steps = [
    {
      n: 1,
      title: isFR ? "Audit décisionnel gratuit" : "Free decision audit",
      body: isFR
        ? "30 questions sur la personne qui arbitre — ~5 min, confidentiel."
        : "30 questions on the decision-maker — ~5 min, confidential.",
      href: "/quiz",
      cta: isFR ? "Lancer l'audit" : "Start audit",
    },
    toolHref && toolLabel
      ? {
          n: 2,
          title: isFR ? "Calculateur lié" : "Related calculator",
          body: isFR
            ? "Chiffrez le risque ou le coût avant de trancher."
            : "Quantify risk or cost before you commit.",
          href: toolHref,
          cta: toolLabel,
        }
      : null,
    {
      n: toolHref ? 3 : 2,
      title: isFR ? "Tarifs Solo & LOGOS" : "Solo & LOGOS pricing",
      body: isFR
        ? "Voir les forfaits et la disponibilité LOGOS."
        : "See plans and LOGOS availability.",
      href: "/pricing",
      cta: isFR ? "Voir les tarifs" : "View pricing",
    },
  ].filter(Boolean) as Array<{
    n: number;
    title: string;
    body: string;
    href: string;
    cta: string;
  }>;

  return (
    <section className={comparativePanel} aria-labelledby="comparative-next-steps">
      <h2 id="comparative-next-steps" className="text-lg font-semibold text-white">
        {isFR ? "Prochaines étapes" : "Next steps"}
      </h2>
      <ol className="mt-6 space-y-5">
        {steps.map((step) => (
          <li key={step.n} className="flex gap-4 border-b border-white/8 pb-5 last:border-0 last:pb-0">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#BC9746]/35 bg-[#BC9746]/10 font-mono text-xs text-[#BC9746]"
              aria-hidden
            >
              {step.n}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-white">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">{step.body}</p>
              <Link
                to={step.href}
                className="mt-2 inline-block text-sm font-medium text-[#BC9746] underline-offset-2 hover:underline"
              >
                {step.cta}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}