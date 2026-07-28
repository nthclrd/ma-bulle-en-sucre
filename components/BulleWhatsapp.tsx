"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { lienWhatsapp, site } from "@/content/site";

/* ============================================================
   LE RACCOURCI FLOTTANT
   Le seul disque plein du site — et c'est justifié : c'est une
   bulle. Encre, glyphe blanc, une plaque de texte accrochée à
   gauche sur grand écran.

   Ce qui a disparu : la pastille verte de la marque WhatsApp,
   son halo flouté et sa respiration perpétuelle. La
   reconnaissance passe par le glyphe, pas par une couleur
   empruntée à quelqu'un d'autre.

   Il n'apparaît qu'une fois la première section passée :
   proposer d'écrire avant d'avoir montré le travail, c'est
   mettre la charrue avant les bœufs.
   ============================================================ */

const COURBE = [0.16, 0.84, 0.24, 1] as const;

export function BulleWhatsapp() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 700));

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={lienWhatsapp(
            `Bonjour ${site.nom} ! Je vous écris depuis votre site.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.38, ease: COURBE }}
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-8 sm:right-8"
        >
          {/* Plaque claire et disque framboise : les deux tiennent
              aussi bien sur le papier que sur l'encre du pied de
              page, au-dessus duquel la bulle finit par passer. */}
          <span className="hidden rounded-plaque border border-trait bg-plateau px-4 py-2.5 text-petit font-semibold text-encre lg:block">
            Contactez-moi sur WhatsApp
          </span>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-framboise-700 text-plateau transition-colors duration-[var(--duree-vif)] ease-pose group-hover:bg-framboise-800">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.02a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.7.97.99-3.62-.23-.37a9.8 9.8 0 0 1-1.5-5.24c0-5.4 4.4-9.8 9.82-9.8a9.75 9.75 0 0 1 6.94 2.88 9.75 9.75 0 0 1 2.87 6.94c0 5.4-4.4 9.81-9.82 9.81M20.52 3.45A11.7 11.7 0 0 0 12.05 0C5.55 0 .26 5.29.26 11.79c0 2.08.54 4.11 1.58 5.9L.16 24l6.45-1.69a11.75 11.75 0 0 0 5.44 1.38h.01c6.5 0 11.79-5.29 11.79-11.79 0-3.15-1.23-6.11-3.45-8.34" />
            </svg>
            <span className="sr-only">Contactez-moi sur WhatsApp</span>
          </span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
