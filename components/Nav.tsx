"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { lienWhatsapp, site } from "@/content/site";

const LIENS = [
  { href: "/gateaux", nom: "Gâteaux" },
  { href: "/mariages", nom: "Mariages" },
  { href: "/ateliers", nom: "Ateliers" },
  { href: "/boutique", nom: "Boutique du moment" },
  { href: "/galerie", nom: "Galerie" },
  { href: "/contact", nom: "Contact" },
];

export function Nav() {
  const [defile, setDefile] = useState(false);
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setDefile(y > 24));

  /* Un menu plein écran ouvert ne doit pas laisser défiler
     la page derrière lui. */
  useEffect(() => {
    document.body.style.overflow = ouvert ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ouvert]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.72, ease: [0.05, 0.7, 0.1, 1], delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          defile || ouvert
            ? "bg-creme-50/85 shadow-[0_1px_0_0_rgba(196,225,214,0.6)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/"
            onClick={() => setOuvert(false)}
            className="group relative z-10 shrink-0 font-[family-name:var(--font-logo)] text-[26px] leading-none text-sauge-800 transition-colors duration-200 hover:text-sauge-600"
          >
            Ma bulle en sucre
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {LIENS.map((lien) => {
              const actif = chemin === lien.href;
              return (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    data-actif={actif}
                    className={`lien-souligne font-sans text-[13px] tracking-wide transition-colors duration-200 ${
                      actif ? "text-sauge-800" : "text-sauge-700 hover:text-sauge-900"
                    }`}
                  >
                    {lien.nom}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={lienWhatsapp(
                `Bonjour ${site.nom} ! Je vous écris depuis votre site.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="lueur-survol hidden rounded-full bg-sauge-700 px-5 py-2.5 font-sans text-[13px] font-medium text-creme-50 transition-colors duration-200 hover:bg-sauge-800 sm:inline-block"
            >
              Me contacter
            </a>

            <button
              type="button"
              onClick={() => setOuvert((o) => !o)}
              aria-expanded={ouvert}
              aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sauge-800 transition-colors duration-200 hover:bg-sauge-100 lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <div className="flex h-4 w-5 flex-col justify-between">
                <motion.span
                  animate={ouvert ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                  className="h-px w-full origin-center bg-current"
                />
                <motion.span
                  animate={ouvert ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.18 }}
                  className="h-px w-full bg-current"
                />
                <motion.span
                  animate={ouvert ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                  className="h-px w-full origin-center bg-current"
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {ouvert ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 bg-creme-50/97 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex h-full flex-col justify-center gap-1 px-8">
              {LIENS.map((lien, i) => (
                <motion.li
                  key={lien.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.06 + i * 0.05,
                    ease: [0.05, 0.7, 0.1, 1],
                  }}
                >
                  <Link
                    href={lien.href}
                    onClick={() => setOuvert(false)}
                    className="block border-b border-sauge-100 py-4 font-display text-3xl text-sauge-800"
                  >
                    {lien.nom}
                  </Link>
                </motion.li>
              ))}

              <motion.li
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.4, ease: [0.05, 0.7, 0.1, 1] }}
                className="mt-8"
              >
                <a
                  href={lienWhatsapp(`Bonjour ${site.nom} ! Je vous écris depuis votre site.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-sauge-700 px-7 py-3.5 font-sans text-[15px] text-creme-50"
                >
                  Écrire sur WhatsApp
                </a>
              </motion.li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
