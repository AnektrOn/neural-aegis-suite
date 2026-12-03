import { blogTableWrap } from "@/pages/blog/blogDesign";
import { pickComparativeText, type CompareRow, type ComparativeLocale } from "../types";

export function CompareOutcomeTable({
  rows,
  locale,
  showSectionHeading = true,
}: {
  rows: CompareRow[];
  locale: ComparativeLocale;
  showSectionHeading?: boolean;
}) {
  const isFR = locale === "fr";
  return (
    <section id="comparison" className="not-prose my-10 scroll-mt-28" aria-labelledby="comparison-heading">
      {showSectionHeading ? (
        <h2
          id="comparison-heading"
          className="mb-4 font-cormorant-display text-2xl font-light text-white md:text-3xl"
        >
          {isFR ? "Tableau de confrontation" : "Head-to-head comparison"}
        </h2>
      ) : null}
      <div className={blogTableWrap}>
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-[#BC9746]/8">
              <th className="px-5 py-4 font-medium text-white">
                {isFR ? "Critère d'arbitrage" : "Decision criterion"}
              </th>
              <th className="px-5 py-4 font-medium text-white">
                {isFR ? "Solution traditionnelle" : "Incumbent"}
              </th>
              <th className="px-5 py-4 font-medium text-white">AEGIS &amp; LOGOS</th>
            </tr>
          </thead>
          <tbody className="text-[#9CA3AF]">
            {rows.map((row) => (
              <tr
                key={pickComparativeText(row.criterion, "fr")}
                className="border-b border-white/10 last:border-0"
              >
                <td className="px-5 py-4 font-medium text-[#D1D5DB]">
                  {pickComparativeText(row.criterion, locale)}
                </td>
                <td className="px-5 py-4 leading-relaxed">{pickComparativeText(row.incumbent, locale)}</td>
                <td className="px-5 py-4 leading-relaxed text-[#E8D5A8]">
                  {pickComparativeText(row.aegis, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}