import Link from "next/link";
import { BandeauSaison } from "@/components/BandeauSaison";
import { Banniere } from "@/components/Banniere";
import { EtiquetteChantier, NoteChantier } from "@/components/Chantier";
import { DemandeWhatsapp } from "@/components/DemandeWhatsapp";
import { Film } from "@/components/Film";
import { Plaque, LienPose } from "@/components/Plaque";
import { Plateau } from "@/components/Plateau";
import { Pose } from "@/components/Pose";
import { delaiCascade } from "@/lib/rythme";
import { Titre } from "@/components/Titre";
import { avis as temoignages, noteGoogle } from "@/content/avis";
import { histoire, facon, pourChiffrer } from "@/content/maison";
import { prestations } from "@/content/prestations";
import { lienWhatsapp, site } from "@/content/site";
import { photosDe, photoPrincipale, type Photo } from "@/lib/galerie";
import { typoFr } from "@/lib/typo";

/* ============================================================
   L'ACCUEIL
   Deux choses dominent, dans cet ordre : la bannière — Katty,
   en grand, parce que c'est elle qu'on vient chercher — puis la
   rangée de plateaux qui file au-delà de l'écran, seule
   transgression de la page.

   Tout ce qui est écrit ici sort de ses propres publications.
   La règle de content/maison.ts vaut pour cette page : on cite,
   ou on ne met pas.
   ============================================================ */

const ETAPES = [
  {
    titre: "Vous m'écrivez",
    texte:
      "Un message sur WhatsApp suffit. Dites-moi le nombre de parts, l'occasion et la date : le reste, on le construit ensemble. Les captures d'inspiration sont les bienvenues.",
  },
  {
    titre: "Je propose",
    texte:
      "Je reviens avec une idée, les saveurs possibles et un prix. On ajuste jusqu'à ce que ce soit juste. La commande est validée après confirmation, selon mes disponibilités.",
  },
  {
    titre: "Je pâtisse",
    texte:
      "Montage et décoration à la main, dans les jours qui précèdent votre fête. Jamais à l'avance, jamais congelé, jamais acheté tout fait.",
  },
  {
    titre: "Vous récupérez",
    texte:
      "Retrait à l'atelier, dans une boîte prévue pour le transport — et je vous donne le mode d'emploi pour qu'il arrive intact jusqu'à la table.",
  },
];

export default function Accueil() {
  /* La rangée d'ouverture : ce qu'elle fait de plus varié, pris
     dans quatre dossiers. Cinq emplacements quoi qu'il arrive —
     un dossier vide laisse un plateau en attente, pas un trou.

     En tête, ce qui se trouve dans « hero » : c'est la place
     réservée à l'image qui doit ouvrir la série. */
  const rangee: (Photo | undefined)[] = [
    ...photosDe("hero").slice(0, 1),
    ...photosDe("gateaux").filter((p) => p.grande).slice(0, 2),
    ...photosDe("mariages").filter((p) => p.grande).slice(0, 1),
    ...photosDe("ateliers").filter((p) => p.grande).slice(0, 1),
  ];
  while (rangee.length < 5) rangee.push(undefined);

  /* Le portrait vertical de la section « Moi, c'est Katty » :
     le deuxième fichier du dossier portrait, puisque le premier
     est parti dans la bannière. À défaut, une photo d'atelier. */
  const portrait =
    photosDe("portrait")[1] ?? photoPrincipale(photosDe("ateliers"));

  return (
    <>
      {/* ── L'ouverture ─────────────────────────────────────── */}
      <section className="pt-16 sm:pt-24">
        <div className="mx-auto max-w-[73.75rem] px-5 sm:px-8">
          <p className="text-etiquette uppercase text-encre-doux">
            {site.baseline} · {site.adresse.ville}
          </p>

          {/* Un titre qui décrit la maison, pas qui interpelle le
              visiteur. « Dites-moi le thème, je m'occupe du
              reste » était une accroche publicitaire : deux
              impératifs et une promesse. Ce site présente un
              atelier, il ne démarche personne. */}
          <h1 className="mt-6 max-w-[16ch] text-affiche texte-equilibre">
            Jamais deux fois
            <br />
            <span className="text-framboise-700">le même gâteau.</span>
          </h1>

          <p className="mt-8 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
            Un prénom en lettres dorées, des dinosaures, une pièce montée pour
            le jour J. Tout est monté et décoré à la crème dans
            l&rsquo;atelier de {site.prenom}, à {site.adresse.ville}, dans les
            jours qui précèdent la fête.
          </p>

          {/* La galerie passe devant le devis : on montre d'abord,
              on parle argent ensuite. */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Plaque href="/galerie" interne>
              Voir les créations
            </Plaque>
            <Plaque
              href={lienWhatsapp(
                `Bonjour ${site.nom} ! Je vous écris depuis votre site pour une demande de devis.`,
              )}
              variante="secondaire"
            >
              Demander un devis
            </Plaque>
          </div>
        </div>

        {/* La rangée de plateaux, puis la bannière — et pas
            l'inverse. C'est une pâtisserie : on vient pour les
            gâteaux, ils passent devant la personne qui les fait.

            La rangée part du bord gauche de l'écran et file
            au-delà du bord droit : c'est une pellicule, elle se
            fait défiler. Elle ne se cale pas sur la colonne — un
            objet qui glisse n'obéit pas à la même règle qu'un
            bloc posé, et la voir démarrer au milieu de l'écran
            donnait l'impression d'une grille tronquée. */}
        <div className="mt-16 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max gap-4 px-5 sm:gap-6 sm:px-8">
            {rangee.map((photo, i) => (
              <li key={photo?.src ?? i} className="w-[62vw] sm:w-[19rem]">
                <Pose delai={delaiCascade(i)}>
                  <Plateau
                    photo={photo}
                    format="portrait"
                    /* Les trois premières sont au-dessus de la
                       ligne de flottaison : elles se chargent
                       tout de suite, les suivantes à l'approche.
                       Sans ça le navigateur les traitait en
                       différé et la rangée arrivait après le
                       reste de la page. */
                    priorite={i < 3}
                    tailles="(max-width: 640px) 62vw, 19rem"
                  />
                </Pose>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-6 max-w-[73.75rem] px-5 sm:px-8">
          <LienPose href="/galerie" interne>
            Toute la galerie
          </LienPose>
        </div>

        {/* La bannière : Katty en grand, d'un bord de l'écran à
            l'autre. Après la rangée, elle fait respirer la page
            et amène le regard sur la personne. */}
        <div className="mt-24 sm:mt-32">
          <Banniere
            citation="La pâtisserie est devenue ma thérapie, mon échappatoire pour éviter de penser."
            signature={`${site.prenom}, qui a vendu sa maison pour en racheter une avec un atelier dedans.`}
          />
        </div>
      </section>

      {/* ── L'opération du moment ───────────────────────────── */}
      <div className="mx-auto mt-24 max-w-[73.75rem] px-5 sm:mt-32 sm:px-8">
        <BandeauSaison />
      </div>

      {/* ── Le film ─────────────────────────────────────────
          Le pivot de la page. Au-dessus, ce qui sort d'ici ;
          en dessous, comment on travaille ensemble. Entre les
          deux, huit secondes qui montrent l'intérieur d'un
          gâteau — c'est l'argument, et aucune phrase ne le
          remplace. */}
      <div className="mt-24 sm:mt-32">
        <Film />
      </div>

      {/* ── Trois façons de travailler ensemble ─────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 py-24 sm:px-8 sm:py-32">
        <Titre
          titre="Trois façons de travailler ensemble"
          chapo="Une commande pour une occasion, une pièce pour un mariage, ou une après-midi où je vous prends les enfants."
        />

        <ul className="mt-14">
          {prestations.map((prestation, i) => {
            const photo = photoPrincipale(photosDe(prestation.dossierPhotos));

            return (
              <Pose key={prestation.slug} delai={delaiCascade(i)}>
                <li className="ligne-pose grid items-start gap-8 py-12 lg:grid-cols-[3rem_1fr_22rem] lg:gap-12">
                  <p
                    className="en-titre text-t2 text-framboise-700"
                    data-chiffres
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>

                  <div>
                    <h3 className="text-t1">
                      <Link
                        href={`/${prestation.slug}`}
                        className="lien-pose inline-block"
                      >
                        {typoFr(prestation.nom)}
                      </Link>
                    </h3>
                    <p className="mt-4 max-w-[52ch] text-corps-l text-encre-doux texte-joli">
                      {typoFr(prestation.resume)}
                    </p>
                    <p className="mt-6">
                      <LienPose href={`/${prestation.slug}`} interne>
                        Voir la page
                      </LienPose>
                    </p>
                  </div>

                  {/* Format posé plutôt que carré : le carré
                      découpait la pièce et faisait vignette de
                      catalogue. La légende revient, et le socle
                      la porte. */}
                  <Plateau
                    photo={photo}
                    format="paysage"
                    tailles="(max-width: 1024px) 100vw, 22rem"
                  />
                </li>
              </Pose>
            );
          })}
        </ul>
      </section>

      {/* ── Le déroulé ──────────────────────────────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <Titre
          titre="De la première idée au jour J"
          chapo={`Je conseille de me contacter au plus tard ${site.delaiCommande} à l'avance. Même si le délai est plus court, tentez votre chance : je ferai toujours de mon mieux pour vous aider.`}
        />

        <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPES.map((etape, i) => (
            <Pose key={etape.titre} delai={delaiCascade(i)}>
              <li className="ligne-pose py-7">
                <p
                  className="en-titre text-prix text-framboise-700"
                  data-chiffres
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-t3">{etape.titre}</h3>
                <p className="mt-2 text-corps text-encre-doux texte-joli">
                  {typoFr(etape.texte)}
                </p>
              </li>
            </Pose>
          ))}
        </ol>

        {/* Sa liste à elle, dans son ordre à elle. C'est ce
            qu'elle demande en story « Commander » : autant que le
            visiteur l'ait sous les yeux avant d'écrire. */}
        <Pose>
          <div className="socle mt-16 px-6 py-10 sm:px-12 sm:py-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div>
                <h3 className="max-w-[18ch] text-t2 texte-equilibre">
                  Pour une demande, dites-moi
                </h3>
                <p className="mt-4 max-w-[40ch] text-corps text-encre-doux texte-joli">
                  Rien d&rsquo;obligatoire, mais plus vous m&rsquo;en donnez,
                  plus ma réponse est précise du premier coup.
                </p>
              </div>

              <ul>
                {pourChiffrer.map((ligne) => (
                  <li
                    key={ligne}
                    className="ligne-pose py-3.5 text-corps-l text-encre"
                  >
                    {typoFr(ligne)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Pose>
      </section>

      {/* ── La personne derrière ────────────────────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        {/* Le récit est plus haut que le portrait : celui-ci se
            cale en haut et suit le défilement plutôt que de
            laisser un trou d'un demi-écran au-dessus de lui. */}
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Pose className="lg:sticky lg:top-[calc(var(--hauteur-nav)+2rem)]">
            <Plateau
              photo={portrait}
              format="portrait"
              legende={false}
              tailles="(max-width: 1024px) 100vw, 45vw"
            />
          </Pose>

          <div className="ligne-pose pt-6">
            <h2 className="max-w-[16ch] text-t1 texte-equilibre">
              Moi, c&rsquo;est {site.prenom}. J&rsquo;ai vendu ma maison pour
              cet atelier
            </h2>

            <p className="mt-6 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
              Ce n&rsquo;est pas une image. Voici comment on en arrive à monter
              des gâteaux à temps plein à Hermalle-sous-Argenteau.
            </p>

            <ol className="mt-8">
              {histoire.map((chapitre, i) => (
                <Pose key={chapitre.titre} delai={delaiCascade(i)}>
                  <li className="ligne-pose py-5">
                    <h3 className="text-t3">{typoFr(chapitre.titre)}</h3>
                    <p className="mt-2 max-w-[54ch] text-corps text-encre-doux texte-joli">
                      {typoFr(chapitre.texte)}
                    </p>
                  </li>
                </Pose>
              ))}
            </ol>

            <p className="mt-8">
              <LienPose href="/ateliers" interne>
                Venir y passer une après-midi
              </LienPose>
            </p>
          </div>
        </div>
      </section>

      {/* ── Ce que je fais, ce que je ne fais pas ────────────
          Deux phrases, et elles trient les demandes mieux qu'une
          page entière : celle qui cherche de la pâte à sucre sait
          tout de suite qu'elle est au mauvais endroit. */}
      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <Pose>
          <div className="grid gap-x-16 sm:grid-cols-2">
            <div className="ligne-pose py-10">
              <p className="text-etiquette uppercase text-encre-doux">
                Ma façon de faire
              </p>
              <p className="mt-4 max-w-[24ch] text-t2 texte-equilibre">
                {typoFr(facon.fait)}
              </p>
            </div>

            <div className="ligne-pose py-10">
              <p className="text-etiquette uppercase text-encre-doux">
                Et ce que je ne fais pas
              </p>
              <p className="mt-4 max-w-[24ch] text-t2 text-encre-doux texte-equilibre">
                {typoFr(facon.neFaitPas)}
              </p>
            </div>
          </div>

          <p className="mt-8 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
            {typoFr(facon.personnalisation)}
          </p>
        </Pose>
      </section>

      {/* ── Les avis ────────────────────────────────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <Titre
          titre={
            <>
              <span data-chiffres>{noteGoogle.note}</span> sur 5, sur{" "}
              <span data-chiffres>{noteGoogle.nombre}</span> avis
            </>
          }
          aparte={
            <LienPose href={noteGoogle.lien}>Lire les avis sur Google</LienPose>
          }
          etiquette={<EtiquetteChantier zone="avis" />}
        />
        <NoteChantier zone="avis" />

        <ul className="mt-12">
          {temoignages.map((avis, i) => (
            <Pose key={avis.texte} delai={delaiCascade(i)}>
              <li className="ligne-pose grid gap-4 py-9 lg:grid-cols-[1fr_14rem] lg:items-baseline lg:gap-12">
                <blockquote className="ponctuation-pendante max-w-[46ch] text-t2 texte-joli">
                  «&#8239;{typoFr(avis.texte)}&#8239;»
                </blockquote>
                <p className="text-etiquette uppercase text-encre-doux lg:text-right">
                  {avis.auteur} · {avis.source}
                </p>
              </li>
            </Pose>
          ))}
        </ul>
      </section>

      {/* ── La demande ──────────────────────────────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <DemandeWhatsapp sujet="une commande" />
      </section>
    </>
  );
}
