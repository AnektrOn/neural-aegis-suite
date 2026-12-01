import { Link } from "react-router-dom";
import { Check, Mic, PhoneCall, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NeuralCard } from "@/components/ui/neural-card";
import { cn } from "@/lib/utils";

type OfferId = "lecture" | "solo" | "soloLogos";

const OFFER_ORDER: OfferId[] = ["lecture", "solo", "soloLogos"];

const OFFER_HREFS: Record<OfferId, string> = {
  lecture: "/pricing#lecture",
  solo: "/pricing#solo",
  soloLogos: "/pricing#solo-logos",
};

type Props = {
  /** Use NeuralCard on dashboard; glass Card on report. */
  surface?: "report" | "dashboard";
  showDeepDiveLink?: boolean;
  className?: string;
};

function bulletKeys(id: OfferId): TranslationKey[] {
  return [
    `visitor.postQuizOffers.${id}.b1`,
    `visitor.postQuizOffers.${id}.b2`,
    `visitor.postQuizOffers.${id}.b3`,
    `visitor.postQuizOffers.${id}.b4`,
  ] as TranslationKey[];
}

function OfferIcon({ id }: { id: OfferId }) {
  if (id === "lecture") return <PhoneCall className="h-4 w-4 text-primary shrink-0" aria-hidden />;
  if (id === "soloLogos") return <Mic className="h-4 w-4 text-primary shrink-0" aria-hidden />;
  return <Sparkles className="h-4 w-4 text-primary shrink-0" aria-hidden />;
}

export default function VisitorPostQuizOffers({
  surface = "report",
  showDeepDiveLink = false,
  className,
}: Props) {
  const { t } = useLanguage();

  const cardClassName = (featured: boolean) =>
    cn(
      "flex flex-col gap-4 p-5 sm:p-6 h-full",
      surface === "report" && "backdrop-blur-3xl bg-card/40 border border-border/60",
      featured && "border-primary/40 shadow-[0_0_32px_hsl(var(--primary)/0.12)] ring-1 ring-primary/25",
    );

  const renderOfferCard = (id: OfferId) => {
    const featured = id === "soloLogos";
    const kicker = t(`visitor.postQuizOffers.${id}.kicker` as TranslationKey);
    const title = t(`visitor.postQuizOffers.${id}.title` as TranslationKey);
    const price = t(`visitor.postQuizOffers.${id}.price` as TranslationKey);
    const cta = t(`visitor.postQuizOffers.${id}.cta` as TranslationKey);

    const inner = (
      <>
        <div className="flex items-start justify-between gap-2">
          <Badge variant="outline" className="text-[10px] uppercase tracking-widest border-primary/30 text-primary">
            {kicker}
          </Badge>
          {featured ? (
            <Badge className="text-[10px] uppercase tracking-widest bg-primary/15 text-primary border border-primary/35">
              {t("visitor.postQuizOffers.soloLogos.recommended")}
            </Badge>
          ) : null}
        </div>

        <div className="space-y-1">
          <h3 className="font-serif text-lg text-foreground flex items-center gap-2">
            <OfferIcon id={id} />
            {title}
          </h3>
          <p className="font-display text-xl text-foreground tracking-tight">{price}</p>
        </div>

        <ul className="space-y-2 text-sm text-muted-foreground flex-1">
          {bulletKeys(id).map((key) => (
            <li key={key} className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span>{t(key)}</span>
            </li>
          ))}
        </ul>

        <Button className="w-full min-h-[44px]" variant={featured ? "default" : "outline"} asChild>
          <Link to={OFFER_HREFS[id]}>{cta}</Link>
        </Button>
      </>
    );

    if (surface === "dashboard") {
      return (
        <NeuralCard
          key={id}
          variant={featured ? "elevated" : "default"}
          glow={featured ? "warm" : undefined}
          className={cardClassName(featured)}
        >
          {inner}
        </NeuralCard>
      );
    }

    return (
      <Card key={id} className={cardClassName(featured)}>
        {inner}
      </Card>
    );
  };

  return (
    <section className={cn("space-y-6", className)} aria-labelledby="visitor-post-quiz-offers-title">
      <div className="space-y-2 text-center sm:text-left">
        <h2
          id="visitor-post-quiz-offers-title"
          className="font-display text-xl tracking-[0.12em] uppercase text-foreground"
        >
          {t("visitor.postQuizOffers.sectionTitle")}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{t("visitor.postQuizOffers.sectionSubtitle")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{OFFER_ORDER.map(renderOfferCard)}</div>

      <p className="text-center">
        <Link
          to="/auth?upgrade=1&redirect=%2Fvisitor%2Freport"
          className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          {t("visitor.postQuizOffers.createAccountLink")}
        </Link>
      </p>

      {showDeepDiveLink ? (
        <p className="text-center pt-1">
          <Link
            to="/deep-dive"
            className="text-[11px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            {t("visitor.report.deepDiveLink")}
          </Link>
        </p>
      ) : null}
    </section>
  );
}