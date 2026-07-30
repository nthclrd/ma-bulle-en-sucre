import type { Metadata } from "next";
import { EtiquetteChantier, NoteChantier } from "@/components/Chantier";
import { DemandeWhatsapp, CHAMPS_LIBRE } from "@/components/DemandeWhatsapp";
import { Pastille } from "@/components/Pastille";
import { Plaque } from "@/components/Plaque";
import { Plateau } from "@/components/Plateau";
import { Pose } from "@/components/Pose";
import { delaiCascade } from "@/lib/rythme";
import { Titre } from "@/components/Titre";
import { lienWhatsapp, site } from "@/content/site";
import { dateEnFrancais, joursAvant } from "@/lib/dates";
import { photoExiste } from "@/lib/galerie";
import { saisonAlAffiche, saisons, type Saison } from "@/lib/saisons";
import { typoFr } from "@/lib/typo";

export const metadata: Metadata = {
  title: "La boutique du moment",
  description:
    "Halloween, Saint-Nicolas, Noël, Pâques, Fête des mères : les créations de saison de Ma Bulle en Sucre, à commander pendant leur courte fenêtre — après, il faut attendre l'année suivante.",
  alternates: { canonical: "/boutique" },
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
      <section className="mx-auto max-w-[73.75rem] px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="text-etiquette uppercase text-encre-doux">
            Boutique du moment
          </p>
          <EtiquetteChantier zone="boutique" />
        </div>
        <h1 className="mt-6 max-w-[14ch] text-affiche texte-equilibre">
          Ce qui ne dure qu&rsquo;une saison
        </h1>
        <p className="mt-8 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
          Quelques semaines par an, l&rsquo;atelier change de décor. Ces
          créations n&rsquo;existent que pendant leur fenêtre — après, il faut
          attendre l&rsquo;année suivante.
        </p>
        <NoteChantier zone="boutique" />
      </section>

      {affiche ? (
        <SaisonEnTete saison={affiche.saison} enCours={affiche.enCours} />
      ) : null}

      {aVenir.length > 0 ? (
        <section className="mx-auto max-w-[73.75rem] px-5 py-24 sm:px-8 sm:py-32">
          <Titre
            titre="Le reste de l'année"
            chapo="Notez les dates : les commandes de saison ferment tôt, parce que tout est fait à la main."
          />

          <ul className="mt-12">
            {aVenir.map((saison, i) => {
              const jours = joursAvant(saison.du);

              return (
                <Pose key={saison.id} delai={delaiCascade(i)}>
                  <li className="ligne-pose grid gap-3 py-8 lg:grid-cols-[12rem_1fr_14rem] lg:items-baseline lg:gap-12">
                    <p className="flex items-center gap-2.5 text-etiquette uppercase text-encre-doux">
                      <Pastille couleur={saison.accent} />
                      {saison.nom}
                    </p>

                    <div>
                      <h3 className="text-t2">{typoFr(saison.titre)}</h3>
                      <p className="mt-2 max-w-[54ch] text-corps text-encre-doux texte-joli">
                        {typoFr(saison.description)}
                      </p>
                    </div>

                    <p
                      className="text-petit text-encre-doux lg:text-right"
                      data-chiffres
                    >
                      Du {dateEnFrancais(saison.du, false)} au{" "}
                      {dateEnFrancais(saison.au)}
                      {jours > 0 ? (
                        <span className="block">
                          dans {jours} jour{jours > 1 ? "s" : ""}
                        </span>
                      ) : null}
                    </p>
                  </li>
                </Pose>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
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

/* ============================================================
   L'opération en tête d'affiche.
   L'accent de saison n'apparaît qu'en formes : la bande du haut,
   la pastille, le filet. Jamais en texte, jamais en fond de
   bouton — trois des six couleurs du fichier échoueraient au
   contraste. Voir BRANDING.md, « les six accents saisonniers ».
   ============================================================ */
function SaisonEnTete({
  saison,
  enCours,
}: {
  saison: Saison;
  enCours: boolean;
}) {
  const jours = joursAvant(saison.du);
  const photo = photoExiste(saison.photo)
    ? {
        src: `/photos/${saison.photo}`,
        legende: saison.titre,
        categorie: "saisons",
        format: "portrait" as const,
        grande: true,
      }
    : undefined;

  return (
    <section className="mx-auto max-w-[73.75rem] px-5 sm:px-8">
      <Pose>
        <div style={{ backgroundColor: saison.accentClair }}>
          <div
            aria-hidden="true"
            className="h-1 w-full"
            style={{ backgroundColor: saison.accent }}
          />

          <div className="grid gap-10 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <p className="flex items-center gap-2.5 text-etiquette uppercase text-encre-doux">
                <Pastille couleur={saison.accent} />
                {enCours ? "Commandes ouvertes" : "Bientôt"}
              </p>

              <h2 className="mt-4 max-w-[14ch] text-t1 texte-equilibre">
                {typoFr(saison.titre)}
              </h2>

              <div
                aria-hidden="true"
                className="mt-5 h-px w-16"
                style={{ backgroundColor: saison.accent }}
              />

              <p className="mt-5 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
                {typoFr(saison.description)}
              </p>

              <p className="mt-6 text-corps" data-chiffres>
                {enCours ? (
                  <>
                    Dernier jour pour commander :{" "}
                    <strong className="font-semibold">
                      {dateEnFrancais(saison.limiteCommande)}
                    </strong>
                    .
                  </>
                ) : (
                  <>
                    Ouverture le{" "}
                    <strong className="font-semibold">
                      {dateEnFrancais(saison.du)}
                    </strong>
                    {jours > 0 ? (
                      <>
                        {" "}
                        — dans {jours} jour{jours > 1 ? "s" : ""}
                      </>
                    ) : null}
                    .
                  </>
                )}
              </p>

              <ul className="mt-10">
                {saison.produits.map((produit) => (
                  <li
                    key={produit.nom}
                    className="ligne-pose flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-5"
                  >
                    <div className="min-w-0">
                      <p className="text-corps-l">{typoFr(produit.nom)}</p>
                      <p className="mt-1 text-petit text-encre-doux">
                        {typoFr(produit.detail)}
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* Largeur minimale + chiffres tabulaires :
                          la colonne de prix s'aligne. */}
                      <span
                        className="min-w-[6.5rem] whitespace-nowrap text-right en-titre text-prix"
                        data-chiffres
                      >
                        {produit.prix}
                      </span>
                      <Plaque
                        href={lienWhatsapp(
                          `Bonjour ${site.nom} ! Je souhaite commander « ${typoFr(produit.nom)} » de votre collection ${saison.nom}.`,
                        )}
                        className="whitespace-nowrap"
                      >
                        Commander
                      </Plaque>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <Plateau
              photo={photo}
              format="portrait"
              legende={false}
              tailles="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </Pose>
    </section>
  );
}
