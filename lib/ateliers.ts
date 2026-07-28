import donnees from "@/content/ateliers.json";
import { aujourdhui, jour } from "./dates";

/* ============================================================
   LES ATELIERS
   Les dates passées disparaissent du site toutes seules : il n'y
   a donc jamais d'atelier périmé affiché, même si personne n'a
   pensé à faire le ménage dans le fichier.
   ============================================================ */

export type Atelier = {
  id: string;
  titre: string;
  date: string;
  heure: string;
  duree: string;
  public: string;
  places: number;
  restantes: number;
  prix: string;
  lieu: string;
  description: string;
  photo: string;
};

export const ateliers = donnees as Atelier[];

/* Les prochains ateliers, du plus proche au plus lointain. */
export function ateliersAVenir(): Atelier[] {
  const t = aujourdhui();
  return ateliers
    .filter((a) => jour(a.date) >= t)
    .sort((a, b) => jour(a.date) - jour(b.date));
}
