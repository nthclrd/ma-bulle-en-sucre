import fs from "node:fs";
import path from "node:path";

/* ============================================================
   LA GALERIE
   Aucune liste à tenir à jour : on lit simplement le contenu de
   public/photos/. Déposer un fichier suffit à le publier.

   public/photos/
     gateaux/
       01-licorne-arc-en-ciel.jpg   →  « Licorne arc-en-ciel »
       02-number-cake-fleuri.jpg    →  « Number cake fleuri »
     mariages/
     ateliers/

   Le préfixe chiffré ne sert qu'à ordonner, il n'apparaît pas.
   Le reste du nom devient la légende de la photo.
   ============================================================ */

const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const RACINE = path.join(process.cwd(), "public", "photos");

export type Photo = {
  src: string;
  legende: string;
  categorie: string;
};

/* « 02-number-cake-fleuri.jpg » → « Number cake fleuri » */
function legendeDepuisNom(fichier: string): string {
  const brut = path
    .basename(fichier, path.extname(fichier))
    .replace(/^\d+[-_\s]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();

  if (!brut) return "";
  return brut.charAt(0).toUpperCase() + brut.slice(1);
}

export function photosDe(categorie: string): Photo[] {
  const dossier = path.join(RACINE, categorie);

  let fichiers: string[];
  try {
    fichiers = fs.readdirSync(dossier);
  } catch {
    /* Dossier absent : la page affiche ses cadres d'attente
       plutôt qu'une grille vide. */
    return [];
  }

  return fichiers
    .filter((f) => EXTENSIONS.has(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "fr", { numeric: true }))
    .map((f) => ({
      src: `/photos/${categorie}/${f}`,
      legende: legendeDepuisNom(f),
      categorie,
    }));
}

/* Une photo attendue n'a pas toujours été déposée : on vérifie
   avant de demander à next/image de la charger. */
export function photoExiste(relatif: string): boolean {
  return fs.existsSync(path.join(RACINE, relatif));
}

export function categoriesDisponibles(): string[] {
  try {
    return fs
      .readdirSync(RACINE, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
  } catch {
    return [];
  }
}

/* Toutes les photos, tous dossiers confondus — pour la page galerie. */
export function toutesLesPhotos(): Photo[] {
  return categoriesDisponibles().flatMap(photosDe);
}
