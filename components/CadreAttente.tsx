/* ============================================================
   Le cadre d'attente.
   Tant qu'une photo n'a pas été déposée dans public/photos/, on
   affiche ceci plutôt qu'un trou. Un site sans photos doit avoir
   l'air d'un site qui attend ses photos, pas d'un site cassé.

   Il disparaît de lui-même dès que le dossier se remplit.
   ============================================================ */

const TEINTES = [
  ["#e2f0ea", "#c4e1d6"],
  ["#f7e3e3", "#edc7c7"],
  ["#faf6ee", "#e8dbc4"],
  ["#e7f2ed", "#9ccbba"],
] as const;

export function CadreAttente({
  index = 0,
  legende,
  className = "",
}: {
  index?: number;
  legende?: string;
  className?: string;
}) {
  const [clair, fonce] = TEINTES[index % TEINTES.length];
  const rotation = (index * 37) % 360;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(${rotation}deg, ${clair} 0%, ${fonce} 100%)`,
      }}
      aria-hidden={!legende}
    >
      {/* Une bulle, comme dans le logo. */}
      <svg
        viewBox="0 0 120 120"
        className="h-16 w-16 opacity-45"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        style={{ color: "var(--color-sauge-700)" }}
      >
        <circle cx="60" cy="60" r="34" />
        <circle cx="48" cy="48" r="7" fill="currentColor" stroke="none" opacity="0.5" />
      </svg>

      {legende ? (
        <span className="absolute bottom-3 left-4 right-4 truncate font-sans text-[11px] uppercase tracking-[0.18em] text-sauge-700/70">
          {legende}
        </span>
      ) : null}
    </div>
  );
}
