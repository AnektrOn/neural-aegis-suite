import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/i18n/LanguageContext";
import { NeuralCard } from "@/components/ui/neural-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import {
  getLatestSubmittedSessionForUser,
  archetypeMeta,
} from "@/features/archetype-assessment/services/assessmentService";
import VisitorPostQuizOffers from "@/components/visitor/VisitorPostQuizOffers";
import GuestAccountInviteCard from "@/components/visitor/GuestAccountInviteCard";
import type { ArchetypeKey } from "@/features/archetype-assessment/domain/types";

export default function VisitorDashboard() {
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const navigate = useNavigate();
  const isFR = locale === "fr";

  const [quizDone, setQuizDone] = useState<boolean | null>(null);
  const [topArchetype, setTopArchetype] = useState<ArchetypeKey | null>(null);
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    if (!user?.id) return;

    (async () => {
      try {
        const session = await getLatestSubmittedSessionForUser(user.id);
        if (!alive) return;
        if (!session) {
          setQuizDone(false);
          return;
        }
        setQuizDone(true);
        setSubmittedAt(session.submitted_at);
        const { data: scoreRow } = await supabase
          .from("archetype_scores")
          .select("archetype_key")
          .eq("user_id", user.id)
          .eq("session_id", session.id)
          .order("rank", { ascending: true })
          .limit(1)
          .maybeSingle();
        if (scoreRow?.archetype_key) {
          setTopArchetype(scoreRow.archetype_key as ArchetypeKey);
        }
      } catch {
        if (alive) setQuizDone(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [user?.id]);

  const archetypeName = topArchetype
    ? isFR
      ? archetypeMeta(topArchetype).name_fr
      : archetypeMeta(topArchetype).name_en
    : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <header className="space-y-2 text-center sm:text-left">
        <Badge variant="outline" className="border-primary/30 text-primary uppercase tracking-widest text-[10px]">
          {t("visitor.dashboard.badge")}
        </Badge>
        <h1 className="font-display text-2xl sm:text-3xl tracking-wide text-foreground">
          {t("visitor.dashboard.title")}
        </h1>
        <p className="text-sm text-muted-foreground">{t("visitor.dashboard.subtitle")}</p>
      </header>

      <NeuralCard variant="elevated" glow="blue" className="p-5 space-y-4">
        <div className="flex items-start gap-3">
          {quizDone ? (
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          ) : (
            <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
          )}
          <div className="flex-1 min-w-0">
            <h2 className="font-serif text-lg">{t("visitor.quizStatus.title")}</h2>
            {quizDone === null ? (
              <p className="text-xs text-muted-foreground mt-1">{t("visitor.loading")}</p>
            ) : quizDone ? (
              <>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("visitor.quizStatus.done")}
                  {archetypeName && (
                    <span className="text-foreground font-medium"> — {archetypeName}</span>
                  )}
                </p>
                {submittedAt && (
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {new Date(submittedAt).toLocaleDateString(isFR ? "fr-FR" : "en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground mt-1">{t("visitor.quizStatus.pending")}</p>
            )}
          </div>
        </div>
        <Button
          className="w-full"
          onClick={() => navigate(quizDone ? "/visitor/report" : "/quiz")}
          disabled={quizDone === null}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          {quizDone ? t("visitor.viewReport") : t("visitor.startQuiz")}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </NeuralCard>

      {quizDone && <GuestAccountInviteCard />}

      <VisitorPostQuizOffers surface="dashboard" />
    </div>
  );
}
