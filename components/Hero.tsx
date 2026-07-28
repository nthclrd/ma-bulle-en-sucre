"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { lienWhatsapp, site } from "@/content/site";
import { Ambiance } from "./Ambiance";
import { CadreAttente } from "./CadreAttente";

/* ============================================================
   L'ouverture.
   Une seule chose doit être comprise en trois secondes : ce
   qu'elle fait, et où. Le reste de la page peut prendre son temps.

   Chorégraphie : le label ouvre, le titre monte ligne par ligne
   depuis son masque, puis l'accroche et les boutons suivent. Le
   visuel arrive en contrepoint, décalé, depuis la droite.
   ============================================================ */

const COURBE = [0.05, 0.7, 0.1, 1] as const;
const LIGNES = ["Chaque gâteau commence", "par une conversation."];

export function Hero({ photo }: { photo?: string }) {
  const zone = useRef<HTMLElement>(null);
  const sobre = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: zone,
    offset: ["start start", "end start"],
  });

  /* Contre-mouvement : le visuel descend deux fois moins vite que
     la page. Assez pour donner de la profondeur, pas assez pour
     qu'on remarque le procédé. */
  const y = useTransform(scrollYProgress, [0, 1], [0, sobre ? 0 : 70]);
  const opacite = useTransform(scrollYProgress, [0, 0.85], [1, sobre ? 1 : 0.25]);

  return (
    <section
      ref={zone}
      className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36"
    >
      <Ambiance />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: COURBE, delay: 0.15 }}
            className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.22em] text-sauge-600"
          >
            <span className="h-px w-8 bg-or-400" />
            {site.baseline} · {site.adresse.ville}
          </motion.p>

          <h1 className="mt-7 font-display text-[clamp(2.4rem,5.6vw,4rem)] leading-[1.06] text-sauge-900">
            {LIGNES.map((ligne, i) => (
              <span key={ligne} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  initial={{ y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: COURBE, delay: 0.28 + i * 0.09 }}
                  className="block"
                >
                  {i === LIGNES.length - 1 ? (
                    <em className="not-italic text-sauge-600">{ligne}</em>
                  ) : (
                    ligne
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: COURBE, delay: 0.5 }}
            className="mt-7 max-w-md text-[16px] leading-relaxed text-sauge-700 texte-joli"
          >
            Un thème, une date, un nombre de parts — et on construit ensemble la
            pièce qui ira au centre de la table. Gâteaux sur mesure, cupcakes,
            biscuits décorés et ateliers, à quelques minutes de Liège.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: COURBE, delay: 0.58 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={lienWhatsapp(
                `Bonjour ${site.nom} ! Je vous écris depuis votre site pour une demande de devis.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="lueur-survol rounded-full bg-sauge-700 px-7 py-4 font-sans text-[15px] font-medium text-creme-50 transition-colors duration-200 hover:bg-sauge-800"
            >
              Demander un devis
            </a>
            <Link
              href="/galerie"
              className="rounded-full border border-sauge-300 px-7 py-4 font-sans text-[15px] text-sauge-800 transition-colors duration-200 hover:border-sauge-500 hover:bg-sauge-50"
            >
              Voir les créations
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.72, ease: COURBE, delay: 0.72 }}
            className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-sauge-600"
          >
            <Repere valeur="30" texte="avis, tous positifs" />
            <Repere valeur="1 950" texte="abonnés sur Instagram" />
            <Repere valeur={site.delaiCommande} texte="de délai de commande" />
          </motion.div>
        </div>

        <motion.div
          style={{ y, opacity: opacite }}
          initial={{ opacity: 0, x: sobre ? 0 : 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: COURBE, delay: 0.34 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(38,64,58,0.45)]">
            {photo ? (
              <Image
                src={photo}
                alt="Une création de Ma Bulle en Sucre"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            ) : (
              <CadreAttente index={3} className="h-full w-full" />
            )}
          </div>

          {/* Petite carte flottante — un détail qui donne du relief. */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.34, 1.3, 0.64, 1], delay: 0.9 }}
            className="absolute -bottom-6 -left-4 rounded-2xl border border-sauge-100 bg-creme-50/95 px-5 py-4 shadow-[0_20px_50px_-25px_rgba(38,64,58,0.5)] backdrop-blur sm:-left-8"
          >
            <p className="font-display text-lg text-sauge-800">Fait main, ici</p>
            <p className="mt-0.5 font-sans text-[12px] text-sauge-600">
              {site.adresse.rue}, {site.adresse.ville}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Repere({ valeur, texte }: { valeur: string; texte: string }) {
  return (
    <p className="flex items-baseline gap-2">
      <span className="font-display text-2xl text-sauge-800">{valeur}</span>
      <span className="max-w-[9rem] leading-tight">{texte}</span>
    </p>
  );
}
