import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePrestation } from "@/components/PagePrestation";
import { CHAMPS_GATEAU } from "@/components/DemandeWhatsapp";
import { trouverPrestation } from "@/content/prestations";

export const metadata: Metadata = {
  title: "Gâteaux sur mesure",
  description:
    "Gâteaux d'anniversaire, de baptême et de communion façonnés à la main à Hermalle-sous-Argenteau. Devis gratuit par WhatsApp.",
};

export default function PageGateaux() {
  const prestation = trouverPrestation("gateaux");
  if (!prestation) notFound();

  return <PagePrestation prestation={prestation} champs={CHAMPS_GATEAU} />;
}
