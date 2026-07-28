"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/* ============================================================
   POSER
   Le seul mouvement d'entrée du site. L'élément descend de dix
   pixels sur sa ligne et s'y arrête net — le geste de la main
   qui dépose le carton à gâteau sur la table.

   Il ne monte pas en fondu : c'était le tic de l'ancien site,
   appliqué à tous les blocs de toutes les pages sans distinction.

   Règle d'emploi : on ne pose que ce qui porte la hiérarchie —
   le premier bloc d'une section, et les photos. Un paragraphe
   qui suit un titre déjà posé n'anime pas.
   ============================================================ */

const COURBE = [0.16, 0.84, 0.24, 1] as const;

export function Pose({
  children,
  /* Décalage en secondes. Plafonné à 0,18 s par la cascade :
     au-delà, ce n'est plus un rythme, c'est une attente. */
  delai = 0,
  className,
}: {
  children: ReactNode;
  delai?: number;
  className?: string;
}) {
  const sobre = useReducedMotion();

  if (sobre) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: -10, scale: 1.012 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.62, delay: delai, ease: COURBE }}
    >
      {children}
    </motion.div>
  );
}
