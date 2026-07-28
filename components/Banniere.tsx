import Image from "next/image";
import { Pose } from "./Pose";
import { CadreAttente } from "./CadreAttente";
import { photosDe } from "@/lib/galerie";
import { site } from "@/content/site";

/* ============================================================
   LA BANNIÈRE
   Le grand visuel d'ouverture. Il traverse l'écran d'un bord à
   l'autre — c'est le premier aplat blanc de la page, et il est
   posé : aucune ombre, aucun flottement, il s'arrête net en bas
   sur sa ligne.

   Pourquoi une bande partagée et non une photo panoramique ?

   Parce que ses photos sont toutes en portrait — Instagram
   depuis cinq ans. La seule photo professionnelle d'elle fait
   1 202 × 1 608. Étirée sur toute la largeur d'un écran, elle
   serait floue ; recadrée en 21/9, il ne resterait qu'une bande
   de son buste, sans ses mains ni la poche à douille.

   Alors la photo garde une colonne à sa mesure — moins large que
   son fichier, donc nette — et le reste de la bande est un
   plateau blanc qui porte ses mots. La bande, elle, fait bien
   toute la largeur.
   ============================================================ */

export function Banniere({
  citation,
  signature,
  /* Le photographe, quand la photo n'est pas d'elle. */
  credit,
}: {
  citation: string;
  signature: string;
  credit?: string;
}) {
  /* Le premier fichier du dossier portrait. Tant qu'il est vide,
     le cadre d'attente occupe exactement la même place. */
  const photo = photosDe("portrait")[0];

  return (
    <Pose>
      {/* Le blanc traverse l'écran d'un bord à l'autre — c'est la
          bande. Mais rien de ce qu'elle contient ne touche les
          bords : photo et texte reposent sur la colonne du site,
          exactement comme la rangée de gâteaux et l'opération du
          moment.

          C'est le point qui clochait. La rangée démarre au bord
          gauche du texte, la bannière démarrait au bord de
          l'écran : deux départs différents à quelques pixels de
          distance, et l'œil bute dessus. Ici le blanc déborde, le
          contenu jamais. */}
      <section className="bg-plateau">
        <div className="mx-auto max-w-[73.75rem] px-5 sm:px-8">
          <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-x-14">
            {/* La photo, cadrée sur le haut du corps : le visage
                et les mains sont ce qui compte, le bas de la
                veste ne raconte rien.

                Elle touche le haut et le bas de la bande — jamais
                les côtés d'un côté seulement. Du blanc sur les
                quatre bords en ferait un polaroïd, ce que la
                charte interdit. */}
            <div className="relative aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
              {photo ? (
                <Image
                  src={photo.src}
                  alt={`${site.prenom}, pâtissière de ${site.nom}, dans son atelier`}
                  fill
                  /* Pas de « priority » : depuis que la rangée de
                     gâteaux passe devant, la bannière est sous la
                     ligne de flottaison. La précharger revenait à
                     faire passer une photo qu'on ne voit pas
                     encore devant celles qu'on voit déjà. */
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-[center_28%]"
                />
              ) : (
                <CadreAttente className="absolute inset-0" />
              )}
            </div>

            {/* Le plateau. Ses mots, en grand, sans guillemets
                décoratifs : la citation est déjà une citation.
                C'est le conteneur au-dessus qui cale sa fin sur
                celle des autres blocs — plus aucun calcul de
                marge ici. */}
            <div className="flex flex-col justify-center gap-8 py-14 sm:py-20">
              <p className="text-etiquette uppercase text-encre-doux">
                L&rsquo;atelier · {site.adresse.ville}
              </p>

              {/* « blockquote » n'est pas un titre au sens du
                  HTML : sans « en-titre » il tombe en Karla, et à
                  cette taille ça se voit tout de suite. */}
              <blockquote className="en-titre ponctuation-pendante max-w-[22ch] text-t1 texte-equilibre">
                {citation}
              </blockquote>

              <div className="ligne-pose flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pt-5">
                <p className="text-corps text-encre-doux">{signature}</p>
                {credit ? (
                  <p className="text-etiquette uppercase text-encre-doux">
                    Photo {credit}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Pose>
  );
}
