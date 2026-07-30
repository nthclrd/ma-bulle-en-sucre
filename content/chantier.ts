/* ============================================================
   LE CHANTIER
   Le site est livré par lots. Ce fichier tient la liste de ce qui
   n'est pas terminé : chaque zone citée ici porte une étiquette
   « En cours » à côté de son titre, une pastille dans la barre de
   navigation, et une phrase qui dit ce qu'il reste à faire.

   C'est le seul endroit à toucher. Livrer un lot, c'est retirer sa
   ligne : l'étiquette, la pastille et la phrase disparaissent
   partout à la fois. Quand l'objet est vide, il ne reste aucune
   trace du chantier sur le site.
   ============================================================ */

/* Les zones qui savent porter une étiquette. La liste est fermée
   ici et non déduite de l'objet en dessous : c'est ce qui permet
   de vider celui-ci sans casser les pages qui s'y réfèrent. */
export type ZoneChantier = "boutique" | "galerie" | "dates-ateliers" | "avis";

export const chantier: Partial<Record<ZoneChantier, string>> = {
  boutique:
    "Le calendrier des saisons est posé, mais les visuels et les fiches de chaque opération sont encore en cours de montage. Les dates affichées ici serviront de base au premier lot.",

  galerie:
    "Le tri par catégorie fonctionne sur les photos déjà versées. Le reste des créations est en cours de reprise — recadrage, légendes et classement se font au fur et à mesure des dépôts.",

  "dates-ateliers":
    "L'agenda tourne, les places restantes se mettent à jour toutes seules. La réservation directe depuis le site est en cours de développement : pour l'instant, tout passe par WhatsApp.",

  avis: "Les avis affichés ont été repris à la main. La récupération automatique depuis la fiche Google est en cours de branchement.",
};

/* La barre de navigation n'a pas de titre où poser une étiquette :
   elle marque d'une pastille les entrées qui mènent à une zone en
   chantier. */
export function pageEnChantier(href: string) {
  return href.slice(1) in chantier;
}
