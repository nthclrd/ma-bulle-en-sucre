import type { Metadata } from "next";
import { EtiquetteChantier, NoteChantier } from "@/components/Chantier";
import { GalerieFiltree } from "@/components/GalerieFiltree";
import { DemandeWhatsapp, CHAMPS_LIBRE } from "@/components/DemandeWhatsapp";
import { categoriesDisponibles, toutesLesPhotos } from "@/lib/galerie";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Galerie des créations",
  description:
    "Gâteaux d'anniversaire, pièces montées de mariage, number cakes, cupcakes, macarons et biscuits décorés : les pièces sorties de l'atelier de Ma Bulle en Sucre, à Hermalle-sous-Argenteau.",
  alternates: { canonical: "/galerie" },
};

export default function PageGalerie() {
  const photos = toutesLesPhotos();
  const categories = categoriesDisponibles();

  return (
    <>
      <section className="mx-auto max-w-[73.75rem] px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="text-etiquette uppercase text-encre-doux">Galerie</p>
          <EtiquetteChantier zone="galerie" />
        </div>
        <h1 className="mt-6 max-w-[13ch] text-affiche texte-equilibre">
          Tout ce qui est sorti d&rsquo;ici
        </h1>
        <p className="mt-8 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
          Chaque pièce a été pensée pour une personne et une occasion. Servez-vous
          y comme d&rsquo;une réserve d&rsquo;idées : la vôtre n&rsquo;existera
          qu&rsquo;une fois.
        </p>
        <NoteChantier zone="galerie" />
      </section>

      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <GalerieFiltree photos={photos} categories={categories} />
      </section>

      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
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
