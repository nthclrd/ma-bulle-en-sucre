import { allergenes, guideTransport, motAllergies } from "@/content/maison";
import { Pastille } from "./Pastille";
import { Pose } from "./Pose";
import { delaiCascade } from "@/lib/rythme";
import { Titre } from "./Titre";
import { typoFr } from "@/lib/typo";

/* ============================================================
   LE GUIDE D'INSTRUCTION ET LES ALLERGÈNES
   Katty publie les deux en story. Personne d'autre dans la
   région n'écrit ça — et c'est exactement ce qui manquait au
   site : la moitié du travail se joue entre son frigo et votre
   table, et elle le dit.

   Épreuve de transplantation : aucune fleuriste ne peut reprendre
   cette section en changeant les photos. C'est le but.
   ============================================================ */

export function BonASavoir() {
  const presents = allergenes.filter((a) => a.present);

  return (
    <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
      <Titre
        titre="Le trajet fait la moitié du travail"
        chapo="Une fois le gâteau sorti de l'atelier, tout se joue dans votre voiture et dans votre frigo. Voici ce que je conseille — c'est le guide que je remets avec chaque commande."
      />

      <ol className="mt-14 grid gap-x-16 sm:grid-cols-2">
        {guideTransport.map((conseil, i) => (
          <Pose key={conseil.titre} delai={delaiCascade(i)}>
            <li className="ligne-pose py-8">
              <div className="flex items-baseline gap-3">
                <Pastille className="translate-y-[-1px] bg-framboise-700" />
                <h3 className="text-t2">{typoFr(conseil.titre)}</h3>
              </div>
              <p className="mt-3 max-w-[50ch] pl-[1.125rem] text-corps text-encre-doux texte-joli">
                {typoFr(conseil.texte)}
              </p>
            </li>
          </Pose>
        ))}
      </ol>

      {/* ── Les allergènes ───────────────────────────────────
          La liste ne sort jamais sans la phrase qui l'accompagne :
          une liste d'allergènes sans invitation à écrire est pire
          qu'inutile. */}
      <Pose>
        <div className="socle mt-20 px-6 py-10 sm:px-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="max-w-[16ch] text-t2 texte-equilibre">
                Les allergènes présents dans l&rsquo;atelier
              </h2>
              <p className="mt-4 max-w-[42ch] text-corps text-encre-doux texte-joli">
                {typoFr(motAllergies)}
              </p>
              <p className="mt-4 max-w-[42ch] text-petit text-encre-doux texte-joli">
                Sur les quatorze allergènes à déclaration obligatoire,{" "}
                <span data-chiffres>{presents.length}</span>
                {" sont manipulés ici. Les autres n’entrent pas dans l’atelier."}
              </p>
            </div>

            {/* Deux colonnes, mais dans l'ordre de la liste
                officielle : 1 à 7 à gauche, 8 à 14 à droite.
                En flux par lignes, la numérotation se serait
                mise à zigzaguer d'une colonne à l'autre. */}
            <ul className="grid gap-x-10 sm:auto-rows-min sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-7">
              {allergenes.map((allergene) => (
                <li
                  key={allergene.numero}
                  className="ligne-pose flex items-baseline gap-3 py-2.5"
                >
                  <Pastille
                    className={`translate-y-[-1px] ${
                      allergene.present ? "bg-framboise-700" : "bg-trait"
                    }`}
                  />
                  <span
                    className={
                      allergene.present
                        ? "text-corps text-encre"
                        : "text-corps text-encre-doux/55"
                    }
                  >
                    {typoFr(allergene.nom)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Pose>
    </section>
  );
}
