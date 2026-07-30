import { ateliersAVenir } from "@/lib/ateliers";
import { decomposerDate } from "@/lib/dates";
import { lienWhatsapp, site } from "@/content/site";
import { Pose } from "./Pose";
import { delaiCascade } from "@/lib/rythme";
import { Titre } from "./Titre";
import { Plaque } from "./Plaque";
import { BulleAuTrait } from "./CadreAttente";
import { EtiquetteChantier, NoteChantier } from "./Chantier";
import { typoFr } from "@/lib/typo";
import { Pastille } from "./Pastille";

/* ============================================================
   LES PROCHAINES DATES
   Un atelier dont la date est passée disparaît sans intervention.
   Quand il n'y a plus rien au programme, on invite à se signaler
   plutôt que d'afficher une liste vide.

   Chaque date repose sur sa ligne : c'est un agenda, pas une
   série de cartes.
   ============================================================ */

export function ListeAteliers() {
  const prochains = ateliersAVenir();

  return (
    <section className="mx-auto max-w-[73.75rem] px-5 py-24 sm:px-8 sm:py-32">
      <Titre
        titre="Les prochaines dates"
        chapo="Les places sont comptées, et l'atelier se remplit vite. Une fois complet, je propose une nouvelle date dans les semaines qui suivent."
        etiquette={<EtiquetteChantier zone="dates-ateliers" />}
      />
      <NoteChantier zone="dates-ateliers" />

      {prochains.length === 0 ? (
        <Pose>
          <div className="socle mt-12 flex flex-col items-center gap-5 px-6 py-16 text-center">
            <BulleAuTrait className="h-12 w-12 text-trait-fort" />
            <h3 className="text-t2">La prochaine date n&rsquo;est pas fixée</h3>
            <p className="max-w-[46ch] text-corps text-encre-doux texte-joli">
              Écrivez-moi : je vous préviens dès que j&rsquo;ouvre une session,
              et on peut aussi caler une date qui vous arrange si vous êtes
              assez nombreux.
            </p>
            <Plaque
              href={lienWhatsapp(
                `Bonjour ${site.nom} ! Je souhaite être prévenu·e des prochaines dates d'atelier.`,
              )}
            >
              Me prévenir des prochaines dates
            </Plaque>
          </div>
        </Pose>
      ) : (
        <ul className="mt-12">
          {prochains.map((atelier, i) => {
            const date = decomposerDate(atelier.date);
            const complet = atelier.restantes <= 0;
            const presqueComplet = !complet && atelier.restantes <= 3;

            return (
              <Pose key={atelier.id} delai={delaiCascade(i)}>
                <li className="ligne-pose grid gap-6 py-9 sm:grid-cols-[7rem_1fr_auto] sm:items-start sm:gap-10">
                  {/* Le bloc date, façon page d'agenda. */}
                  <p
                    className="flex items-baseline gap-2 sm:block"
                    data-chiffres
                  >
                    <span className="en-titre text-date">
                      {date.numero}
                    </span>
                    <span className="block text-etiquette uppercase text-encre-doux sm:mt-2">
                      {date.mois} {date.annee}
                    </span>
                  </p>

                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                      <h3 className="text-t2">{typoFr(atelier.titre)}</h3>
                      {complet ? (
                        <Etiquette ton="neutre">Complet</Etiquette>
                      ) : presqueComplet ? (
                        <Etiquette ton="alerte">
                          {atelier.restantes} place
                          {atelier.restantes > 1 ? "s" : ""} restante
                          {atelier.restantes > 1 ? "s" : ""}
                        </Etiquette>
                      ) : null}
                    </div>

                    <p className="mt-2 text-petit text-encre-doux" data-chiffres>
                      {date.jourSemaine} · {atelier.heure} · {typoFr(atelier.public)}
                    </p>

                    <p className="mt-4 max-w-[58ch] text-corps text-encre-doux texte-joli">
                      {typoFr(atelier.description)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 sm:flex-col sm:items-end sm:gap-4">
                    <span className="en-titre text-prix" data-chiffres>
                      {atelier.prix}
                    </span>

                    <Plaque
                      variante={complet ? "secondaire" : "primaire"}
                      href={lienWhatsapp(
                        complet
                          ? `Bonjour ${site.nom} ! L'atelier « ${typoFr(atelier.titre)} » du ${date.numero} ${date.mois} est complet — puis-je être sur la liste d'attente ?`
                          : `Bonjour ${site.nom} ! Je souhaite réserver pour l'atelier « ${typoFr(atelier.titre)} » du ${date.numero} ${date.mois} ${date.annee} (${atelier.heure}).`,
                      )}
                      className="whitespace-nowrap"
                    >
                      {complet ? "Liste d'attente" : "Réserver ma place"}
                    </Plaque>
                  </div>
                </li>
              </Pose>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/* Une étiquette, c'est une pastille et un mot. Pas une pilule. */
function Etiquette({
  children,
  ton,
}: {
  children: React.ReactNode;
  ton: "neutre" | "alerte";
}) {
  return (
    <span className="inline-flex items-center gap-2 text-etiquette uppercase text-encre-doux">
      <Pastille
        className={ton === "alerte" ? "bg-framboise-700" : "bg-trait-fort"}
      />
      {children}
    </span>
  );
}
