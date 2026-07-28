/* ============================================================
   LA MAISON — ce que Katty dit d'elle-même
   Tout ce fichier est repris de ses propres publications. Rien
   n'y est inventé, rien n'y est enjolivé.

   Sources (relevé du 28 juillet 2026) :
   · « Qui suis-je ? L'histoire derrière Ma bulle en sucre »,
     Instagram, 9 octobre 2025
   · Stories à la une « Commander », « Info », « Allergènes »,
     « Cadeau », « Ateliers »

   La règle de ce fichier est celle de content/avis.ts : on cite,
   ou on ne met pas. Si une phrase ne se retrouve pas dans une de
   ces sources, elle n'a rien à faire ici.
   ============================================================ */

/* ------------------------------------------------------------
   SON HISTOIRE
   Le site racontait un mur peint en vert d'eau qui n'existe
   nulle part dans ses publications. Voici ce qu'elle raconte,
   elle : dix ans chez Maisons du Monde, un diplôme repassé le
   soir, et une maison vendue pour en racheter une avec un
   atelier dedans.
   ------------------------------------------------------------ */
export const histoire = [
  {
    titre: "La cuisine, d'abord",
    texte:
      "Tout a commencé dans ma cuisine, avec les gâteaux d'anniversaire et les biscuits de mon aîné. Après quelques soucis de santé, la pâtisserie est devenue ma thérapie, mon échappatoire pour éviter de penser.",
  },
  {
    titre: "Le diplôme, le soir",
    texte:
      "Pendant plus de dix ans, j'ai travaillé chez Maisons du Monde. J'ai jonglé entre mon poste, mon bébé numéro deux qui venait de naître, et une reprise des cours pour obtenir mon diplôme. Obtenu du premier coup, et avec mention.",
  },
  {
    titre: "Janvier de l'année Covid",
    texte:
      "J'étais prête à me lancer en complémentaire… en janvier de l'année Covid. Malgré ce départ inattendu, j'ai tenu bon. Petit à petit, Ma bulle en sucre a grandi et s'est perfectionnée.",
  },
  {
    titre: "La maison de l'atelier",
    texte:
      "Mon mari a cru en cette folle aventure. Nous avons vendu notre maison pour en acheter une autre, conçue pour intégrer mon propre atelier professionnel. Puis j'ai demandé un congé sans solde d'un an. Le grand saut.",
  },
] as const;

/* ------------------------------------------------------------
   CE QU'ELLE FAIT, ET CE QU'ELLE NE FAIT PAS
   Écrit noir sur blanc dans sa story « Commander ». La version
   précédente du site annonçait de la pâte à sucre et un atelier
   d'initiation à la pâte à sucre : c'était faux, et c'est le
   genre d'erreur qui fait venir la mauvaise cliente.
   ------------------------------------------------------------ */
export const facon = {
  fait: "Tous mes gâteaux sont recouverts de crème.",
  neFaitPas: "Je ne travaille pas la pâte à sucre.",
  personnalisation:
    "Je m'adapte à vos envies, à vos thèmes et à vos couleurs pour un résultat unique.",
} as const;

/* ------------------------------------------------------------
   CE QU'ELLE DEMANDE POUR CHIFFRER
   Sa story « Commander », dans l'ordre exact où elle l'écrit.
   C'est aussi l'ordre des champs du formulaire WhatsApp.
   ------------------------------------------------------------ */
export const pourChiffrer = [
  "Nombre de parts",
  "Thème ou occasion",
  "Date souhaitée",
  "Saveurs, si vous les connaissez",
  "Allergies éventuelles",
] as const;

/* ------------------------------------------------------------
   LE GUIDE D'INSTRUCTION
   Elle le publie en story sous ce nom. C'est la seule chose du
   site qu'aucune autre pâtisserie de la région n'écrit : le
   trajet entre son atelier et votre table est la moitié du
   travail, et elle le dit.
   ------------------------------------------------------------ */
export const guideTransport = [
  {
    titre: "La climatisation",
    texte:
      "Par temps chaud, allumez votre climatisation dans la voiture avant de venir chercher votre gâteau, afin que la température soit déjà idéale.",
  },
  {
    titre: "Au sol, côté passager",
    texte:
      "Placez votre gâteau au sol, du côté passager. C'est l'endroit le plus sûr : la surface est plate et empêche la boîte de bouger. Jamais sur le siège, il n'est pas droit.",
  },
  {
    titre: "La boîte se tient par le bas",
    texte:
      "Tenez toujours la boîte du gâteau par le bas. En la prenant sur les côtés, vous abîmerez le gâteau.",
  },
  {
    titre: "Le chemin le plus court",
    texte:
      "Évitez les trous au maximum et prenez le chemin le plus court. Plus votre gâteau est hors du frigo, plus il y a de risques qu'il s'abîme.",
  },
  {
    titre: "Le frigo, avant et après",
    texte:
      "Faites de la place dans votre frigo avant de venir. Au retour, placez-y directement le gâteau pour garder toute sa fraîcheur.",
  },
  {
    titre: "Une heure à l'air libre",
    texte:
      "Si vous exposez votre gâteau sur la table, comptez une heure maximum selon la température de la pièce. Au-delà, remettez-le au frais.",
  },
] as const;

/* ------------------------------------------------------------
   LES ALLERGÈNES
   Les quatorze de la réglementation européenne. « present »
   marque ceux qu'elle déclare manipuler dans son atelier —
   c'est le relevé de sa story, coche pour coche.

   Ne jamais afficher cette liste sans la phrase qui va avec :
   une liste d'allergènes sans invitation à la contacter est
   pire qu'utile.
   ------------------------------------------------------------ */
export const allergenes = [
  { numero: 1, nom: "Céréales contenant du gluten", present: true },
  { numero: 2, nom: "Crustacés", present: false },
  { numero: 3, nom: "Œufs", present: true },
  { numero: 4, nom: "Poissons", present: false },
  { numero: 5, nom: "Arachides", present: true },
  { numero: 6, nom: "Soja", present: true },
  { numero: 7, nom: "Lait", present: true },
  { numero: 8, nom: "Fruits à coque", present: true },
  { numero: 9, nom: "Céleri", present: false },
  { numero: 10, nom: "Moutarde", present: false },
  { numero: 11, nom: "Graines de sésame", present: true },
  { numero: 12, nom: "Anhydride sulfureux et sulfites", present: false },
  { numero: 13, nom: "Lupin", present: false },
  { numero: 14, nom: "Mollusques", present: false },
] as const;

export const motAllergies =
  "Si vous avez une allergie ou une intolérance, n'hésitez pas à m'en informer lors de votre commande. Je ferai mon possible pour vous conseiller.";

/* ------------------------------------------------------------
   LA CARTE CADEAU
   Story « Cadeau ». Montant libre, un an de validité.
   ------------------------------------------------------------ */
export const carteCadeau = {
  montant: "Le montant de votre choix",
  validite: "Valable un an",
  retrait: "Retrait à l'atelier",
} as const;
