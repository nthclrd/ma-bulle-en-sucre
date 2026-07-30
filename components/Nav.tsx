"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { lienWhatsapp, site } from "@/content/site";
import { pageEnChantier } from "@/content/chantier";
import { Marque } from "./Marque";
import { Pastille } from "./Pastille";
import { Plaque } from "./Plaque";

/* ============================================================
   LA NAVIGATION
   Elle est collante, pas flottante : elle repose en haut de la
   page et prend sa ligne de pose dès qu'on défile. Aucune ombre,
   aucun flou, aucun fond translucide.
   ============================================================ */

/* « Boutique » et non « Boutique du moment » : à la taille du
   corps, l'intitulé long mangeait à lui seul 140 px de barre et
   poussait le bouton hors de l'écran en 1 024 px. Le titre
   complet reste sur la page elle-même et dans le pied de page. */
const LIENS = [
  { href: "/gateaux", nom: "Gâteaux" },
  { href: "/mariages", nom: "Mariages" },
  { href: "/ateliers", nom: "Ateliers" },
  { href: "/boutique", nom: "Boutique" },
  { href: "/galerie", nom: "Galerie" },
  { href: "/contact", nom: "Contact" },
];

const COURBE = [0.16, 0.84, 0.24, 1] as const;

/* La pastille dorée des pages encore en chantier. Elle est
   décorative — le mot qui suit, réservé aux lecteurs d'écran,
   porte l'information. Elle disparaît d'elle-même quand la page
   sort de content/chantier.ts. */
function MarqueChantier({ href }: { href: string }) {
  if (!pageEnChantier(href)) return null;

  return (
    <>
      <Pastille className="bg-or-400" />
      <span className="sr-only">— en cours</span>
    </>
  );
}

export function Nav() {
  const [defile, setDefile] = useState(false);
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setDefile(y > 16));

  /* Un menu plein écran ouvert ne doit pas laisser défiler la
     page derrière lui. On bloque sur <html> et non sur <body> :
     bloquer le body en ferait un conteneur de défilement, et
     l'en-tête collant se décrocherait — le bouton de fermeture
     disparaîtrait avec lui. */
  useEffect(() => {
    document.documentElement.style.overflow = ouvert ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [ouvert]);

  const messageDaccueil = lienWhatsapp(
    `Bonjour ${site.nom} ! Je vous écris depuis votre site.`,
  );

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-fond transition-colors duration-[var(--duree-pose)] ease-pose ${
        defile || ouvert ? "border-trait" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[var(--hauteur-nav)] max-w-[73.75rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${site.nom} — accueil`}
          className="relative z-10 shrink-0"
        >
          {/* Le logo est un lavis clair sur fond clair : sous
              48 px il se dissout. 56 px lui rend sa présence
              sans qu'il domine la barre.

              Sur téléphone, la barre porte trois choses au lieu
              d'une : le disque, le nom et le bouton du menu. Le
              disque revient donc à 44 px — le plancher de la
              charte — pour que le menu reste dans l'écran même à
              320 px de large. */}
          <Marque taille={44} tailleLarge={56} />
        </Link>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {LIENS.map((lien) => {
            const actif = chemin === lien.href;
            return (
              <li key={lien.href}>
                <Link
                  href={lien.href}
                  data-actif={actif}
                  aria-current={actif ? "page" : undefined}
                  className={`lien-pose inline-flex items-center gap-1.5 text-corps transition-colors duration-[var(--duree-vif)] ${
                    actif
                      ? "text-framboise-700"
                      : "text-encre-doux hover:text-encre"
                  }`}
                >
                  {lien.nom}
                  <MarqueChantier href={lien.href} />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {/* Le masquage est porté par cette enveloppe, pas par la
              plaque : « hidden » posé sur la plaque perdait contre
              le « inline-flex » de son style de base, et le bouton
              restait affiché sur téléphone — il poussait alors le
              bouton du menu hors de l'écran, et la navigation
              devenait tout bonnement inatteignable. */}
          <div className="hidden sm:block">
            <Plaque href={messageDaccueil}>Contactez-moi</Plaque>
          </div>

          <button
            type="button"
            onClick={() => setOuvert((o) => !o)}
            aria-expanded={ouvert}
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            className="relative z-10 flex h-11 w-11 items-center justify-center rounded-plaque text-encre transition-colors duration-[var(--duree-vif)] hover:bg-plateau lg:hidden"
          >
            <span className="flex h-3.5 w-5 flex-col justify-between">
              <motion.span
                animate={ouvert ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.28, ease: COURBE }}
                className="h-px w-full origin-center bg-current"
              />
              <motion.span
                animate={{ opacity: ouvert ? 0 : 1 }}
                transition={{ duration: 0.16 }}
                className="h-px w-full bg-current"
              />
              <motion.span
                animate={ouvert ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.28, ease: COURBE }}
                className="h-px w-full origin-center bg-current"
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {ouvert ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: COURBE }}
            className="fixed inset-x-0 bottom-0 top-[var(--hauteur-nav)] z-40 overflow-y-auto bg-fond px-5 pb-12 lg:hidden"
          >
            <ul>
              {LIENS.map((lien, i) => (
                <motion.li
                  key={lien.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: 0.04 + Math.min(i, 3) * 0.05,
                    ease: COURBE,
                  }}
                  className="ligne-pose"
                >
                  <Link
                    href={lien.href}
                    onClick={() => setOuvert(false)}
                    className="flex items-center gap-2.5 py-5 text-t2"
                  >
                    {lien.nom}
                    <MarqueChantier href={lien.href} />
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="ligne-pose pt-8">
              <Plaque href={messageDaccueil}>Contactez-moi sur WhatsApp</Plaque>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
