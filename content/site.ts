/* ============================================================
   INFOS DE LA MAISON
   Tout ce qui suit se modifie ici et se répercute sur tout le
   site : en-tête, pied de page, boutons WhatsApp, référencement.
   ============================================================ */

export const site = {
  nom: "Ma Bulle en Sucre",
  baseline: "Pâtisserie sur mesure",
  accroche: "Gâteaux sur mesure, cupcakes et biscuits, façonnés à la main près de Liège.",

  /* Le numéro qui reçoit les demandes du site.
     Format international, sans espace ni « + » — c'est ce
     qu'attend WhatsApp. */
  whatsapp: "32497541175",

  /* Le même numéro, joliment écrit pour l'affichage. */
  telephoneAffiche: "+32 497 54 11 75",

  email: "mabulleensucre@gmail.com",

  adresse: {
    rue: "Rue Werihet 4",
    codePostal: "4681",
    ville: "Hermalle-sous-Argenteau",
    commune: "Oupeye",
    pays: "Belgique",
    /* Lien Google Maps de la fiche. */
    plan: "https://maps.app.goo.gl/2jBkuiXuVqBWg7VRA",
  },

  reseaux: {
    instagram: "https://www.instagram.com/ma_bulle_en_sucre/",
    facebook: "https://www.facebook.com/mabulleensucre/",
  },

  /* Affiché sur la page contact. « null » masque la ligne. */
  horaires: [
    { jour: "Lundi — Vendredi", heures: "Sur rendez-vous" },
    { jour: "Samedi", heures: "Retraits de commandes" },
    { jour: "Dimanche", heures: "Fermé" },
  ],

  /* Délai de commande annoncé aux clients. */
  delaiCommande: "2 à 3 semaines",

  /* Le site est en ligne à cette adresse (pour le référencement
     et le partage sur les réseaux). À ajuster après le premier
     déploiement. */
  url: "https://mabulleensucre.be",
} as const;

/* ------------------------------------------------------------
   Construit un lien WhatsApp avec un message déjà rédigé.
   C'est le cœur de la prise de contact : le visiteur remplit un
   formulaire sur le site, et arrive dans la conversation avec
   sa demande déjà écrite. Rien à ressaisir.
   ------------------------------------------------------------ */
export function lienWhatsapp(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
