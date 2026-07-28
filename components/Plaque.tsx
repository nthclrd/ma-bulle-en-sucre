import Link from "next/link";
import type { ReactNode } from "react";
import { Pastille } from "./Pastille";

/* ============================================================
   LA PLAQUE — le bouton de la maison
   Pas une pilule : la pilule arrondie est le réglage par défaut
   de tout le monde. Ici, une plaque à angles de 6 px, portant à
   gauche une pastille pleine — la bulle. Au survol, la pastille
   glisse de quatre pixels ; la plaque, elle, ne bouge pas.
   Rien ne se soulève sur ce site.
   ============================================================ */

type Variante = "primaire" | "secondaire" | "clair";

const FOND: Record<Variante, string> = {
  primaire: "bg-encre text-plateau hover:bg-framboise-800",
  secondaire:
    "border border-trait-fort text-encre hover:border-encre hover:bg-plateau",
  clair: "bg-plateau text-encre hover:bg-framboise-100",
};

const PASTILLE: Record<Variante, string> = {
  primaire: "bg-framboise-500",
  secondaire: "border border-current",
  clair: "bg-framboise-700",
};

/* Le texte des boutons est à la taille du corps, pas en dessous.
   Un bouton plus petit que le paragraphe qu'il conclut se lit
   comme une note de bas de page — et depuis que le logo est passé
   à 56 px, l'ancien 13 px paraissait maigre dans la barre. */
const BASE =
  "group/plaque inline-flex items-center gap-2.5 rounded-plaque px-7 py-4 font-texte text-corps font-semibold transition-colors duration-[var(--duree-vif)] ease-pose";

export function Plaque({
  children,
  href,
  /* Un lien interne passe par le routeur, un lien externe non. */
  interne = false,
  variante = "primaire",
  className = "",
}: {
  children: ReactNode;
  href: string;
  interne?: boolean;
  variante?: Variante;
  className?: string;
}) {
  const classes = `${BASE} ${FOND[variante]} ${className}`;
  const contenu = (
    <>
      <Pastille
        className={`transition-transform duration-[var(--duree-vif)] ease-pose group-hover/plaque:translate-x-1 ${PASTILLE[variante]}`}
      />
      {children}
    </>
  );

  if (interne) {
    return (
      <Link href={href} className={classes}>
        {contenu}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {contenu}
    </a>
  );
}

/* Le lien d'action : un texte posé sur un filet qui se dessine.
   C'est une ligne de pose miniature. */
export function LienPose({
  children,
  href,
  interne = false,
  className = "",
}: {
  children: ReactNode;
  href: string;
  interne?: boolean;
  className?: string;
}) {
  const classes = `lien-pose inline-block font-texte text-corps font-semibold text-framboise-700 transition-colors duration-[var(--duree-vif)] hover:text-framboise-800 ${className}`;

  if (interne) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
    </a>
  );
}
