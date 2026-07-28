/* ============================================================
   LES PRESTATIONS
   Chaque entrée génère sa carte sur l'accueil et alimente sa
   page dédiée. Pour ajouter un univers, copiez un bloc entier
   et créez le dossier photo correspondant.
   ============================================================ */

export type Prestation = {
  slug: string;
  nom: string;
  /* Phrase courte affichée sur la carte d'accueil. */
  resume: string;
  /* Titre et paragraphe d'ouverture de la page dédiée. */
  titre: string;
  intro: string;
  /* Dossier lu dans public/photos/ pour la galerie de la page. */
  dossierPhotos: string;
  /* Ce que comprend la prestation. */
  points: { titre: string; texte: string }[];
  /* Les tarifs qu'elle publie elle-même, et rien d'autre.
     Un prix qui n'apparaît pas dans une de ses publications
     n'a pas sa place ici : mieux vaut la ligne « sur devis »,
     qui est de toute façon son vrai fonctionnement. */
  reperes?: { libelle: string; prix: string }[];
  /* La phrase qui accompagne les repères, propre à l'univers. */
  motPrix?: string;
  /* Objet du message WhatsApp pré-rempli depuis cette page. */
  sujetDemande: string;
};

export const prestations: Prestation[] = [
  {
    slug: "gateaux",
    nom: "Gâteaux sur mesure",
    resume:
      "Anniversaires, baptêmes, communions. Un gâteau pensé pour l'occasion, jamais deux fois le même.",
    titre: "Un gâteau qui vous ressemble",
    intro:
      "Tout part d'une conversation. Le thème, la couleur préférée, le personnage du moment, le nombre de convives. À partir de là, je dessine une proposition et on l'ajuste ensemble jusqu'à ce qu'elle soit juste. Le gâteau est monté et décoré à la main dans mon atelier, quelques jours avant l'événement.",
    dossierPhotos: "gateaux",
    points: [
      {
        titre: "Le rendez-vous",
        texte:
          "On échange sur l'occasion, le nombre de parts et l'univers souhaité. Photos d'inspiration bienvenues.",
      },
      {
        titre: "Les parfums",
        texte:
          "Génoise vanille, chocolat, spéculoos, citron, fruits rouges. Les garnitures s'accordent au reste.",
      },
      {
        titre: "Le décor, à la crème",
        texte:
          "Tous mes gâteaux sont recouverts de crème — je ne travaille pas la pâte à sucre. Drip, fleurs, modelages et lettrages se posent dessus, selon le rendu que vous cherchez.",
      },
      {
        titre: "Le retrait",
        texte:
          "À l'atelier de Hermalle-sous-Argenteau, dans une boîte prévue pour le transport. Je vous donne le guide pour qu'il arrive intact.",
      },
    ],
    /* Les formules anniversaire sont les seuls tarifs qu'elle
       publie (Instagram, 12 janvier). Le reste se chiffre après
       échange — c'est littéralement ce qu'elle écrit. */
    reperes: [
      { libelle: "Sachet anniversaire par enfant", prix: "5 €" },
      { libelle: "Box gourmande à composer", prix: "sur mesure" },
      { libelle: "Personnalisation ou thème de la box", prix: "+ 5 €" },
      { libelle: "Gâteau sur mesure", prix: "sur devis" },
    ],
    motPrix:
      "Un gâteau sur mesure se chiffre après notre échange : le prix dépend du nombre de parts, du décor et du temps de travail. Le devis est gratuit et sans engagement.",
    sujetDemande: "un gâteau sur mesure",
  },
  {
    slug: "mariages",
    nom: "Mariages",
    resume:
      "Pièce montée, buffet de desserts, ou les deux — construits avec vous, en harmonie avec votre journée.",
    titre: "Le gâteau du grand jour",
    intro:
      "Je vous accompagne dans la création de votre gâteau de mariage. Nous échangeons ensemble sur votre projet — style, couleurs, nombre de parts — et je vous conseille pour créer un gâteau en parfaite harmonie avec votre mariage. Une dégustation est proposée pour choisir vos saveurs.",
    dossierPhotos: "mariages",
    points: [
      {
        titre: "Le rendez-vous",
        texte:
          "On échange sur votre projet : le style, les couleurs, le nombre de parts. Je vous conseille pour que le gâteau s'accorde vraiment à votre journée.",
      },
      {
        titre: "La dégustation",
        texte:
          "Une dégustation est proposée pour choisir vos saveurs en connaissance de cause, plutôt que sur une liste.",
      },
      {
        titre: "Entièrement personnalisé",
        texte:
          "Chaque projet est construit selon vos envies, votre thème et votre univers. Recouvert de crème, comme tout ce qui sort d'ici.",
      },
      {
        titre: "La pièce montée ou le buffet",
        texte:
          "Une pièce montée, un buffet de desserts, ou les deux : cupcakes, desserts individuels et montage du stand le jour J.",
      },
    ],
    motPrix:
      "Un gâteau de mariage se chiffre projet par projet, selon le nombre de parts, la hauteur et le décor. Premier contact par WhatsApp, puis on se voit.",
    sujetDemande: "un wedding cake ou un buffet de desserts",
  },
  {
    slug: "ateliers",
    nom: "Ateliers gourmands",
    resume:
      "Une après-midi, des enfants, et tout le monde repart avec ce qu'il a fait.",
    titre: "Je prends vos enfants pour une après-midi",
    intro:
      "Mes ateliers sont pour les enfants, et ils durent une après-midi. On réalise des cupcakes et des meringues, on décore, et chaque enfant repart avec toutes ses créations. Un moment gourmand, créatif et plein de bonne humeur — pour eux, et pour vous une après-midi détente.",
    dossierPhotos: "ateliers",
    points: [
      {
        titre: "Uniquement pour les enfants",
        texte:
          "C'est leur atelier, pas celui des parents. Je les prends en charge de treize heures à seize heures trente.",
      },
      {
        titre: "Cupcakes et meringues",
        texte:
          "Réalisation, décoration gourmande et créativité. Les mêmes gestes que ceux de l'atelier, à leur échelle.",
      },
      {
        titre: "Ils repartent avec tout",
        texte:
          "Chaque enfant rentre avec toutes ses créations. C'est la partie qu'ils préfèrent, et de loin.",
      },
      {
        titre: "À l'atelier",
        texte:
          "Rue Wérihet 4, à Hermalle-sous-Argenteau. Réservations et infos par WhatsApp.",
      },
    ],
    reperes: [{ libelle: "Atelier Cupcakes & Meringues", prix: "60 € par enfant" }],
    motPrix:
      "Le tarif comprend l'après-midi complète, treize heures à seize heures trente, et tout ce que l'enfant remporte.",
    sujetDemande: "un atelier",
  },
];

export function trouverPrestation(slug: string): Prestation | undefined {
  return prestations.find((p) => p.slug === slug);
}
