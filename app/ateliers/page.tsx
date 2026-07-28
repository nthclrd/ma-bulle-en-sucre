import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePrestation } from "@/components/PagePrestation";
import { ListeAteliers } from "@/components/ListeAteliers";
import { CHAMPS_ATELIER } from "@/components/DemandeWhatsapp";
import { trouverPrestation } from "@/content/prestations";

export const metadata: Metadata = {
  title: "Ateliers gourmands",
  description:
    "Ateliers pâtisserie en petit groupe près de Liège : cupcakes, pâte à sucre, biscuits décorés. Enfants, adultes et anniversaires-ateliers.",
};

export default function PageAteliers() {
  const prestation = trouverPrestation("ateliers");
  if (!prestation) notFound();

  return (
    <PagePrestation
      prestation={prestation}
      champs={CHAMPS_ATELIER}
      enPlus={<ListeAteliers />}
    />
  );
}
