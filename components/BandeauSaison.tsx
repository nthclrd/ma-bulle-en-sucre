import Link from "next/link";
import { dateEnFrancais, joursAvant } from "@/lib/dates";
import { saisonAlAffiche } from "@/lib/saisons";
import { Reveal } from "./Reveal";

/* ============================================================
   L'opération du moment.
   Ce bloc se remplit tout seul à partir des dates saisies dans
   content/saisons.json : Halloween prend la place de Pâques sans
   qu'on touche à quoi que ce soit.

   Quand aucune opération n'est en cours, il annonce la suivante
   plutôt que de disparaître — une page morte entre deux saisons,
   ce serait dommage.
   ============================================================ */

export function BandeauSaison() {
  const affiche = saisonAlAffiche();
  if (!affiche) return null;

  const { saison, enCours } = affiche;
  const jours = joursAvant(saison.du);

  return (
    <Reveal>
      <section
        className="relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16"
        style={{ backgroundColor: saison.accentClair }}
      >
        <div
          aria-hidden="true"
          className="anim-derive absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: saison.accent }}
        />

        <div className="relative max-w-2xl">
          <p
            className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em]"
            style={{ color: saison.accent }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: saison.accent }}
            />
            {enCours
              ? `${saison.sousTitre} · commandes ouvertes`
              : `${saison.sousTitre} · bientôt`}
          </p>

          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight text-sauge-900">
            {saison.titre}
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-sauge-800/85 texte-joli">
            {saison.description}
          </p>

          <p className="mt-6 font-sans text-[13px] text-sauge-700">
            {enCours ? (
              <>
                Commandes jusqu'au{" "}
                <strong className="font-medium">
                  {dateEnFrancais(saison.limiteCommande)}
                </strong>
                .
              </>
            ) : (
              <>
                Ouverture des commandes le{" "}
                <strong className="font-medium">{dateEnFrancais(saison.du)}</strong>
                {jours > 0 ? ` — dans ${jours} jour${jours > 1 ? "s" : ""}` : null}.
              </>
            )}
          </p>

          <Link
            href="/boutique"
            className="lueur-survol mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-sans text-[14px] font-medium text-creme-50 transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5"
            style={{ backgroundColor: saison.accent }}
          >
            {enCours ? "Découvrir la sélection" : "Voir ce qui arrive"}
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </Reveal>
  );
}
