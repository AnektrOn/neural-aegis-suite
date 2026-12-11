import { Settings2, User } from "lucide-react";
import { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { MemberMobileSnapFeed, MemberMobileSnapSection } from "@/layouts/MemberMobileSnap";
import { PersonaStatsSection } from "./PersonaStatsSection";
import { PersonaLinkRow, PersonaTriadStrip, getPersonaContent, type PersonaViewProps } from "./personaParts";
import { scrollMemberMainToTop } from "@/layouts/useMemberMainScroll";
import { Houses72PersonaCTA } from "@/features/houses72/components/Houses72PersonaCTA";

function formatMemberLabel(raw: string | null): string | null {
  if (!raw?.trim()) return null;
  const s = raw.trim();
  if (!s.includes("@")) return s;
  const local = s.split("@")[0] ?? s;
  return local.replace(/[._-]+/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Mobile Persona snap — contenu figé :
 * 1) Identité (bento pleine hauteur)
 * 2) Bio + triade (bento pleine hauteur) + Portrait Hub
 * 3) Chiffres + 12 Maisons + Compte + Réglages
 */
export function PersonaProfileScreen({ profile, displayName }: PersonaViewProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const triadHeadingId = "persona-mobile-triad";
  const {
    shownName,
    classTitle,
    dominantTheme,
    DominantIcon,
    bioLine,
  } = getPersonaContent(profile, displayName);

  const memberLabel = formatMemberLabel(shownName);

  useLayoutEffect(() => {
    scrollMemberMainToTop();
  }, []);

  return (
    <MemberMobileSnapFeed className="persona-user-page">
      <h1 className="sr-only">{t("persona.glimpse.eyebrow")}</h1>

      {/* Slide 1 — Identité plein viewport */}
      <MemberMobileSnapSection>
        <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-primary/80 member-top-dock-clearance shrink-0">
          {t("persona.glimpse.eyebrow")}
        </p>
        <div className="member-mobile-snap-section__grow min-h-0">
          <div
            className="aegis-dock-tile flex h-full min-h-0 w-full flex-col items-center justify-between rounded-2xl px-5 py-6 text-center shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
            style={{
              background: `linear-gradient(165deg, color-mix(in srgb, ${dominantTheme.color} 16%, transparent) 0%, hsl(var(--card) / 0.55) 48%, transparent 100%)`,
              borderColor: `color-mix(in srgb, ${dominantTheme.color} 28%, transparent)`,
            }}
          >
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-5">
              <div
                className="flex h-[7.5rem] w-[7.5rem] shrink-0 items-center justify-center rounded-full border-2"
                style={{
                  borderColor: `color-mix(in srgb, ${dominantTheme.color} 50%, transparent)`,
                  background: `color-mix(in srgb, ${dominantTheme.color} 14%, hsl(var(--card)))`,
                  boxShadow: `0 0 56px color-mix(in srgb, ${dominantTheme.color} 22%, transparent)`,
                }}
              >
                <DominantIcon size={52} strokeWidth={1.2} style={{ color: dominantTheme.color }} aria-hidden />
              </div>

              <div className="min-w-0 w-full space-y-2">
                {memberLabel ? (
                  <p className="font-body text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground truncate">
                    {memberLabel}
                  </p>
                ) : null}
                <p
                  className={cn(
                    "font-cormorant-display text-[2.15rem] leading-[1.05] tracking-tight text-foreground",
                    memberLabel && "mt-0",
                  )}
                >
                  {classTitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </MemberMobileSnapSection>

      {/* Slide 2 — Bio + triade bento plein */}
      <MemberMobileSnapSection>
        <div className="member-mobile-snap-section__grow min-h-0 grid grid-rows-[minmax(0,1.1fr)_minmax(0,1.4fr)] gap-2.5 overflow-hidden">
          <div className="aegis-dock-tile flex min-h-0 flex-col justify-center rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.28)]">
            <p className="font-cinzel text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c9a24b] mb-2 shrink-0">
              {t("persona.glimpse.about")}
            </p>
            <p className="font-cormorant text-xl leading-snug text-foreground/95 italic">{bioLine}</p>
          </div>

          <div className="aegis-dock-tile min-h-0 rounded-2xl p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.28)]">
            <PersonaTriadStrip profile={profile} headingId={triadHeadingId} embedded fill />
          </div>
        </div>
        <div className="member-mobile-snap-section__footer shrink-0">
          <Link
            to="/persona/portraits"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/12 font-cinzel text-[10px] font-semibold uppercase tracking-wider text-[#c9a24b] no-underline"
          >
            {t("persona.glimpse.portraitsLink")}
            <ArrowUpRight size={14} aria-hidden />
          </Link>
        </div>
      </MemberMobileSnapSection>

      {/* Slide 3 — Chiffres + Maisons + Compte / Réglages */}
      <MemberMobileSnapSection aria-labelledby="persona-links-heading-mobile">
        <div className="member-mobile-snap-section__grow min-h-0 grid grid-rows-[minmax(0,1fr)_auto] gap-2.5 overflow-hidden">
          <div className="min-h-0 overflow-hidden">
            <PersonaStatsSection profile={profile} omitTriadBars compact />
          </div>
          <Houses72PersonaCTA userId={user?.id} variant="compact" />
        </div>
        <div className="member-mobile-snap-section__footer shrink-0 space-y-2" id="persona-links-heading-mobile">
          <PersonaLinkRow
            to="/profile"
            icon={<User size={18} strokeWidth={1.5} aria-hidden />}
            title={t("persona.glimpse.accountLink")}
            detail={t("persona.glimpse.accountDetail")}
          />
          <PersonaLinkRow
            to="/settings"
            icon={<Settings2 size={18} strokeWidth={1.5} aria-hidden />}
            title={t("persona.glimpse.appSettingsLink")}
            detail={t("persona.glimpse.appSettingsDetail")}
          />
        </div>
      </MemberMobileSnapSection>
    </MemberMobileSnapFeed>
  );
}