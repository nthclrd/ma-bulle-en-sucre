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
  /* Le format posé : plus large que haut, il montre la pièce et
     son plateau plutôt que de la découper. C'est celui des trois
     univers sur l'accueil — le carré les faisait ressembler à
     des vignettes de catalogue. */
  paysage: "aspect-[5/4]",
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
  /* Remplace la légende du fichier — pour nommer une pièce
     autrement que par son nom de fichier. */
  texte,
  className = "",
}: {
  photo?: Photo;
  format?: keyof typeof PROPORTIONS;
  hauteur?: string;
  tailles?: string;
  priorite?: boolean;
  legende?: boolean;
  texte?: React.ReactNode;
  className?: string;
}) {
  const proportion =
    hauteur ?? PROPORTIONS[format ?? photo?.format ?? "portrait"];

  const aUneLegende = legende && !!photo && !!(texte ?? photo.legende);

  /* Deux débords, une seule règle : le socle doit se lire comme
     un carton à gâteau. Avec une légende posée dessus, 20 px
     suffisent ; nu, il lui en faut 32 pour ne pas passer pour
     une marge oubliée. */
  const socle = aUneLegende ? "socle" : "socle socle-nu";

  return (
    <figure className={`groupe-pose ${className}`}>
      <div className={socle}>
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
            répète pas « photo à venir » deux fois. La légende se
            pose sur le socle, jamais sur l'image. */}
        {aUneLegende ? (
          <figcaption className="px-1 pt-3.5 text-petit text-encre-doux">
            {texte ?? photo?.legende}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}
