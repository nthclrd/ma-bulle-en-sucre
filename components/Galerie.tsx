"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Photo } from "@/lib/galerie";
import { CadreAttente } from "./CadreAttente";

/* ============================================================
   LA GALERIE
   Grille en mosaïque, et une visionneuse au clic. La photo ne
   « saute » pas d'un état à l'autre : elle grandit depuis sa
   vignette jusqu'au plein écran, ce qui garde le repère visuel.

   S'il n'y a pas encore de photos, on montre des cadres
   d'attente — le nombre passé en « attendus ».
   ============================================================ */

const COURBE = [0.4, 0, 0.2, 1] as const;

/* Rythme de la mosaïque : certaines vignettes sont plus hautes,
   pour éviter la grille de damier. */
const HAUTEURS = ["h-64", "h-80", "h-72", "h-96", "h-72", "h-64"] as const;

export function Galerie({
  photos,
  attendus = 6,
  colonnes = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  photos: Photo[];
  attendus?: number;
  colonnes?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);

  const fermer = useCallback(() => setIndex(null), []);
  const suivante = useCallback(
    () => setIndex((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length],
  );
  const precedente = useCallback(
    () => setIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length)),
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
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", auClavier);
      document.body.style.overflow = "";
    };
  }, [index, fermer, suivante, precedente]);

  if (photos.length === 0) {
    return (
      <div className={`grid grid-cols-1 gap-4 ${colonnes}`}>
        {Array.from({ length: attendus }).map((_, i) => (
          <CadreAttente
            key={i}
            index={i}
            className={`rounded-2xl ${HAUTEURS[i % HAUTEURS.length]}`}
          />
        ))}
      </div>
    );
  }

  const active = index === null ? null : photos[index];

  return (
    <>
      <div className={`grid grid-cols-1 gap-4 ${colonnes}`}>
        {photos.map((photo, i) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.72,
              delay: Math.min((i % 6) * 0.06, 0.36),
              ease: [0.05, 0.7, 0.1, 1],
            }}
            className={`group relative cursor-zoom-in overflow-hidden rounded-2xl bg-sauge-100 ${
              HAUTEURS[i % HAUTEURS.length]
            }`}
          >
            <motion.div layoutId={`photo-${photo.src}`} className="absolute inset-0">
              <Image
                src={photo.src}
                alt={photo.legende || "Création de Ma Bulle en Sucre"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.06]"
              />
            </motion.div>

            {/* Le voile et la légende n'arrivent qu'au survol :
                la photo reste le sujet. */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sauge-900/65 via-sauge-900/5 to-transparent opacity-0 transition-opacity duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100" />

            {photo.legende ? (
              <span className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-2 text-left font-sans text-[13px] text-creme-50 opacity-0 transition-all duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-y-0 group-hover:opacity-100">
                {photo.legende}
              </span>
            ) : null}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: COURBE }}
            onClick={fermer}
            role="dialog"
            aria-modal="true"
            aria-label={active.legende || "Photo agrandie"}
            className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-sauge-900/92 p-4 backdrop-blur-sm sm:p-10"
          >
            <motion.div
              layoutId={`photo-${active.src}`}
              className="relative max-h-[82vh] w-full max-w-4xl"
              transition={{ duration: 0.48, ease: COURBE }}
            >
              <Image
                src={active.src}
                alt={active.legende || "Création de Ma Bulle en Sucre"}
                width={1600}
                height={1200}
                sizes="(max-width: 1024px) 100vw, 900px"
                className="max-h-[82vh] w-full rounded-xl object-contain"
                priority
              />
            </motion.div>

            {active.legende ? (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, delay: 0.16, ease: COURBE }}
                className="absolute bottom-6 left-0 right-0 text-center font-sans text-[13px] tracking-wide text-creme-100/85"
              >
                {active.legende}
              </motion.p>
            ) : null}

            <BoutonVisionneuse
              cote="gauche"
              label="Photo précédente"
              onClick={precedente}
            />
            <BoutonVisionneuse cote="droite" label="Photo suivante" onClick={suivante} />

            <button
              type="button"
              onClick={fermer}
              aria-label="Fermer"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-creme-100/70 transition-colors duration-200 hover:bg-white/10 hover:text-creme-50 sm:right-8 sm:top-8"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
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
      className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-creme-100/70 transition-colors duration-200 hover:bg-white/10 hover:text-creme-50 sm:flex ${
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
