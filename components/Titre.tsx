import type { ReactNode } from "react";
import { Pose } from "./Pose";

/* ============================================================
   LE TITRE DE SECTION
   Une ligne de pose, un titre posé dessus, et c'est tout.

   Ce qui a disparu : le surtitre en petites capitales espacées,
   le filet doré, le chapô centré. Ce trio était répété onze fois
   sur l'ancien site et se transplante sur n'importe quel métier.

   Ce qui reste : la ligne. Le titre repose dessus, comme le
   gâteau sur son plateau.
   ============================================================ */

export function Titre({
  titre,
  chapo,
  /* Un lien aligné à droite, sur la même ligne de pose. */
  aparte,
  /* Une mention en petites capitales posée au-dessus du titre —
     l'étiquette de chantier, pour l'instant. Ce n'est pas le
     surtitre d'autrefois : il annonçait la section, celle-ci dit
     son état. */
  etiquette,
  /* « affiche » pour l'ouverture d'une page, « section » ailleurs. */
  rang = "section",
}: {
  titre: ReactNode;
  chapo?: ReactNode;
  aparte?: ReactNode;
  etiquette?: ReactNode;
  rang?: "affiche" | "section";
}) {
  const Balise = rang === "affiche" ? "h1" : "h2";

  return (
    <Pose>
      <div className="ligne-pose pt-6">
        {etiquette ? <div className="mb-4">{etiquette}</div> : null}

        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Balise
            className={`max-w-[16ch] texte-equilibre ${
              rang === "affiche" ? "text-affiche" : "text-t1"
            }`}
          >
            {titre}
          </Balise>
          {aparte ? <div className="shrink-0 pb-1">{aparte}</div> : null}
        </div>

        {chapo ? (
          <p className="mt-5 max-w-[62ch] text-corps-l text-encre-doux texte-joli">
            {chapo}
          </p>
        ) : null}
      </div>
    </Pose>
  );
}
