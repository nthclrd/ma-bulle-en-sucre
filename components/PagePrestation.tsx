import type { ReactNode } from "react";
import type { Prestation } from "@/content/prestations";
import { photosDe, photoPrincipale } from "@/lib/galerie";
import { DemandeWhatsapp, type Champ } from "./DemandeWhatsapp";
import { Galerie } from "./Galerie";
import { Plateau } from "./Plateau";
import { Pose } from "./Pose";
import { delaiCascade } from "@/lib/rythme";
import { Titre } from "./Titre";
import { typoFr } from "@/lib/typo";

/* ============================================================
   Le gabarit commun aux pages de prestation.
   Les trois univers partagent la même charpente — seul le
   contenu change. Ce qui leur est propre passe par « enPlus ».

   La transgression de la page est ici : la photo d'ouverture
   sort de la colonne et file jusqu'au bord de l'écran. Le décor
   déborde toujours du plateau. Une fois par page, pas deux.
   ============================================================ */

const MARGE_GAUCHE = "lg:pl-[max(2rem,calc((100vw-73.75rem)/2+2rem))]";

export function PagePrestation({
  prestation,
  champs,
  enPlus,
}: {
  prestation: Prestation;
  champs?: Champ[];
  /* Bloc inséré avant la galerie — les dates d'ateliers, par exemple. */
  enPlus?: ReactNode;
}) {
  const photos = photosDe(prestation.dossierPhotos);
  const ouverture = photoPrincipale(photos);

  return (
    <>
      {/* ── L'ouverture ─────────────────────────────────────── */}
      <section className="grid items-end gap-10 pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pt-20">
        <div className={`px-5 sm:px-8 ${MARGE_GAUCHE}`}>
          <p className="text-etiquette uppercase text-encre-doux">
            {typoFr(prestation.nom)}
          </p>
          <h1 className="mt-5 max-w-[13ch] text-affiche texte-equilibre">
            {typoFr(prestation.titre)}
          </h1>
          <p className="mt-8 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
            {typoFr(prestation.intro)}
          </p>
        </div>

        <Pose className="pl-5 sm:pl-8 lg:pl-0">
          <Plateau
            photo={ouverture}
            priorite
            /* En grand écran, la hauteur est bornée : sinon un
               portrait 4/5 qui déborde jusqu'au bord occuperait
               tout l'écran et le titre passerait sous la ligne
               de flottaison. */
            hauteur="aspect-[4/5] lg:aspect-auto lg:h-[30rem]"
            tailles="(max-width: 1024px) 100vw, 52vw"
          />
        </Pose>
      </section>

      {/* ── Ce que ça comprend ──────────────────────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-x-16 sm:grid-cols-2">
          {prestation.points.map((point, i) => (
            <Pose key={point.titre} delai={delaiCascade(i)}>
              <div className="ligne-pose py-8">
                <h2 className="text-t2">{typoFr(point.titre)}</h2>
                <p className="mt-3 max-w-[52ch] text-corps text-encre-doux texte-joli">
                  {typoFr(point.texte)}
                </p>
              </div>
            </Pose>
          ))}
        </div>

        {prestation.reperes || prestation.motPrix ? (
          <Pose>
            <div className="mt-20 bg-plateau px-6 py-10 sm:px-12 sm:py-14">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
                <div>
                  <h2 className="text-t2">Les tarifs</h2>
                  <p className="mt-4 max-w-[42ch] text-corps text-encre-doux texte-joli">
                    {typoFr(
                      prestation.motPrix ??
                        "Chaque pièce est chiffrée après notre échange. Le devis est gratuit et sans engagement.",
                    )}
                  </p>
                </div>

                <dl>
                  {prestation.reperes?.map((repere) => (
                    <div
                      key={repere.libelle}
                      className="ligne-pose flex items-baseline justify-between gap-6 py-4"
                    >
                      <dt className="text-corps-l">{typoFr(repere.libelle)}</dt>
                      <dd
                        className="whitespace-nowrap en-titre text-prix"
                        data-chiffres
                      >
                        {repere.prix}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Pose>
        ) : null}
      </section>

      {enPlus}

      {/* ── La galerie de l'univers ─────────────────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <Titre
          titre="Quelques réalisations"
          chapo="Toutes sorties de cet atelier. Elles sont là pour donner des idées, pas pour être refaites à l'identique."
        />
        <div className="mt-12">
          <Galerie photos={photos} attendus={6} />
        </div>
      </section>

      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <DemandeWhatsapp sujet={prestation.sujetDemande} champs={champs} />
      </section>
    </>
  );
}
