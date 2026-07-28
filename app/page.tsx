import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { BandeauSaison } from "@/components/BandeauSaison";
import { TitreSection } from "@/components/TitreSection";
import { Reveal } from "@/components/Reveal";
import { Galerie } from "@/components/Galerie";
import { CadreAttente } from "@/components/CadreAttente";
import { DemandeWhatsapp } from "@/components/DemandeWhatsapp";
import { prestations } from "@/content/prestations";
import { photosDe, toutesLesPhotos } from "@/lib/galerie";

const ETAPES = [
  {
    titre: "On se parle",
    texte:
      "Vous m'écrivez sur WhatsApp avec l'occasion, la date et le nombre de convives. Les photos d'inspiration sont les bienvenues.",
  },
  {
    titre: "Je propose",
    texte:
      "Je reviens vers vous avec une idée de gâteau, les parfums possibles et un prix. On ajuste jusqu'à ce que ce soit juste.",
  },
  {
    titre: "Je pâtisse",
    texte:
      "Montage et décoration à la main dans mon atelier, dans les jours qui précèdent l'événement. Jamais à l'avance, jamais congelé.",
  },
  {
    titre: "Vous récupérez",
    texte:
      "Retrait à l'atelier dans une boîte prévue pour le transport, ou livraison sur demande pour les grosses pièces.",
  },
];

/* Témoignages réels, publiés par la maison sur ses réseaux. */
const AVIS = [
  {
    texte:
      "Vous avez parfaitement compris ce que l'on voulait, que ce soit pour le thème ou les moindres détails.",
    auteur: "Ayyoub & Gaëlle",
    source: "Mariage",
  },
  {
    texte:
      "En plus d'être une œuvre d'art visuelle, il était absolument délicieux : les saveurs étaient parfaitement équilibrées.",
    auteur: "Ayyoub & Gaëlle",
    source: "Mariage",
  },
  {
    texte:
      "Tout est au top, avec le sourire, le dialogue et surtout un professionnalisme de haut niveau.",
    auteur: "Avis client",
    source: "Facebook",
  },
];

export default function Accueil() {
  const apercu = toutesLesPhotos().slice(0, 6);

  return (
    <>
      <Hero photo={photosDe("gateaux")[0]?.src} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <BandeauSaison />
      </div>

      {/* ── Les prestations ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <TitreSection
          surtitre="Ce que je fais"
          titre="Trois façons de travailler ensemble"
          chapo="Une commande pour une occasion, une pièce pour un mariage, ou un après-midi les mains dans la farine."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {prestations.map((prestation, i) => {
            const photo = photosDe(prestation.dossierPhotos)[0];

            return (
              <Reveal key={prestation.slug} delai={i * 0.08}>
                <Link
                  href={`/${prestation.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sauge-100 bg-white transition-[transform,box-shadow,border-color] duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1.5 hover:border-sauge-200 hover:shadow-[0_30px_60px_-35px_rgba(38,64,58,0.5)]"
                >
                  <div className="relative aspect-[5/4] overflow-hidden bg-sauge-50">
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={prestation.nom}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.07]"
                      />
                    ) : (
                      <CadreAttente index={i} className="h-full w-full" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl text-sauge-900">
                      {prestation.nom}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-sauge-700 texte-joli">
                      {prestation.resume}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-sans text-[13px] text-sauge-600 transition-colors duration-200 group-hover:text-sauge-900">
                      En savoir plus
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 transition-transform duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Le déroulé ──────────────────────────────────────── */}
      <section className="border-y border-sauge-100 bg-creme-100">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <TitreSection
            surtitre="Comment ça se passe"
            titre="De la première idée au jour J"
            chapo="Comptez deux à trois semaines entre notre premier échange et le retrait. Davantage pour un mariage."
          />

          <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {ETAPES.map((etape, i) => (
              <Reveal key={etape.titre} delai={i * 0.08}>
                <li className="relative">
                  <span className="font-display text-5xl text-sauge-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl text-sauge-900">
                    {etape.titre}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-sauge-700 texte-joli">
                    {etape.texte}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── La personne derrière ────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(38,64,58,0.45)]">
              <Image
                src="/photos/ateliers/02-lissage-dans-l-atelier.jpg"
                alt="Ma Bulle en Sucre au travail dans son atelier"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delai={0.1}>
            <p className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-sauge-600">
              <span className="h-px w-8 bg-or-400" />
              Cake designer
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.1] text-sauge-900 texte-equilibre">
              Créations gourmandes pour vos plus beaux moments
            </h2>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-sauge-700 texte-joli">
              <p>
                Derrière Ma Bulle en Sucre, il y a un atelier à Hermalle-sous-Argenteau,
                une poche à douille rarement posée, et l'idée qu'un gâteau raté n'existe
                pas — il existe des gâteaux qu'on recommence.
              </p>
              <p>
                Tout est fait maison, à la main, sans rien de congelé ni d'industriel.
                Pas d'images générées, pas de décors achetés tout faits : ce que vous
                voyez sur ce site est sorti de cet atelier.
              </p>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
              <Chiffre valeur="1 087" libelle="créations partagées" />
              <Chiffre valeur="30" libelle="avis, tous positifs" />
              <Chiffre valeur="100 %" libelle="fait main" />
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── Aperçu de la galerie ────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TitreSection
            surtitre="Les créations"
            titre="Un aperçu de l'atelier"
            chapo="Chaque pièce est unique — celles-ci sont là pour donner des idées, pas pour être reproduites à l'identique."
          />
          <Reveal delai={0.1}>
            <Link
              href="/galerie"
              className="lien-souligne shrink-0 font-sans text-[14px] text-sauge-700 hover:text-sauge-900"
            >
              Toute la galerie
            </Link>
          </Reveal>
        </div>

        <div className="mt-14">
          <Galerie photos={apercu} attendus={6} />
        </div>
      </section>

      {/* ── Les avis ────────────────────────────────────────── */}
      <section className="border-y border-sauge-100 bg-sauge-800">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <p className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-sauge-300">
              <span className="h-px w-8 bg-or-400" />
              Ce qu'on en dit
            </p>
            <h2 className="mt-5 max-w-xl font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.1] text-creme-50">
              Trente avis, et pas un seul mauvais
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {AVIS.map((avis, i) => (
              <Reveal key={avis.texte} delai={i * 0.08}>
                <figure className="flex h-full flex-col rounded-3xl border border-sauge-700 bg-sauge-900/40 p-8">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7 text-or-400"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.5 5C6.5 6.5 4.5 9.5 4.5 13v6h7v-7h-3c0-2 1-3.5 2.5-4.5zm10 0c-3 1.5-5 4.5-5 8v6h7v-7h-3c0-2 1-3.5 2.5-4.5z" />
                  </svg>
                  <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-creme-100 texte-joli">
                    « {avis.texte} »
                  </blockquote>
                  <figcaption className="mt-6 font-sans text-[12px] uppercase tracking-[0.14em] text-sauge-300">
                    {avis.auteur} · {avis.source}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── La demande ──────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32">
        <DemandeWhatsapp sujet="une commande" />
      </section>
    </>
  );
}

function Chiffre({ valeur, libelle }: { valeur: string; libelle: string }) {
  return (
    <div>
      <dt className="font-display text-3xl text-sauge-800">{valeur}</dt>
      <dd className="mt-1 font-sans text-[13px] leading-snug text-sauge-600">
        {libelle}
      </dd>
    </div>
  );
}
