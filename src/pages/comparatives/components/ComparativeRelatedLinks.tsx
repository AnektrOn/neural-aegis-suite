import { Link } from "react-router-dom";
import { listComparativeCatalogPages } from "../comparativePageCatalog";
import { comparativePanel } from "../comparativeDesign";
import type { ComparativeLocale } from "../types";

type Props = {
  locale: ComparativeLocale;
  currentId: string;
};

export function ComparativeRelatedLinks({ locale, currentId }: Props) {
  const isFR = locale === "fr";
  const others = listComparativeCatalogPages().filter((p) => p.id !== currentId);

  return (
    <section className={comparativePanel} aria-labelledby="comparative-related">
      <h2 id="comparative-related" className="text-lg font-semibold text-white">
        {isFR ? "Autres comparatifs AEGIS" : "More AEGIS comparisons"}
      </h2>
      <ul className="mt-4 space-y-2 text-sm">
        {others.map((p) => (
          <li key={p.id}>
            <Link to={p.path} className="text-[#BC9746] underline-offset-2 hover:underline">
              {p.title[locale]}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-[#9CA3AF]">
        <Link to="/comparatifs" className="text-[#BC9746] underline-offset-2 hover:underline">
          {isFR ? "Index complet des comparatifs" : "Full comparison index"}
        </Link>
        {" · "}
        <Link to="/tools" className="text-[#BC9746] underline-offset-2 hover:underline">
          {isFR ? "Outils décisionnels" : "Decision tools"}
        </Link>
      </p>
    </section>
  );
}