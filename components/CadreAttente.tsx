/* ============================================================
   LE CADRE D'ATTENTE
   Tant qu'une photo n'a pas été déposée dans public/photos/, on
   affiche ceci plutôt qu'un trou. Un site sans photos doit avoir
   l'air d'un site qui attend ses photos, pas d'un site cassé.

   Il reprend le plateau vide et la bulle au trait : c'est le
   même vocabulaire que le reste du site, en creux.
   Il disparaît de lui-même dès que le dossier se remplit.
   ============================================================ */

export function CadreAttente({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 border border-dashed border-trait-fort bg-fond ${className}`}
    >
      <BulleAuTrait className="h-12 w-12 text-trait-fort" />
      <span className="text-etiquette uppercase text-encre-doux">
        Photo à venir
      </span>
    </div>
  );
}

/* La bulle du logo, redessinée au trait — le même monogramme que
   le favicon, en creux. Sert de marque des états vides. */
export function BulleAuTrait({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="17" strokeWidth="1" />
      <path
        d="M14.6 19.8a10.4 10.4 0 0 1 5.6-5.4"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
