"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { Photo } from "@/lib/galerie";
import { Galerie } from "./Galerie";
import { BulleAuTrait } from "./CadreAttente";
import { Pastille } from "./Pastille";

/* ============================================================
   La galerie complète, avec ses filtres.
   Les onglets se construisent à partir des dossiers présents
   dans public/photos/ : créer un dossier crée l'onglet.

   Les onglets sont des plaques, pas des pilules — et l'onglet
   actif est signalé par sa pastille, comme un bouton.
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
      <div className="ligne-pose flex flex-wrap gap-1 pt-4">
        {onglets.map((onglet) => {
          const choisi = active === onglet;

          return (
            <button
              key={onglet}
              type="button"
              onClick={() => setActive(onglet)}
              aria-pressed={choisi}
              className={`group/plaque relative inline-flex items-center gap-2.5 rounded-plaque px-4 py-2.5 text-petit font-semibold transition-colors duration-[var(--duree-vif)] ${
                choisi ? "text-plateau" : "text-encre-doux hover:text-encre"
              }`}
            >
              {choisi ? (
                <motion.span
                  layoutId="onglet-actif"
                  transition={{ duration: 0.32, ease: [0.16, 0.84, 0.24, 1] }}
                  className="absolute inset-0 rounded-plaque bg-encre"
                />
              ) : null}
              <Pastille
                className={`relative ${
                  choisi ? "bg-framboise-500" : "bg-trait-fort"
                }`}
              />
              <span className="relative">
                {onglet === "tout" ? "Tout voir" : joliNom(onglet)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12">
        {visibles.length > 0 ? (
          <Galerie key={active} photos={visibles} />
        ) : (
          <div className="socle flex flex-col items-center gap-4 py-20 text-center">
            <BulleAuTrait className="h-12 w-12 text-trait-fort" />
            <p className="text-corps text-encre-doux">
              Rien dans cette catégorie pour le moment.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
