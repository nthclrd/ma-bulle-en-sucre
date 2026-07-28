import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePrestation } from "@/components/PagePrestation";
import { ListeAteliers } from "@/components/ListeAteliers";
import { CHAMPS_ATELIER } from "@/components/DemandeWhatsapp";
import { trouverPrestation } from "@/content/prestations";

export const metadata: Metadata = {
  title: "Atelier pâtisserie pour enfants",
  description:
    "L'Atelier Cupcakes & Meringues, une après-midi de 13h à 16h30 à Hermalle-sous-Argenteau, près de Liège. Uniquement pour les enfants, 60 € par enfant, et ils repartent avec toutes leurs créations.",
  alternates: { canonical: "/ateliers" },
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
