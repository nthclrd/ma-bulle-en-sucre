"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/* ============================================================
   L'apparition au défilement.
   Une seule courbe, une seule distance, partout sur le site :
   c'est ce qui donne l'impression d'un ensemble cohérent plutôt
   que d'une collection d'effets.

   Personnalité « Premium » : montée courte, décélération longue,
   aucun rebond. L'élégance tient à la retenue.
   ============================================================ */

const COURBE = [0.05, 0.7, 0.1, 1] as const;

type Props = {
  children: ReactNode;
  /* Décalage en secondes — sert à cascader une série d'éléments. */
  delai?: number;
  /* Distance parcourue. 24px par défaut : assez pour être perçu,
     assez peu pour ne pas donner le mal de mer. */
  distance?: number;
  className?: string;
};

export function Reveal({
  children,
  delai = 0,
  distance = 24,
  className,
}: Props) {
  const sobre = useReducedMotion();

  if (sobre) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.72, delay: delai, ease: COURBE }}
    >
      {children}
    </motion.div>
  );
}

/* Cascade : chaque enfant part 70 ms après le précédent.
   Le total reste sous les 500 ms au-delà desquels une cascade
   cesse d'être élégante pour devenir une attente. */
export function RevealCascade({
  children,
  className,
  pas = 0.07,
  delai = 0,
}: {
  children: ReactNode[];
  className?: string;
  pas?: number;
  delai?: number;
}) {
  return (
    <div className={className}>
      {children.map((enfant, i) => (
        <Reveal key={i} delai={delai + Math.min(i * pas, 0.45)}>
          {enfant}
        </Reveal>
      ))}
    </div>
  );
}
