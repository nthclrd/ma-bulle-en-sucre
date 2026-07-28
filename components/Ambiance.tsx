/* ============================================================
   La couche ambiante.
   Des lavis aquarelle qui dérivent très lentement en fond. On ne
   les remarque pas consciemment — c'est le but : ils empêchent
   la page d'avoir l'air figée sans jamais attirer l'œil.

   Pur CSS, aucune animation JavaScript : le processeur reste
   disponible pour le reste, et « prefers-reduced-motion »
   les fige automatiquement.
   ============================================================ */

export function Ambiance({ variante = "sauge" }: { variante?: "sauge" | "poudre" }) {
  const teintes =
    variante === "poudre"
      ? ["var(--color-poudre-200)", "var(--color-sauge-100)"]
      : ["var(--color-sauge-100)", "var(--color-poudre-200)"];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="anim-derive absolute -left-[15%] -top-[20%] h-[560px] w-[560px] rounded-full opacity-60 blur-[90px]"
        style={{ background: teintes[0] }}
      />
      <div
        className="anim-derive absolute -right-[10%] top-[25%] h-[440px] w-[440px] rounded-full opacity-45 blur-[100px]"
        style={{ background: teintes[1], animationDelay: "-9s", animationDuration: "32s" }}
      />
      <div
        className="anim-derive absolute bottom-[-15%] left-[30%] h-[380px] w-[380px] rounded-full opacity-40 blur-[110px]"
        style={{ background: "var(--color-creme-300)", animationDelay: "-17s", animationDuration: "38s" }}
      />
    </div>
  );
}
