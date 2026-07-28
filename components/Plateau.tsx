import Image from "next/image";
import type { Photo } from "@/lib/galerie";
import { CadreAttente } from "./CadreAttente";

/* ============================================================
   LE PLATEAU
   La façon dont ce site montre une photo, et la seule.

   Chaque pièce quitte l'atelier posée sur son cake board blanc.
   Ici, chaque photo est posée sur un plateau blanc qui dépasse
   par le bas — jamais sur les côtés, jamais en haut : ce serait
   un polaroïd. La légende s'écrit sur ce débord.

   C'est ce qui transforme vingt-six photos de smartphone,
   prises à des qualités très inégales, en une série.
   ============================================================ */

const PROPORTIONS = {
  portrait: "aspect-[4/5]",
  carre: "aspect-square",
} as const;

export function Plateau({
  photo,
  /* Force le format ; sinon on suit les proportions du fichier. */
  format,
  /* Remplace les proportions par une hauteur imposée — réservé
     aux visuels qui débordent, où le 4/5 mangerait tout l'écran. */
  hauteur,
  /* Ce que next/image doit charger selon la place occupée. */
  tailles = "(max-width: 640px) 100vw, 45vw",
  priorite = false,
  legende = true,
  className = "",
}: {
  photo?: Photo;
  format?: "portrait" | "carre";
  hauteur?: string;
  tailles?: string;
  priorite?: boolean;
  legende?: boolean;
  className?: string;
}) {
  const proportion =
    hauteur ?? PROPORTIONS[format ?? photo?.format ?? "portrait"];

  return (
    <figure className={`groupe-pose ${className}`}>
      <div className="socle">
        <div className={`relative overflow-hidden ${proportion}`}>
          {photo ? (
            <Image
              src={photo.src}
              alt={photo.legende || "Une création de Ma Bulle en Sucre"}
              fill
              priority={priorite}
              sizes={tailles}
              className="object-cover"
            />
          ) : (
            <CadreAttente className="h-full w-full" />
          )}
        </div>

        {/* Sans photo, c'est le cadre d'attente qui parle : on ne
            répète pas « photo à venir » deux fois. */}
        {legende && photo?.legende ? (
          <figcaption className="pt-3 text-petit text-encre-doux">
            {photo.legende}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}
