/* ============================================================
   Petits outils de date, partagés par les ateliers et les
   opérations saisonnières.

   Tout est ramené à minuit, heure locale : on compare des
   journées, jamais des instants. Sans ça, un atelier programmé
   le jour même disparaîtrait du site dès midi passé.
   ============================================================ */

const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

const MOIS_COURT = [
  "janv.", "févr.", "mars", "avril", "mai", "juin",
  "juil.", "août", "sept.", "oct.", "nov.", "déc.",
];

const JOURS = [
  "dimanche", "lundi", "mardi", "mercredi",
  "jeudi", "vendredi", "samedi",
];

/* Une date « 2026-10-11 » en millisecondes, à minuit. */
export function jour(iso: string): number {
  const [annee, mois, date] = iso.split("-").map(Number);
  return new Date(annee, mois - 1, date).getTime();
}

export function aujourdhui(): number {
  const maintenant = new Date();
  return new Date(
    maintenant.getFullYear(),
    maintenant.getMonth(),
    maintenant.getDate(),
  ).getTime();
}

export function joursAvant(iso: string): number {
  return Math.round((jour(iso) - aujourdhui()) / 86_400_000);
}

/* « 2026-10-01 » → « 1er octobre 2026 » */
export function dateEnFrancais(iso: string, avecAnnee = true): string {
  const [annee, mois, date] = iso.split("-").map(Number);
  const base = `${date === 1 ? "1er" : date} ${MOIS[mois - 1]}`;
  return avecAnnee ? `${base} ${annee}` : base;
}

/* Les morceaux d'une date, pour l'afficher façon page d'agenda. */
export function decomposerDate(iso: string) {
  const [annee, mois, date] = iso.split("-").map(Number);

  return {
    numero: String(date),
    mois: MOIS_COURT[mois - 1],
    annee: String(annee),
    jourSemaine: JOURS[new Date(annee, mois - 1, date).getDay()],
  };
}
