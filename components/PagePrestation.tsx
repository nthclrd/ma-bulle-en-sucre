import Image from "next/image";
import type { ReactNode } from "react";
import type { Prestation } from "@/content/prestations";
import { photosDe } from "@/lib/galerie";
import { Ambiance } from "./Ambiance";
import { CadreAttente } from "./CadreAttente";
import { DemandeWhatsapp, type Champ } from "./DemandeWhatsapp";
import { Galerie } from "./Galerie";
import { Reveal } from "./Reveal";
import { TitreSection } from "./TitreSection";

/* ============================================================
   Le gabarit commun aux pages de prestation.
   Les trois univers partagent la même charpente — seul le
   contenu change. Ce qui leur est propre passe par « enPlus ».
   ============================================================ */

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

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
        <Ambiance variante={prestation.slug === "mariages" ? "poudre" : "sauge"} />

        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.22em] text-sauge-600">
              <span className="h-px w-8 bg-or-400" />
              {prestation.nom}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.06] text-sauge-900 texte-equilibre">
              {prestation.titre}
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-sauge-700 texte-joli">
              {prestation.intro}
            </p>
          </Reveal>

          <Reveal delai={0.12}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(38,64,58,0.45)]">
              {photos[0] ? (
                <Image
                  src={photos[0].src}
                  alt={prestation.nom}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              ) : (
                <CadreAttente index={2} className="h-full w-full" />
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Ce que ça comprend ──────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {prestation.points.map((point, i) => (
            <Reveal key={point.titre} delai={i * 0.07}>
              <div className="border-t border-sauge-200 pt-6">
                <h2 className="font-display text-2xl text-sauge-900">{point.titre}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-sauge-700 texte-joli">
                  {point.texte}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {prestation.reperes ? (
          <Reveal delai={0.1}>
            <div className="mt-20 rounded-3xl border border-sauge-100 bg-creme-100 p-8 sm:p-10">
              <h2 className="font-display text-2xl text-sauge-900">
                Pour se donner une idée
              </h2>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-sauge-600">
                Des ordres de grandeur, pas des tarifs fermes : le prix dépend
                surtout du décor et du temps de travail. Le devis, lui, est
                gratuit et sans engagement.
              </p>

              <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {prestation.reperes.map((repere) => (
                  <div
                    key={repere.libelle}
                    className="flex items-baseline justify-between gap-4 border-b border-sauge-200/70 pb-3"
                  >
                    <dt className="text-[15px] text-sauge-800">{repere.libelle}</dt>
                    <dd className="whitespace-nowrap font-display text-lg text-sauge-700">
                      {repere.prix}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        ) : null}
      </section>

      {enPlus}

      {/* ── La galerie de l'univers ─────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <TitreSection surtitre="En images" titre="Quelques réalisations" />
        <div className="mt-14">
          <Galerie photos={photos} attendus={6} />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8 sm:pb-32">
        <DemandeWhatsapp sujet={prestation.sujetDemande} champs={champs} />
      </section>
    </>
  );
}
