import Link from "next/link";
import { BandeauSaison } from "@/components/BandeauSaison";
import { DemandeWhatsapp } from "@/components/DemandeWhatsapp";
import { Plaque, LienPose } from "@/components/Plaque";
import { Plateau } from "@/components/Plateau";
import { Pose } from "@/components/Pose";
import { delaiCascade } from "@/lib/rythme";
import { Titre } from "@/components/Titre";
import { avis as temoignages, noteGoogle } from "@/content/avis";
import { prestations } from "@/content/prestations";
import { lienWhatsapp, site } from "@/content/site";
import { photosDe, photoPrincipale, type Photo } from "@/lib/galerie";
import { typoFr } from "@/lib/typo";

/* ============================================================
   L'ACCUEIL
   Une seule chose domine : la rangée de plateaux en ouverture.
   Elle part du bord gauche du texte et file au-delà de l'écran —
   c'est la transgression de la page, et c'est aussi la promesse :
   voilà ce qui sort d'ici.
   ============================================================ */

const ETAPES = [
  {
    titre: "On se parle",
    texte:
      "Vous m'écrivez sur WhatsApp : l'occasion, la date, le nombre de convives. Les captures d'écran d'inspiration sont les bienvenues.",
  },
  {
    titre: "Je propose",
    texte:
      "Je reviens avec une idée de gâteau, les parfums possibles et un prix. On ajuste jusqu'à ce que ce soit juste.",
  },
  {
    titre: "Je pâtisse",
    texte:
      "Montage et décoration à la main, dans les jours qui précèdent. Jamais à l'avance, jamais congelé.",
  },
  {
    titre: "Vous récupérez",
    texte:
      "Retrait à l'atelier, dans une boîte prévue pour le transport. Livraison sur demande pour les grosses pièces.",
  },
];

export default function Accueil() {
  /* La rangée d'ouverture : ce qu'elle fait de plus varié, pris
     dans quatre dossiers. Cinq emplacements quoi qu'il arrive —
     un dossier vide laisse un plateau en attente, pas un trou.

     En tête, ce qui se trouve dans « hero » : c'est la place
     réservée à l'image qui doit ouvrir le site. */
  const rangee: (Photo | undefined)[] = [
    ...photosDe("hero").slice(0, 1),
    ...photosDe("gateaux").filter((p) => p.grande).slice(0, 2),
    ...photosDe("mariages").filter((p) => p.grande).slice(0, 1),
    ...photosDe("ateliers").filter((p) => p.grande).slice(0, 1),
  ];
  while (rangee.length < 5) rangee.push(undefined);

  /* Pour le portrait : une photo d'atelier, de préférence pas
     celle qui ouvre déjà la page des ateliers. */
  const photosAtelier = photosDe("ateliers");
  const portrait =
    photoPrincipale(photosAtelier.slice(1)) ?? photoPrincipale(photosAtelier);

  return (
    <>
      {/* ── L'ouverture ─────────────────────────────────────── */}
      <section className="pt-16 sm:pt-24">
        <div className="mx-auto max-w-[73.75rem] px-5 sm:px-8">
          <p className="text-etiquette uppercase text-encre-doux">
            {site.baseline} · {site.adresse.ville}
          </p>

          <h1 className="mt-6 max-w-[15ch] text-affiche texte-equilibre">
            Dites-moi le thème.
            <br />
            <span className="text-framboise-700">
              Je m&rsquo;occupe du reste.
            </span>
          </h1>

          <p className="mt-8 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
            Un prénom en lettres dorées, des dinosaures, une pièce montée perlée
            pour le jour J : je fabrique ce que vous avez en tête, à la main, à
            quelques minutes de Liège. Tout commence par un message.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Plaque
              href={lienWhatsapp(
                `Bonjour ${site.nom} ! Je vous écris depuis votre site pour une demande de devis.`,
              )}
            >
              Demander un devis
            </Plaque>
            <Plaque href="/galerie" interne variante="secondaire">
              Voir les créations
            </Plaque>
          </div>
        </div>

        {/* La rangée de plateaux — la transgression de la page :
            elle sort du conteneur et continue au-delà de l'écran. */}
        <div className="mt-16 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max gap-4 px-5 sm:gap-6 sm:px-8 lg:pl-[max(2rem,calc((100vw-73.75rem)/2+2rem))]">
            {rangee.map((photo, i) => (
              <li key={photo?.src ?? i} className="w-[62vw] sm:w-[19rem]">
                <Pose delai={delaiCascade(i)}>
                  <Plateau
                    photo={photo}
                    format="portrait"
                    priorite={i === 0}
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
      </section>

      {/* ── L'opération du moment ───────────────────────────── */}
      <div className="mx-auto mt-24 max-w-[73.75rem] px-5 sm:mt-32 sm:px-8">
        <BandeauSaison />
      </div>

      {/* ── Trois façons de travailler ensemble ─────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 py-24 sm:px-8 sm:py-32">
        <Titre
          titre="Trois façons de travailler ensemble"
          chapo="Une commande pour une occasion, une pièce pour un mariage, ou un après-midi les mains dans la farine."
        />

        <ul className="mt-14">
          {prestations.map((prestation, i) => {
            const photo = photoPrincipale(photosDe(prestation.dossierPhotos));

            return (
              <Pose key={prestation.slug} delai={delaiCascade(i)}>
                <li className="ligne-pose grid items-start gap-8 py-10 lg:grid-cols-[3rem_1fr_18rem] lg:gap-12">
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

                  <Plateau
                    photo={photo}
                    format="carre"
                    legende={false}
                    tailles="(max-width: 1024px) 100vw, 18rem"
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
          chapo={`Comptez ${site.delaiCommande} entre notre premier échange et le retrait. Davantage pour un mariage.`}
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
      </section>

      {/* ── La personne derrière ────────────────────────────── */}
      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Pose>
            <Plateau
              photo={portrait}
              format="portrait"
              tailles="(max-width: 1024px) 100vw, 45vw"
            />
          </Pose>

          <div className="ligne-pose pt-6">
            <h2 className="max-w-[15ch] text-t1 texte-equilibre">
              Moi, c&rsquo;est Katty. L&rsquo;atelier, c&rsquo;est ma cuisine
            </h2>

            <div className="mt-6 max-w-[54ch] space-y-4 text-corps-l text-encre-doux texte-joli">
              <p>
                Les ronds vert d&rsquo;eau et la colline rose derrière mes
                gâteaux, c&rsquo;est mon mur. Je l&rsquo;ai peint pour que mes
                photos aient toutes le même fond, et il est devenu le décor de
                presque tout ce que je publie.
              </p>
              <p>
                Je publie une pièce presque tous les jours ouvrés depuis
                <span data-chiffres> cinq ans</span>. Tout est monté et décoré
                ici, à la main, dans les jours qui précèdent votre fête. Rien
                n&rsquo;est préparé à l&rsquo;avance, rien n&rsquo;est congelé,
                rien n&rsquo;est acheté tout fait.
              </p>
            </div>

            <p className="mt-8">
              <LienPose href="/ateliers" interne>
                Venir y passer un après-midi
              </LienPose>
            </p>
          </div>
        </div>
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
        />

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
