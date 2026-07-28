"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/* ============================================================
   LE RÉGLAGE GLOBAL DU MOUVEMENT
   « prefers-reduced-motion » coupe déjà les animations CSS. Mais
   les animations pilotées en JavaScript, elles, ne s'arrêtent
   pas toutes seules : il faut le dire à la bibliothèque.

   Une fois ce réglage posé ici, plus aucun composant n'a à s'en
   souvenir — et l'oubli d'un seul suffirait à trahir la promesse.
   ============================================================ */

export function ReglagesMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
