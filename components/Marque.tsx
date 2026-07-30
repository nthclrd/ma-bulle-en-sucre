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
  /* La taille à partir du petit écran (40 rem). Sur un téléphone
     étroit — 320 px de large, ce qui existe encore — un disque de
     56 px et le nom en grand ne laissaient plus la place du bouton
     de menu, qui sortait de l'écran. Le disque garde donc sa
     mesure de barre au-dessus, et se resserre en dessous. */
  tailleLarge = taille,
  /* Le nom à côté du disque. Masqué dans les usages serrés. */
  avecNom = true,
  ton = "encre",
}: {
  taille?: number;
  tailleLarge?: number;
  avecNom?: boolean;
  ton?: "encre" | "plateau";
}) {
  /* Le fichier est servi au double du plus grand des deux
     disques : une seule image pour les deux mesures. */
  const cote = Math.max(taille, tailleLarge);

  return (
    <span
      className="inline-flex items-center gap-3"
      style={
        {
          "--marque": `${taille}px`,
          "--marque-large": `${tailleLarge}px`,
        } as React.CSSProperties
      }
    >
      <span
        className="disque-logo h-[var(--marque)] w-[var(--marque)] sm:h-[var(--marque-large)] sm:w-[var(--marque-large)]"
        aria-hidden="true"
      >
        <Image
          src="/logo.jpg"
          alt=""
          width={cote * 2}
          height={cote * 2}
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
            tailleLarge >= 56 ? "sm:text-t2" : "sm:text-t3"
          } ${ton === "plateau" ? "text-plateau" : "text-encre"}`}
        >
          {site.nom}
        </span>
      ) : null}
    </span>
  );
}
