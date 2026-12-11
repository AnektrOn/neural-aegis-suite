import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/translations";
import { fetchPulseDeck } from "@/features/aegis-pulse/services/pulseService";
import type { BioExecutivePulseCardTile } from "@/features/bio-executive-dashboard/types";

export function useDashboardPulsePreview(locale: Locale, userId: string | undefined) {
  const [pulseCard, setPulseCard] = useState<BioExecutivePulseCardTile | null>(null);

  useEffect(() => {
    if (!userId) {
      setPulseCard(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      const result = await fetchPulseDeck(locale, 24);
      if (cancelled || !result.ok || result.cards.length === 0) {
        if (!cancelled) setPulseCard(null);
        return;
      }
      const unswiped = result.cards.filter((c) => !c.swipedAt);
      const pool = unswiped.length > 0 ? unswiped : result.cards;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (cancelled) return;
      setPulseCard({
        id: pick.id,
        title: pick.title,
        isNew: !pick.swipedAt,
        addedLabel: pick.timeLabel || pick.principleName,
        principleCode: pick.principleCode,
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [locale, userId]);

  return pulseCard;
}