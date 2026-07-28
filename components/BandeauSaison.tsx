import { dateEnFrancais, joursAvant } from "@/lib/dates";
import { saisonAlAffiche } from "@/lib/saisons";
import { Pose } from "./Pose";
import { Plaque } from "./Plaque";
import { typoFr } from "@/lib/typo";
import { Pastille } from "./Pastille";

/* ============================================================
   L'OPÉRATION DU MOMENT
   Ce bloc se remplit tout seul à partir des dates saisies dans
   content/saisons.json : Halloween prend la place de Pâques sans
   qu'on touche à quoi que ce soit.

   La règle chromatique du système : l'accent de saison ne porte
   jamais de texte et n'est jamais un fond de bouton. Trois des
   six couleurs du fichier échouent au contraste avec du blanc
   dessus — l'orange d'Halloween à 3,28. On ne lui confie donc
   que des formes : la bande du haut, la pastille, le filet.
   Le bouton reste encre. Quelle que soit la couleur qu'elle
   saisira l'an prochain, le système tient.
   ============================================================ */

export function BandeauSaison() {
  const affiche = saisonAlAffiche();
  if (!affiche) return null;

  const { saison, enCours } = affiche;
  const jours = joursAvant(saison.du);

  return (
    <Pose>
      <section
        className="overflow-hidden"
        style={{ backgroundColor: saison.accentClair }}
      >
        {/* La bande de 4 px : la seule place de l'accent en aplat. */}
        <div
          aria-hidden="true"
          className="h-1 w-full"
          style={{ backgroundColor: saison.accent }}
        />

        <div className="grid gap-8 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="flex items-center gap-2.5 text-etiquette uppercase text-encre-doux">
              <Pastille couleur={saison.accent} />
              {typoFr(saison.sousTitre)} · {enCours ? "commandes ouvertes" : "bientôt"}
            </p>

            <h2 className="mt-4 max-w-[14ch] text-t1 texte-equilibre">
              {typoFr(saison.titre)}
            </h2>

            {/* Le filet à l'accent : deuxième et dernière place. */}
            <div
              aria-hidden="true"
              className="mt-5 h-px w-16"
              style={{ backgroundColor: saison.accent }}
            />

            <p className="mt-5 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
              {typoFr(saison.description)}
            </p>
          </div>

          <div className="lg:pl-10">
            <p className="text-corps text-encre" data-chiffres>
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
                  Ouverture des commandes le{" "}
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

            <div className="mt-6">
              <Plaque href="/boutique" interne>
                {enCours ? "Découvrir la sélection" : "Voir ce qui arrive"}
              </Plaque>
            </div>
          </div>
        </div>
      </section>
    </Pose>
  );
}
