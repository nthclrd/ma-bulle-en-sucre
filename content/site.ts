/* ============================================================
   INFOS DE LA MAISON
   Tout ce qui suit se modifie ici et se répercute sur tout le
   site : en-tête, pied de page, boutons WhatsApp, référencement.
   ============================================================ */

export const site = {
  nom: "Ma Bulle en Sucre",
  baseline: "Pâtisserie sur mesure",
  accroche:
    "Gâteaux d'anniversaire, wedding cakes, cupcakes et biscuits décorés, façonnés à la main par Katty dans son atelier de Hermalle-sous-Argenteau, près de Liège.",

  /* La personne. Elle signe ses avis et ses publications de son
     prénom : le site fait pareil. */
  prenom: "Katty",

  /* Le numéro qui reçoit les demandes du site.
     Format international, sans espace ni « + » — c'est ce
     qu'attend WhatsApp. */
  whatsapp: "32497541175",

  /* Le même numéro, joliment écrit pour l'affichage. */
  telephoneAffiche: "+32 497 54 11 75",

  email: "mabulleensucre@gmail.com",

  adresse: {
    /* « Wérihet », avec l'accent — c'est l'orthographe de la
       commune d'Oupeye, des Pages d'or et de ses propres
       affiches d'atelier. */
    rue: "Rue Wérihet 4",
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

  /* Les horaires que Katty tient elle-même à jour sur sa fiche
     Google. Ne pas les réécrire ici sans les avoir relus là-bas :
     c'est elle qui les modifie, pas nous.
     Le code jour/ouvre/ferme alimente aussi le schema.org. */
  horaires: [
    { jour: "Lundi", code: "Mo", heures: "Fermé", ouvre: null, ferme: null },
    { jour: "Mardi", code: "Tu", heures: "9h — 17h", ouvre: "09:00", ferme: "17:00" },
    { jour: "Mercredi", code: "We", heures: "9h — 17h", ouvre: "09:00", ferme: "17:00" },
    { jour: "Jeudi", code: "Th", heures: "9h — 17h", ouvre: "09:00", ferme: "17:00" },
    { jour: "Vendredi", code: "Fr", heures: "9h — 17h", ouvre: "09:00", ferme: "17:00" },
    { jour: "Samedi", code: "Sa", heures: "10h — 12h", ouvre: "10:00", ferme: "12:00" },
    { jour: "Dimanche", code: "Su", heures: "Fermé", ouvre: null, ferme: null },
  ],

  /* Son conseil, mot pour mot : « Pour toute commande, je
     conseille au plus tard 2 semaines à l'avance. Même si le
     délai est plus court, n'hésitez pas à tenter votre chance. » */
  delaiCommande: "2 semaines",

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
