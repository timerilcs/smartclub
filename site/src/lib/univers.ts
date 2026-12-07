import { useLocation } from "react-router-dom";

export function useUnivers() {
  const { pathname } = useLocation();
  const slug = pathname.split("/")[1];
  const actif = slug === "kids" || slug === "college-lycee";
  const kids = slug === "kids";
  const base = actif ? `/${slug}` : "";
  return { actif, kids, base, nom: kids ? "SmartClub Kids" : "SmartClub Collège & Lycée", formule: actif ? (kids ? 1 : 2) : 0,
    lien: (page: string) => `${base}${page}` };
}
