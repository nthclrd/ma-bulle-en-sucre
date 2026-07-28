import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePrestation } from "@/components/PagePrestation";
import { CHAMPS_MARIAGE } from "@/components/DemandeWhatsapp";
import { trouverPrestation } from "@/content/prestations";

export const metadata: Metadata = {
  title: "Wedding cakes et sweet tables",
  description:
    "Wedding cakes et sweet tables sur mesure près de Liège : dégustation, accord avec votre décoration, livraison et installation sur place.",
};

export default function PageMariages() {
  const prestation = trouverPrestation("mariages");
  if (!prestation) notFound();

  return <PagePrestation prestation={prestation} champs={CHAMPS_MARIAGE} />;
}
