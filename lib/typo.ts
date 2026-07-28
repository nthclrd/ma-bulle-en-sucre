/* ============================================================
   LA TYPOGRAPHIE FRANÇAISE
   Deux petits soins que personne ne commande et que tout le
   monde remarque sans savoir pourquoi.

   1. « typoFr » applique les règles françaises aux textes de
      content/ : la vraie apostrophe courbe, et l'espace fine
      insécable avant les signes doubles. On peut donc continuer
      à taper « l'occasion » et « Bonjour !» dans les fichiers de
      contenu : c'est le site qui met en forme.

   2. « accentuerLegende » rend leurs accents aux légendes de
      photos. Les noms de fichiers n'en portent pas — c'est une
      règle du dépôt de photos, et elle est bonne — mais
      « gateau-personnalise » doit s'afficher « Gâteau
      personnalisé ». Le tableau ci-dessous se complète au fil
      des dépôts.
   ============================================================ */

/* U+202F : espace fine insécable, celle des signes doubles. */
const FINE = " ";

export function typoFr(texte: string): string {
  return texte
    .replace(/(\w)'(\w)/g, "$1’$2")
    .replace(/\s*([!?;:%])/g, `${FINE}$1`)
    .replace(/«\s*/g, `«${FINE}`)
    .replace(/\s*»/g, `${FINE}»`);
}

/* Les mots qui reviennent dans les noms de fichiers. */
const ACCENTS: Record<string, string> = {
  gateau: "gâteau",
  gateaux: "gâteaux",
  patisserie: "pâtisserie",
  piece: "pièce",
  montee: "montée",
  decors: "décors",
  decore: "décoré",
  decores: "décorés",
  decoree: "décorée",
  decorees: "décorées",
  preparation: "préparation",
  personnalise: "personnalisé",
  personnalisee: "personnalisée",
  personnalisees: "personnalisées",
  eponge: "éponge",
  argente: "argenté",
  maitresse: "maîtresse",
  petales: "pétales",
  a: "à",
  fete: "fête",
  meres: "mères",
  peres: "pères",
  noel: "Noël",
  paques: "Pâques",
  ete: "été",
  creation: "création",
  creations: "créations",
  degustation: "dégustation",
  anniversaire: "anniversaire",
  boite: "boîte",
  boites: "boîtes",
  the: "thé",
};

export function accentuerLegende(texte: string): string {
  return recollerElisions(motsAccentues(texte));
}

/* « Bob l eponge » → « Bob l’éponge » : les tirets du nom de
   fichier ont mangé les apostrophes, on les remet. */
function recollerElisions(texte: string): string {
  return texte.replace(/\b(qu|[ldjnscmt]) (?=\p{L})/giu, "$1’");
}

function motsAccentues(texte: string): string {
  return texte
    .split(" ")
    .map((mot) => {
      const corrige = ACCENTS[mot.toLowerCase()];
      if (!corrige) return mot;
      /* On rend la majuscule si le mot ouvrait la légende. */
      return mot[0] === mot[0].toUpperCase()
        ? corrige.charAt(0).toUpperCase() + corrige.slice(1)
        : corrige;
    })
    .join(" ");
}
