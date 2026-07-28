/* ============================================================
   LE FILM — le gâteau à bulles, image par image

   Une séquence de huit secondes découpée en 110 images fixes,
   que le défilement de la page fait avancer. C'est la seule
   pièce du site qui bouge vraiment, et elle ne bouge que si on
   la pousse.

   Ce qu'on y voit, dans l'ordre : le gâteau intact avec sa
   cascade de bulles, les bulles qui décollent, les deux étages
   qui se séparent, l'intérieur découvert, puis la tranche.

   Le texte se règle ici. Le « centre » est la position dans la
   séquence, de 0 (première image) à 1 (dernière) : c'est là que
   le chapitre est le plus lisible, et c'est aussi là que le
   défilement ralentit un peu.

   Rien de ce qui est écrit ici n'est déduit des images : les
   deux étages, les quatre couches de génoise et les trois de
   crème se comptent sur la pellicule ; le délai et le montage
   à la main viennent de content/site.ts et de la page d'accueil.
   ============================================================ */

export const film = {
  /* Le dossier des images, sous public/. Deux jeux : « desktop »
     en 900 × 1600 et « mobile » en 540 × 960. */
  dossier: "/film",
  nombreImages: 110,
  duree: "8 secondes",
  /* Ce que lit un lecteur d'écran à la place de la séquence. */
  description:
    "Un gâteau à deux étages couvert de bulles en sucre roses, dorées et ivoire se démonte en apesanteur : les bulles s'envolent, les étages se séparent et découvrent quatre couches de génoise séparées par de la crème.",
} as const;

export type Chapitre = {
  /* Position dans la séquence, de 0 à 1. */
  centre: number;
  etiquette: string;
  titre: string;
  texte: string;
};

export const chapitres: Chapitre[] = [
  {
    centre: 0.06,
    etiquette: "Le gâteau à bulles",
    titre: "On commence par le dehors.",
    texte:
      "Deux étages de crème au beurre, et une cascade de bulles en sucre posées une à une.",
  },
  {
    centre: 0.28,
    etiquette: "Continuez à défiler",
    titre: "C'est vous qui le faites tourner.",
    texte:
      "Descendez doucement : les bulles décollent, et le gâteau commence à se démonter.",
  },
  {
    centre: 0.5,
    etiquette: "L'ouverture",
    titre: "Mais un gâteau finit toujours coupé.",
    texte:
      "Devant tout le monde, au milieu de la fête. C'est ce moment-là qu'on prépare.",
  },
  {
    centre: 0.72,
    etiquette: "Le montage",
    titre: "Quatre couches de génoise, trois de crème.",
    texte:
      "Montées à la main, ici, dans les jours qui précèdent. Rien n'est congelé, rien n'est acheté tout fait.",
  },
  {
    centre: 0.94,
    etiquette: "À votre tour",
    titre: "Maintenant, dites-moi le vôtre.",
    texte: "Un thème, une date, un nombre de convives. On part de là.",
    /* Le dernier chapitre porte le lien : voir components/Film.tsx. */
  },
];
