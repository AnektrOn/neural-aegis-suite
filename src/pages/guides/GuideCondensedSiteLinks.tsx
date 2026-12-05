import { Link } from "react-router-dom";

const GUIDE_ROUTES = [
  { path: "/guides/ceo-decision-fatigue-7-day-reset-condensed", label: "CEO Decision Fatigue — Reset 7j" },
  { path: "/guides/cout-un-mois-decision-reportee-condensed", label: "Coût d'un mois de décision reportée" },
  { path: "/guides/matrice-dire-non-fondateur-condensed", label: "Matrice dire non fondateur" },
  { path: "/guides/cout-reel-coaching-dirigeant-annuel-condensed", label: "Coût réel coaching dirigeant" },
] as const;

type Props = { currentPath: string };

export function GuideCondensedSiteLinks({ currentPath }: Props) {
  return (
    <nav
      className="border-t border-white/10 px-4 py-8 text-sm text-[#9CA3AF] sm:px-8"
      aria-label="Autres ressources AEGIS"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#BC9746]">Suite AEGIS</p>
      <ul className="mt-3 space-y-2">
        {GUIDE_ROUTES.filter((g) => g.path !== currentPath).map((g) => (
          <li key={g.path}>
            <Link to={g.path} className="text-[#D1D5DB] underline-offset-2 hover:text-white hover:underline">
              {g.label}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/comparatifs" className="text-[#D1D5DB] underline-offset-2 hover:text-white hover:underline">
            Comparatifs &amp; alternatives
          </Link>
        </li>
        <li>
          <Link to="/tools" className="text-[#D1D5DB] underline-offset-2 hover:text-white hover:underline">
            Outils décisionnels gratuits
          </Link>
        </li>
        <li>
          <Link to="/blog" className="text-[#D1D5DB] underline-offset-2 hover:text-white hover:underline">
            Blog AEGIS
          </Link>
        </li>
      </ul>
    </nav>
  );
}