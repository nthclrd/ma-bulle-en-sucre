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
  /* Repères de prix — volontairement fourchettes, pas tarifs fermes. */
  reperes?: { libelle: string; prix: string }[];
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
        titre: "Le décor",
        texte:
          "Pâte à sucre, crème au beurre, drip, fleurs fraîches ou modelages : selon le rendu que vous cherchez.",
      },
      {
        titre: "Le retrait",
        texte:
          "À l'atelier de Hermalle-sous-Argenteau, dans une boîte prévue pour le transport. Livraison possible sur demande.",
      },
    ],
    reperes: [
      { libelle: "Gâteau 8 à 10 parts", prix: "dès 60 €" },
      { libelle: "Gâteau 15 à 20 parts", prix: "dès 95 €" },
      { libelle: "Number cake", prix: "dès 45 €" },
      { libelle: "Cupcakes décorés", prix: "dès 2,50 € pièce" },
    ],
    sujetDemande: "un gâteau sur mesure",
  },
  {
    slug: "mariages",
    nom: "Mariages",
    resume:
      "Wedding cakes et sweet tables, accordés à votre décoration jusque dans le détail.",
    titre: "Le gâteau du grand jour",
    intro:
      "Un wedding cake se prépare longtemps à l'avance et se goûte avant de se commander. Je vous reçois pour une dégustation, on cale les parfums, la hauteur, les fleurs et la façon dont il s'inscrit dans votre décoration. Le jour J, je livre et j'installe moi-même la pièce sur place.",
    dossierPhotos: "mariages",
    points: [
      {
        titre: "La dégustation",
        texte:
          "Un moment à deux, à l'atelier, pour choisir les parfums en connaissance de cause.",
      },
      {
        titre: "L'accord décoratif",
        texte:
          "Teintes, fleurs, textures : le gâteau reprend les codes de votre décoration plutôt que de s'y ajouter.",
      },
      {
        titre: "La sweet table",
        texte:
          "Macarons, verrines, cake pops et mignardises pour prolonger le dessert tout au long de la soirée.",
      },
      {
        titre: "La livraison",
        texte:
          "Transport réfrigéré et installation sur place, pour que la pièce arrive exactement comme prévu.",
      },
    ],
    reperes: [
      { libelle: "Wedding cake 2 étages", prix: "dès 180 €" },
      { libelle: "Wedding cake 3 étages", prix: "dès 280 €" },
      { libelle: "Sweet table", prix: "dès 6 € par invité" },
      { libelle: "Dégustation", prix: "offerte si commande" },
    ],
    sujetDemande: "un wedding cake ou une sweet table",
  },
  {
    slug: "ateliers",
    nom: "Ateliers gourmands",
    resume:
      "Des petits groupes, des vraies techniques, et tout le monde repart avec ses créations.",
    titre: "On met les mains dans la farine",
    intro:
      "J'anime des ateliers en petit comité, six à dix personnes maximum, parce qu'au-delà on ne peut plus vraiment corriger les gestes de chacun. Enfants, adultes, ou les deux ensemble. Le matériel est fourni, les tabliers aussi, et chacun repart avec ce qu'il a fait.",
    dossierPhotos: "ateliers",
    points: [
      {
        titre: "Petits groupes",
        texte:
          "Six à dix participants selon l'atelier, pour que chacun ait vraiment de l'attention.",
      },
      {
        titre: "Tout est fourni",
        texte:
          "Ingrédients, matériel, tabliers et boîtes pour ramener les créations à la maison.",
      },
      {
        titre: "Anniversaires-ateliers",
        texte:
          "Une formule clé en main pour les enfants : atelier, goûter et gâteau d'anniversaire compris.",
      },
      {
        titre: "Sur mesure",
        texte:
          "Team building, EVJF, groupe d'amies : on construit l'atelier autour de votre envie.",
      },
    ],
    reperes: [
      { libelle: "Atelier enfants", prix: "dès 35 €" },
      { libelle: "Atelier adultes", prix: "dès 45 €" },
      { libelle: "Journée pâte à sucre", prix: "95 €" },
      { libelle: "Anniversaire-atelier", prix: "sur devis" },
    ],
    sujetDemande: "un atelier",
  },
];

export function trouverPrestation(slug: string): Prestation | undefined {
  return prestations.find((p) => p.slug === slug);
}
