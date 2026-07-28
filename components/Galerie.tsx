"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Photo } from "@/lib/galerie";
import { CadreAttente } from "./CadreAttente";

/* ============================================================
   LA GALERIE
   Une étagère de plateaux, tous au même format, et une
   visionneuse au clic.

   Une grille régulière plutôt qu'une mosaïque : la mosaïque en
   colonnes remplit de haut en bas, ce qui casse l'ordre voulu
   par les préfixes 01-, 02-, 03- des noms de fichiers. Ici, la
   lecture va de gauche à droite, comme prévu — et tous les
   socles s'alignent, ce qui fait la série.

   S'il n'y a pas encore de photos, on montre des plateaux vides
   — le nombre passé en « attendus ».
   ============================================================ */

const COURBE = [0.16, 0.84, 0.24, 1] as const;

export function Galerie({
  photos,
  attendus = 6,
}: {
  photos: Photo[];
  attendus?: number;
}) {
  const [index, setIndex] = useState<number | null>(null);

  const fermer = useCallback(() => setIndex(null), []);
  const suivante = useCallback(
    () => setIndex((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length],
  );
  const precedente = useCallback(
    () =>
      setIndex((i) =>
        i === null ? null : (i - 1 + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;

    function auClavier(e: KeyboardEvent) {
      if (e.key === "Escape") fermer();
      if (e.key === "ArrowRight") suivante();
      if (e.key === "ArrowLeft") precedente();
    }

    document.addEventListener("keydown", auClavier);
    /* Bloqué sur <html>, pas sur <body> : voir Nav.tsx. */
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", auClavier);
      document.documentElement.style.overflow = "";
    };
  }, [index, fermer, suivante, precedente]);

  const grille = "grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6";

  if (photos.length === 0) {
    return (
      <div className={grille}>
        {Array.from({ length: attendus }).map((_, i) => (
          <figure key={i} className="socle">
            <CadreAttente className="aspect-[4/5]" />
          </figure>
        ))}
      </div>
    );
  }

  const active = index === null ? null : photos[index];

  return (
    <>
      <div className={grille}>
        {photos.map((photo, i) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: -10, scale: 1.012 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.62,
              delay: Math.min(i % 3, 3) * 0.06,
              ease: COURBE,
            }}
            className="groupe-pose block w-full cursor-zoom-in text-left"
          >
            <span className="socle block">
              {/* Format unique : c'est le plateau qui fait la série. */}
              <span className="relative block aspect-[4/5] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.legende || "Création de Ma Bulle en Sucre"}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover"
                />
              </span>
              <span className="block pt-3 text-petit text-encre-doux">
                {photo.legende}
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: COURBE }}
            onClick={fermer}
            role="dialog"
            aria-modal="true"
            aria-label={active.legende || "Photo agrandie"}
            className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-encre/95 p-4 sm:p-10"
          >
            {/* Même en grand, la photo garde son plateau. */}
            <motion.figure
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: COURBE }}
              className="socle w-auto max-w-full cursor-default px-3 pt-3"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.legende || "Création de Ma Bulle en Sucre"}
                width={1400}
                height={1750}
                sizes="(max-width: 1024px) 100vw, 700px"
                className="max-h-[72vh] w-auto max-w-full object-contain"
                priority
              />
              {active.legende ? (
                <figcaption className="max-w-[40ch] pt-3 text-petit text-encre-doux">
                  {active.legende}
                </figcaption>
              ) : null}
            </motion.figure>

            <BoutonVisionneuse
              cote="gauche"
              label="Photo précédente"
              onClick={precedente}
            />
            <BoutonVisionneuse
              cote="droite"
              label="Photo suivante"
              onClick={suivante}
            />

            <button
              type="button"
              onClick={fermer}
              aria-label="Fermer"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-plaque text-plateau/70 transition-colors duration-[var(--duree-vif)] hover:bg-plateau/10 hover:text-plateau sm:right-8 sm:top-8"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function BoutonVisionneuse({
  cote,
  label,
  onClick,
}: {
  cote: "gauche" | "droite";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-plaque text-plateau/70 transition-colors duration-[var(--duree-vif)] hover:bg-plateau/10 hover:text-plateau sm:flex ${
        cote === "gauche" ? "left-4 sm:left-8" : "right-4 sm:right-8"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${cote === "droite" ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
