import type { Metadata } from "next";
import { Ambiance } from "@/components/Ambiance";
import { GalerieFiltree } from "@/components/GalerieFiltree";
import { Reveal } from "@/components/Reveal";
import { DemandeWhatsapp, CHAMPS_LIBRE } from "@/components/DemandeWhatsapp";
import { categoriesDisponibles, toutesLesPhotos } from "@/lib/galerie";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Galerie",
  description:
    "Les créations de Ma Bulle en Sucre : gâteaux sur mesure, wedding cakes, cupcakes, biscuits décorés et ateliers.",
};

export default function PageGalerie() {
  const photos = toutesLesPhotos();
  const categories = categoriesDisponibles();

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-12 pt-32 sm:px-8 sm:pt-40">
        <Ambiance />

        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.22em] text-sauge-600">
              <span className="h-px w-8 bg-or-400" />
              Galerie
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.06] text-sauge-900 texte-equilibre">
              Ce qui est sorti de l'atelier
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-sauge-700 texte-joli">
              Chaque pièce a été pensée pour une personne et une occasion. Servez-vous
              y comme d'une source d'idées : votre gâteau, lui, n'existera qu'une fois.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <GalerieFiltree photos={photos} categories={categories} />
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8 sm:pb-32">
        <DemandeWhatsapp
          sujet="une création vue dans votre galerie"
          champs={CHAMPS_LIBRE}
          titre="Une photo vous a tapé dans l'œil ?"
          chapo={`Décrivez-moi celle qui vous plaît, et on part de là pour construire la vôtre. ${site.nom} ne refait jamais deux fois le même gâteau à l'identique.`}
        />
      </section>
    </>
  );
}
