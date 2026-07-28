import { ateliersAVenir } from "@/lib/ateliers";
import { decomposerDate } from "@/lib/dates";
import { lienWhatsapp, site } from "@/content/site";
import { Reveal } from "./Reveal";
import { TitreSection } from "./TitreSection";

/* ============================================================
   Les prochaines dates.
   Un atelier dont la date est passée disparaît sans intervention.
   Quand il n'y a plus rien au programme, on invite à se signaler
   plutôt que d'afficher une liste vide.
   ============================================================ */

export function ListeAteliers() {
  const prochains = ateliersAVenir();

  return (
    <section className="border-y border-sauge-100 bg-creme-100">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <TitreSection
          surtitre="Le calendrier"
          titre="Les prochaines dates"
          chapo="Les places partent vite : une fois complet, je propose une nouvelle date dans les semaines qui suivent."
        />

        {prochains.length === 0 ? (
          <Reveal>
            <div className="mt-12 rounded-3xl border border-dashed border-sauge-300 bg-creme-50 p-10 text-center">
              <p className="font-display text-2xl text-sauge-800">
                Aucune date au programme pour l'instant
              </p>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-sauge-700">
                Écrivez-moi pour être prévenue de la prochaine session, ou pour
                organiser un atelier privé à la date qui vous arrange.
              </p>
              <a
                href={lienWhatsapp(
                  `Bonjour ${site.nom} ! Je souhaite être prévenu·e des prochaines dates d'atelier.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="lueur-survol mt-7 inline-block rounded-full bg-sauge-700 px-6 py-3.5 font-sans text-[14px] text-creme-50 transition-colors duration-200 hover:bg-sauge-800"
              >
                Me prévenir des prochaines dates
              </a>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-12 space-y-4">
            {prochains.map((atelier, i) => {
              const date = decomposerDate(atelier.date);
              const complet = atelier.restantes <= 0;
              const presqueComplet = !complet && atelier.restantes <= 3;

              return (
                <Reveal key={atelier.id} delai={i * 0.07}>
                  <li className="group grid gap-6 rounded-3xl border border-sauge-100 bg-creme-50 p-6 transition-[border-color,box-shadow] duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-sauge-200 hover:shadow-[0_24px_50px_-35px_rgba(38,64,58,0.45)] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
                    {/* Le bloc date, façon page d'agenda. */}
                    <div className="flex shrink-0 items-baseline gap-2 sm:w-24 sm:flex-col sm:items-center sm:gap-0">
                      <span className="font-display text-5xl leading-none text-sauge-800">
                        {date.numero}
                      </span>
                      <span className="font-sans text-[12px] uppercase tracking-[0.14em] text-sauge-600 sm:mt-1">
                        {date.mois} {date.annee}
                      </span>
                    </div>

                    <div className="sm:border-l sm:border-sauge-100 sm:pl-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-2xl text-sauge-900">
                          {atelier.titre}
                        </h3>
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

                      <p className="mt-2 font-sans text-[13px] text-sauge-600">
                        {date.jourSemaine} · {atelier.heure} · {atelier.public}
                      </p>

                      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-sauge-700 texte-joli">
                        {atelier.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-3 sm:items-end">
                      <span className="font-display text-2xl text-sauge-800">
                        {atelier.prix}
                      </span>

                      {complet ? (
                        <a
                          href={lienWhatsapp(
                            `Bonjour ${site.nom} ! L'atelier « ${atelier.titre} » du ${date.numero} ${date.mois} est complet — puis-je être sur la liste d'attente ?`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="whitespace-nowrap rounded-full border border-sauge-300 px-5 py-3 font-sans text-[13px] text-sauge-700 transition-colors duration-200 hover:border-sauge-500 hover:bg-sauge-50"
                        >
                          Liste d'attente
                        </a>
                      ) : (
                        <a
                          href={lienWhatsapp(
                            `Bonjour ${site.nom} ! Je souhaite réserver pour l'atelier « ${atelier.titre} » du ${date.numero} ${date.mois} ${date.annee} (${atelier.heure}).`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lueur-survol whitespace-nowrap rounded-full bg-sauge-700 px-5 py-3 font-sans text-[13px] font-medium text-creme-50 transition-colors duration-200 hover:bg-sauge-800"
                        >
                          Réserver ma place
                        </a>
                      )}
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

function Etiquette({
  children,
  ton,
}: {
  children: React.ReactNode;
  ton: "neutre" | "alerte";
}) {
  return (
    <span
      className={`rounded-full px-3 py-1 font-sans text-[11px] uppercase tracking-[0.12em] ${
        ton === "alerte"
          ? "bg-poudre-200 text-poudre-600"
          : "bg-sauge-100 text-sauge-600"
      }`}
    >
      {children}
    </span>
  );
}
