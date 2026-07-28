import fs from "node:fs";
import path from "node:path";
import { dimensionsDe } from "./dimensions";
import { accentuerLegende, typoFr } from "./typo";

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

   Nouveauté de la charte : chaque photo est mesurée à la
   construction du site. Une photo trop petite pour tenir en
   grand n'obtient jamais un grand emplacement — voir
   « Traitement photo » dans BRANDING.md.
   ============================================================ */

const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const RACINE = path.join(process.cwd(), "public", "photos");

/* En dessous de cette largeur, une photo reste en petit format :
   étirée sur une demi-page, elle se verrait. */
const LARGEUR_GRAND_FORMAT = 1000;

export type Photo = {
  src: string;
  legende: string;
  categorie: string;
  /* Deux formats seulement, décidés par les proportions réelles. */
  format: "portrait" | "carre";
  /* La photo a-t-elle le gabarit pour un grand emplacement ? */
  grande: boolean;
};

/* « 02-number-cake-fleuri.jpg » → « Number cake fleuri » */
function legendeDepuisNom(fichier: string): string {
  const brut = path
    .basename(fichier, path.extname(fichier))
    .replace(/^\d+[-_\s]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();

  if (!brut) return "";

  /* Les noms de fichiers n'ont pas d'accents ; les légendes, si. */
  const avecMajuscule = brut.charAt(0).toUpperCase() + brut.slice(1);
  return typoFr(accentuerLegende(avecMajuscule));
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
    .map((f) => {
      const taille = dimensionsDe(path.join(dossier, f));

      /* Format inconnu (AVIF, fichier exotique) : on accorde le
         bénéfice du doute plutôt que de reléguer une bonne photo. */
      const grande = !taille || taille.largeur >= LARGEUR_GRAND_FORMAT;
      const carre = !!taille && taille.hauteur / taille.largeur < 1.12;

      return {
        src: `/photos/${categorie}/${f}`,
        legende: legendeDepuisNom(f),
        categorie,
        format: carre ? ("carre" as const) : ("portrait" as const),
        grande,
      };
    });
}

/* Une photo attendue n'a pas toujours été déposée : on vérifie
   avant de demander à next/image de la charger. */
export function photoExiste(relatif: string): boolean {
  return fs.existsSync(path.join(RACINE, relatif));
}

/* L'ordre de lecture des univers. Un dossier qui n'est pas dans
   cette liste vient après, par ordre alphabétique — créer un
   dossier reste donc suffisant pour créer sa rubrique. */
const ORDRE = ["gateaux", "mariages", "ateliers", "saisons"];

/* Les dossiers de service : ils alimentent une place précise du
   site et n'ont rien à faire dans la galerie ni dans ses filtres.
   « hero » porte la première vignette de la rangée d'accueil,
   « portrait » la bannière et le portrait de Katty. */
const DOSSIERS_TECHNIQUES = new Set(["hero", "portrait"]);

export function categoriesDisponibles(): string[] {
  try {
    return fs
      .readdirSync(RACINE, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .filter((nom) => !DOSSIERS_TECHNIQUES.has(nom))
      .sort((a, b) => {
        const ra = ORDRE.indexOf(a);
        const rb = ORDRE.indexOf(b);
        if (ra !== rb) return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
        return a.localeCompare(b, "fr");
      });
  } catch {
    return [];
  }
}

/* Toutes les photos, tous dossiers confondus — pour la page galerie. */
export function toutesLesPhotos(): Photo[] {
  return categoriesDisponibles().flatMap(photosDe);
}

/* La photo qui a le droit d'occuper un grand emplacement : la
   première du dossier qui soit assez définie pour ça. C'est la
   règle « le grand format se mérite », appliquée là où elle
   compte — une photo de 640 px étirée sur une demi-page se voit. */
export function photoPrincipale(photos: Photo[]): Photo | undefined {
  return photos.find((p) => p.grande) ?? photos[0];
}
