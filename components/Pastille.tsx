/* ============================================================
   LA PASTILLE
   Le disque de 6 px : la bulle, en miniature. C'est la plus
   petite unité du vocabulaire graphique, et elle sert partout —
   dans les boutons, devant les étiquettes, et comme unique
   emploi coloré des accents de saison.

   Purement décorative : elle est toujours masquée aux lecteurs
   d'écran, le texte à côté dit déjà ce qu'il faut.
   ============================================================ */

export function Pastille({
  className = "",
  /* Couleur imposée — réservé aux accents de content/saisons.json,
     qui ne sont pas dans la palette et changent chaque saison. */
  couleur,
}: {
  className?: string;
  couleur?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`h-1.5 w-1.5 shrink-0 rounded-full ${className}`}
      style={couleur ? { backgroundColor: couleur } : undefined}
    />
  );
}
