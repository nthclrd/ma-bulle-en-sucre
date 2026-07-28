import Image from "next/image";
import { site } from "@/content/site";

/* ============================================================
   LA MARQUE — et la zone réservée du logo
   Le logo est un lavis vert d'eau ; le site est framboise. On ne
   mélange pas les deux : on les sépare, exactement comme elle le
   fait déjà sur ses boîtes, où le logo est une pastille ronde
   collée sur un bandeau de couleur.

   Le vert ne sort donc jamais de ce disque blanc. Aucun texte,
   aucun filet, aucun bouton du site n'est vert.
   En dessous de 40 px, on n'utilise pas le logo mais le
   monogramme dérivé — la bulle (app/icon.png).
   ============================================================ */

export function Marque({
  taille = 44,
  /* Le nom à côté du disque. Masqué dans les usages serrés. */
  avecNom = true,
  ton = "encre",
}: {
  taille?: number;
  avecNom?: boolean;
  ton?: "encre" | "plateau";
}) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className="disque-logo"
        style={{ width: taille, height: taille }}
        aria-hidden="true"
      >
        <Image
          src="/logo.jpg"
          alt=""
          width={taille * 2}
          height={taille * 2}
          /* Le cercle du logo est en retrait dans son fichier :
             on l'agrandit pour qu'il vienne épouser le disque
             blanc, avec la réserve de 12 % voulue par la charte. */
          className="h-full w-full scale-[1.24] object-cover"
          priority
        />
      </span>

      {/* Le nom grandit avec le disque : à 56 px de logo, un
          nom en text-t3 se met à ressembler à une légende
          collée à côté d'une image. */}
      {avecNom ? (
        <span
          className={`en-titre ${taille >= 56 ? "text-t2" : "text-t3"} ${
            ton === "plateau" ? "text-plateau" : "text-encre"
          }`}
        >
          {site.nom}
        </span>
      ) : null}
    </span>
  );
}
