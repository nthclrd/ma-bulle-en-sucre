import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePrestation } from "@/components/PagePrestation";
import { CHAMPS_MARIAGE } from "@/components/DemandeWhatsapp";
import { trouverPrestation } from "@/content/prestations";

export const metadata: Metadata = {
  title: "Gâteau de mariage et buffet de desserts",
  description:
    "Pièce montée, buffet de desserts ou les deux, construits avec vous près de Liège : rendez-vous, dégustation pour choisir vos saveurs, et un gâteau accordé à votre thème et à vos couleurs.",
  alternates: { canonical: "/mariages" },
};

export default function PageMariages() {
  const prestation = trouverPrestation("mariages");
  if (!prestation) notFound();

  return <PagePrestation prestation={prestation} champs={CHAMPS_MARIAGE} />;
}
