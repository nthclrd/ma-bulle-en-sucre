import { chantier, type ZoneChantier } from "@/content/chantier";
import { Pastille } from "./Pastille";
import { typoFr } from "@/lib/typo";

/* ============================================================
   L'ÉTIQUETTE DE CHANTIER
   Une pastille et deux mots, dans le même vocabulaire que les
   étiquettes « Complet » de l'agenda : on n'invente pas un badge
   de plus pour dire qu'une zone n'est pas finie.

   La pastille est dorée — l'or ne sert nulle part ailleurs comme
   signal, et le framboise est déjà pris par la marque et par les
   alertes. Une zone en travaux n'est ni l'un ni l'autre.

   Les deux composants lisent content/chantier.ts et ne rendent
   rien si la zone n'y figure plus : livrer un lot ne demande
   aucun passage dans les pages.
   ============================================================ */

export function EtiquetteChantier({ zone }: { zone: ZoneChantier }) {
  if (!chantier[zone]) return null;

  return (
    <span className="inline-flex items-center gap-2 text-etiquette uppercase text-encre-doux">
      <Pastille className="bg-or-400" />
      En cours
    </span>
  );
}

/* Ce qu'il reste à faire, en une phrase. Elle se pose sous le
   chapô de la section concernée : l'étiquette signale, celle-ci
   explique. */
export function NoteChantier({ zone }: { zone: ZoneChantier }) {
  const note = chantier[zone];
  if (!note) return null;

  return (
    <p className="mt-5 max-w-[58ch] border-l border-or-400 pl-4 text-petit text-encre-doux texte-joli">
      {typoFr(note)}
    </p>
  );
}
