import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/* ============================================================
   LE PLAN DU SITE
   Sept pages, et c'est tout : un sitemap sert à dire ce qui
   compte, pas à gonfler un chiffre.

   Les priorités suivent l'ordre réel de son métier — trois
   publications sur dix parlent d'anniversaire, alors la page
   gâteaux passe devant les mariages.

   « lastModified » n'est pas rempli avec la date du build : une
   page qui se prétend fraîche à chaque déploiement finit par ne
   plus être crue. C'est la date de la dernière vraie révision
   du contenu, et elle se change à la main.
   ============================================================ */

/* Refonte du contenu à partir des publications de Katty. */
const REVISION = "2026-07-28";

const PAGES: {
  chemin: string;
  priorite: number;
  frequence: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { chemin: "", priorite: 1, frequence: "monthly" },
  { chemin: "/gateaux", priorite: 0.9, frequence: "monthly" },
  { chemin: "/ateliers", priorite: 0.8, frequence: "weekly" },
  { chemin: "/mariages", priorite: 0.8, frequence: "monthly" },
  { chemin: "/galerie", priorite: 0.7, frequence: "weekly" },
  { chemin: "/boutique", priorite: 0.7, frequence: "weekly" },
  { chemin: "/contact", priorite: 0.6, frequence: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ chemin, priorite, frequence }) => ({
    url: `${site.url}${chemin}`,
    lastModified: REVISION,
    changeFrequency: frequence,
    priority: priorite,
  }));
}
