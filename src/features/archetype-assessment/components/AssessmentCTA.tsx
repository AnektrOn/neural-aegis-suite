import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLatestSubmittedSessionForUser } from "@/features/archetype-assessment/services/assessmentService";

export function AssessmentCTA({
  suppressIfOnboarding = false,
  className = "",
}: {
  suppressIfOnboarding?: boolean;
  className?: string;
}) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [done, setDone] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    if (!user?.id) {
      setDone(false);
      return;
    }
    getLatestSubmittedSessionForUser(user.id)
      .then((session) => {
        if (alive) setDone(!!session);
      })
      .catch(() => {
        if (alive) setDone(false);
      });
    return () => {
      alive = false;
    };
  }, [user?.id]);

  if (done || suppressIfOnboarding) return null;

  return (
    <Card className={cn("p-5 backdrop-blur-3xl bg-card/40 border-border/40", className)}>
      <div className="flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-primary mt-1" />
        <div className="flex-1">
          <h3 className="font-serif text-lg">{t("assessmentCta.title")}</h3>
          <p className="text-sm text-muted-foreground mt-1">{t("assessmentCta.body")}</p>
          <div className="flex gap-2 mt-3">
            <Button asChild size="sm">
              <Link to="/onboarding/assessment">
                {t("assessmentCta.start")} <ArrowRight className="ml-1 w-3.5 h-3.5" />
              </Link>
            </Button>
            <Button asChild size="sm" variant="ghost">
              <Link to="/deep-dive">{t("deepDive.viewReport")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
