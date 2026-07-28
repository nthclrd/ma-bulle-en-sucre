import type { Metadata } from "next";
import Image from "next/image";
import { Ambiance } from "@/components/Ambiance";
import { CadreAttente } from "@/components/CadreAttente";
import { DemandeWhatsapp, CHAMPS_LIBRE } from "@/components/DemandeWhatsapp";
import { Reveal } from "@/components/Reveal";
import { TitreSection } from "@/components/TitreSection";
import { lienWhatsapp, site } from "@/content/site";
import { dateEnFrancais, joursAvant } from "@/lib/dates";
import { photoExiste } from "@/lib/galerie";
import { saisonAlAffiche, saisons } from "@/lib/saisons";

export const metadata: Metadata = {
  title: "La boutique du moment",
  description:
    "Halloween, Saint-Nicolas, Noël, Pâques, Fête des mères : les créations de saison de Ma Bulle en Sucre, à commander pendant leur courte fenêtre.",
};

export default function PageBoutique() {
  const affiche = saisonAlAffiche();

  /* Le calendrier de l'année : tout sauf ce qui est déjà en tête
     d'affiche, et rien de terminé. */
  const aVenir = saisons
    .filter((s) => s.id !== affiche?.saison.id)
    .filter((s) => joursAvant(s.au) >= 0)
    .sort((a, b) => joursAvant(a.du) - joursAvant(b.du));

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-12 pt-32 sm:px-8 sm:pt-40">
        <Ambiance variante="poudre" />

        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.22em] text-sauge-600">
              <span className="h-px w-8 bg-or-400" />
              Boutique du moment
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.06] text-sauge-900 texte-equilibre">
              Les créations qui ne durent qu'une saison
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-sauge-700 texte-joli">
              Quelques semaines par an, l'atelier change de décor. Ces créations
              n'existent que pendant leur fenêtre — après, il faut attendre
              l'année suivante.
            </p>
          </Reveal>
        </div>
      </section>

      {affiche ? (
        <SaisonEnTete
          saison={affiche.saison}
          enCours={affiche.enCours}
          photoDisponible={photoExiste(affiche.saison.photo)}
        />
      ) : null}

      {aVenir.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <TitreSection
            surtitre="Le reste de l'année"
            titre="Ce qui arrive ensuite"
            chapo="Notez les dates : les commandes de saison ferment tôt, parce que tout est fait à la main."
          />

          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aVenir.map((saison, i) => {
              const jours = joursAvant(saison.du);

              return (
                <Reveal key={saison.id} delai={i * 0.07}>
                  <li
                    className="flex h-full flex-col rounded-3xl border p-7 transition-transform duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1"
                    style={{
                      backgroundColor: saison.accentClair,
                      borderColor: `${saison.accent}33`,
                    }}
                  >
                    <p
                      className="font-sans text-[11px] uppercase tracking-[0.18em]"
                      style={{ color: saison.accent }}
                    >
                      {saison.nom}
                    </p>
                    <h3 className="mt-3 font-display text-2xl text-sauge-900">
                      {saison.titre}
                    </h3>
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-sauge-800/80 texte-joli">
                      {saison.description}
                    </p>
                    <p className="mt-6 font-sans text-[13px] text-sauge-700">
                      Du {dateEnFrancais(saison.du, false)} au{" "}
                      {dateEnFrancais(saison.au)}
                      {jours > 0 ? (
                        <span className="block text-sauge-600">
                          Dans {jours} jour{jours > 1 ? "s" : ""}
                        </span>
                      ) : null}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8 sm:pb-32">
        <DemandeWhatsapp
          sujet="une commande de saison"
          champs={CHAMPS_LIBRE}
          titre="Une envie précise ?"
          chapo="Dites-moi ce qui vous ferait plaisir — même hors saison, on trouve souvent une solution."
        />
      </section>
    </>
  );
}

function SaisonEnTete({
  saison,
  enCours,
  photoDisponible,
}: {
  saison: (typeof saisons)[number];
  enCours: boolean;
  photoDisponible: boolean;
}) {
  const jours = joursAvant(saison.du);

  return (
    <section className="px-5 pb-8 sm:px-8">
      <Reveal>
        <div
          className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem]"
          style={{ backgroundColor: saison.accentClair }}
        >
          <div className="grid gap-0 lg:grid-cols-[1fr_0.85fr]">
            <div className="p-8 sm:p-12">
              <p
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-creme-50"
                style={{ backgroundColor: saison.accent }}
              >
                {enCours ? "Commandes ouvertes" : "Bientôt"}
              </p>

              <h2 className="mt-6 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-tight text-sauge-900">
                {saison.titre}
              </h2>

              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-sauge-800/85 texte-joli">
                {saison.description}
              </p>

              <p className="mt-6 font-sans text-[13px] text-sauge-700">
                {enCours ? (
                  <>
                    Dernier jour pour commander :{" "}
                    <strong className="font-medium">
                      {dateEnFrancais(saison.limiteCommande)}
                    </strong>
                  </>
                ) : (
                  <>
                    Ouverture le{" "}
                    <strong className="font-medium">
                      {dateEnFrancais(saison.du)}
                    </strong>
                    {jours > 0 ? ` — dans ${jours} jour${jours > 1 ? "s" : ""}` : null}
                  </>
                )}
              </p>

              <ul className="mt-9 space-y-3">
                {saison.produits.map((produit) => (
                  <li
                    key={produit.nom}
                    className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl bg-creme-50/70 px-5 py-4"
                  >
                    <div className="min-w-0">
                      <p className="font-sans text-[15px] text-sauge-900">
                        {produit.nom}
                      </p>
                      <p className="mt-0.5 font-sans text-[13px] text-sauge-600">
                        {produit.detail}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="whitespace-nowrap font-display text-lg text-sauge-800">
                        {produit.prix}
                      </span>
                      <a
                        href={lienWhatsapp(
                          `Bonjour ${site.nom} ! Je souhaite commander « ${produit.nom} » de votre collection ${saison.nom}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap rounded-full px-4 py-2 font-sans text-[13px] font-medium text-creme-50 transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5"
                        style={{ backgroundColor: saison.accent }}
                      >
                        Commander
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative min-h-[280px] lg:min-h-full">
              {photoDisponible ? (
                <Image
                  src={`/photos/${saison.photo}`}
                  alt={saison.titre}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              ) : (
                <CadreAttente index={1} className="h-full w-full" />
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
