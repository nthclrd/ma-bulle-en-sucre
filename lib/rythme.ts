/* ============================================================
   LE RYTHME DES ENTRÉES
   Trois éléments au maximum se posent l'un après l'autre, 60 ms
   d'écart. Le quatrième arrive avec le troisième : au-delà, une
   cascade cesse d'être un rythme et devient une attente.

   Vit ici, et pas dans components/Pose.tsx, parce que ce dernier
   est un composant client : une fonction exportée depuis un
   fichier « use client » ne peut pas être appelée côté serveur.
   ============================================================ */

export function delaiCascade(index: number): number {
  return Math.min(index, 3) * 0.06;
}
