import { useLocation } from "react-router-dom";
import { SeoHelmet } from "./SeoHelmet";
import { seoCanonical } from "./site";

/** noindex for authenticated member and admin shells. */
export function PrivateAppSeoRobots({ area }: { area: "member" | "admin" }) {
  const { pathname } = useLocation();
  const title = area === "admin" ? "Administration AEGIS" : "Espace membre AEGIS";
  return (
    <SeoHelmet
      title={title}
      description="Contenu réservé aux utilisateurs connectés."
      canonical={seoCanonical(pathname)}
      noindex
      robots="noindex, nofollow"
    />
  );
}