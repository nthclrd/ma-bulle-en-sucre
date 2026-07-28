import donnees from "@/content/saisons.json";
import { aujourdhui, jour } from "./dates";

/* ============================================================
   LES OPÉRATIONS SAISONNIÈRES
   Chaque opération porte ses dates de début et de fin. Le site
   décide seul de ce qu'il affiche : Halloween apparaît le
   1er octobre et disparaît le 3 novembre, sans intervention.

   Il suffit donc de renseigner les dates une fois par an dans
   content/saisons.json.
   ============================================================ */

export type Produit = {
  nom: string;
  detail: string;
  prix: string;
};

export type Saison = {
  id: string;
  nom: string;
  titre: string;
  sousTitre: string;
  description: string;
  du: string;
  au: string;
  limiteCommande: string;
  accent: string;
  accentClair: string;
  photo: string;
  produits: Produit[];
};

export const saisons = donnees as Saison[];

/* L'opération en cours, s'il y en a une. */
export function saisonActive(): Saison | null {
  const t = aujourdhui();
  return saisons.find((s) => jour(s.du) <= t && t <= jour(s.au)) ?? null;
}

/* La suivante — celle qu'on annonce quand rien n'est en cours. */
export function saisonSuivante(): Saison | null {
  const t = aujourdhui();
  return (
    saisons
      .filter((s) => jour(s.du) > t)
      .sort((a, b) => jour(a.du) - jour(b.du))[0] ?? null
  );
}

/* Ce qu'il faut mettre en avant : l'opération en cours, sinon la
   prochaine. Le drapeau « enCours » change le ton du message. */
export function saisonAlAffiche(): { saison: Saison; enCours: boolean } | null {
  const active = saisonActive();
  if (active) return { saison: active, enCours: true };

  const suivante = saisonSuivante();
  if (suivante) return { saison: suivante, enCours: false };

  return null;
}

export function trouverSaison(id: string): Saison | undefined {
  return saisons.find((s) => s.id === id);
}
