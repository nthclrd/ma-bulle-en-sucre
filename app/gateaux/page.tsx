import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePrestation } from "@/components/PagePrestation";
import { BonASavoir } from "@/components/BonASavoir";
import { CHAMPS_GATEAU } from "@/components/DemandeWhatsapp";
import { trouverPrestation } from "@/content/prestations";

export const metadata: Metadata = {
  title: "Gâteaux d'anniversaire sur mesure",
  description:
    "Gâteaux d'anniversaire, de baptême et de communion, montés et décorés à la crème dans l'atelier de Katty à Hermalle-sous-Argenteau, près de Liège. Devis gratuit par WhatsApp.",
  alternates: { canonical: "/gateaux" },
};

export default function PageGateaux() {
  const prestation = trouverPrestation("gateaux");
  if (!prestation) notFound();

  return (
    <PagePrestation
      prestation={prestation}
      champs={CHAMPS_GATEAU}
      enPlus={<BonASavoir />}
    />
  );
}
