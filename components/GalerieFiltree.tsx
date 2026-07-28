"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { Photo } from "@/lib/galerie";
import { Galerie } from "./Galerie";

/* ============================================================
   La galerie complète, avec ses filtres.
   Les onglets se construisent à partir des dossiers présents
   dans public/photos/ : créer un dossier crée l'onglet.
   ============================================================ */

const NOMS: Record<string, string> = {
  gateaux: "Gâteaux",
  mariages: "Mariages",
  ateliers: "Ateliers",
  saisons: "Créations de saison",
  cupcakes: "Cupcakes",
  biscuits: "Biscuits",
};

function joliNom(categorie: string): string {
  return (
    NOMS[categorie] ??
    categorie.charAt(0).toUpperCase() + categorie.slice(1).replace(/-/g, " ")
  );
}

export function GalerieFiltree({
  photos,
  categories,
}: {
  photos: Photo[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>("tout");

  const visibles =
    active === "tout" ? photos : photos.filter((p) => p.categorie === active);

  /* Sans photos, les filtres n'ont rien à filtrer. */
  if (photos.length === 0) {
    return <Galerie photos={[]} attendus={9} />;
  }

  const onglets = ["tout", ...categories];

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {onglets.map((onglet) => {
          const choisi = active === onglet;

          return (
            <button
              key={onglet}
              type="button"
              onClick={() => setActive(onglet)}
              className={`relative rounded-full px-5 py-2.5 font-sans text-[13px] transition-colors duration-200 ${
                choisi ? "text-creme-50" : "text-sauge-700 hover:text-sauge-900"
              }`}
            >
              {/* La pastille glisse d'un onglet à l'autre au lieu
                  de disparaître et réapparaître. */}
              {choisi ? (
                <motion.span
                  layoutId="onglet-actif"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-sauge-700"
                />
              ) : (
                <span className="absolute inset-0 rounded-full border border-sauge-200" />
              )}
              <span className="relative">
                {onglet === "tout" ? "Tout voir" : joliNom(onglet)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10">
        {visibles.length > 0 ? (
          <Galerie key={active} photos={visibles} />
        ) : (
          <p className="rounded-3xl border border-dashed border-sauge-300 p-12 text-center text-[15px] text-sauge-600">
            Rien dans cette catégorie pour le moment.
          </p>
        )}
      </div>
    </>
  );
}
