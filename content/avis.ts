/* ============================================================
   LES AVIS
   Recopiés depuis la fiche Google de la maison (voir
   RECHERCHE-RESEAUX.md). Pour en ajouter un, copiez un bloc.

   On ne réécrit pas un avis : on le cite tel quel, ou on ne le
   met pas. C'est la seule règle.
   ============================================================ */

export const noteGoogle = {
  note: "5,0",
  nombre: 32,
  /* La fiche publique — les avis complets sont là-bas. */
  lien: "https://maps.app.goo.gl/2jBkuiXuVqBWg7VRA",
};

export type Avis = {
  texte: string;
  auteur: string;
  source: string;
};

export const avis: Avis[] = [
  {
    texte:
      "Le premier gâteau personnalisé que je commande auprès de Katty. Elle a très vite compris ce que je voulais. Le gâteau était magnifique mais aussi très bon avec des fraises de saison.",
    auteur: "Marina O",
    source: "Google",
  },
  {
    texte:
      "Merci infiniment pour ce magnifique gâteau. Il était aussi beau que délicieux, tout le monde a adoré. Et surtout, vous avez rendu une petite fille très heureuse et émerveillée.",
    auteur: "Melissa Mucci",
    source: "Google",
  },
  {
    texte:
      "Vous avez parfaitement compris ce que l'on voulait, que ce soit pour le thème ou les moindres détails. En plus d'être une œuvre d'art visuelle, il était absolument délicieux.",
    auteur: "Ayyoub & Gaëlle",
    source: "Mariage",
  },
];
