import { useEffect, useState } from "react";
import { getLatestSubmittedSessionForUser } from "@/features/archetype-assessment/services/assessmentService";

/** True when the member has not yet submitted the core archetype assessment. */
export function useDashboardAssessmentPrompt(userId: string | undefined) {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    if (!userId) {
      setShowPrompt(false);
      return;
    }
    let alive = true;
    getLatestSubmittedSessionForUser(userId)
      .then((session) => {
        if (alive) setShowPrompt(!session);
      })
      .catch(() => {
        if (alive) setShowPrompt(false);
      });
    return () => {
      alive = false;
    };
  }, [userId]);

  return showPrompt;
}