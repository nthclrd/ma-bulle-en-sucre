"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { lienWhatsapp, site } from "@/content/site";

/* ============================================================
   LA DEMANDE
   Le visiteur remplit quelques champs ici, et arrive dans la
   conversation WhatsApp avec son message déjà rédigé et mis en
   forme. Rien n'est stocké, rien n'est envoyé par courriel :
   la demande atterrit directement sur le téléphone.

   Aucun serveur, donc aucune donnée personnelle qui traîne
   quelque part — et aucun formulaire qui tombe en panne.
   ============================================================ */

export type Champ = {
  id: string;
  label: string;
  type?: "texte" | "date" | "nombre" | "choix" | "zone";
  options?: string[];
  requis?: boolean;
  placeholder?: string;
  /* Occupe toute la largeur sur grand écran. */
  large?: boolean;
};

export const CHAMPS_GATEAU: Champ[] = [
  { id: "Prénom", label: "Votre prénom", requis: true, placeholder: "Marie" },
  {
    id: "Occasion",
    label: "L'occasion",
    type: "choix",
    options: ["Anniversaire", "Baptême", "Communion", "Fête de famille", "Événement d'entreprise", "Autre"],
    requis: true,
  },
  { id: "Date souhaitée", label: "Date de l'événement", type: "date", requis: true },
  { id: "Nombre de parts", label: "Nombre de parts", type: "nombre", placeholder: "20" },
  {
    id: "Mon idée",
    label: "Votre idée",
    type: "zone",
    large: true,
    placeholder: "Le thème, les couleurs, un parfum préféré… même flou, ça aide.",
  },
];

export const CHAMPS_MARIAGE: Champ[] = [
  { id: "Prénoms", label: "Vos prénoms", requis: true, placeholder: "Marie & Julien" },
  { id: "Date du mariage", label: "Date du mariage", type: "date", requis: true },
  { id: "Nombre d'invités", label: "Nombre d'invités", type: "nombre", placeholder: "80" },
  { id: "Lieu de réception", label: "Lieu de réception", placeholder: "Château de…" },
  {
    id: "Ce que nous cherchons",
    label: "Ce que vous cherchez",
    type: "choix",
    options: ["Wedding cake seul", "Sweet table seule", "Wedding cake + sweet table", "Je ne sais pas encore"],
  },
  {
    id: "Notre univers",
    label: "Votre univers",
    type: "zone",
    large: true,
    placeholder: "Le thème, les teintes, les fleurs prévues…",
  },
];

export const CHAMPS_ATELIER: Champ[] = [
  { id: "Prénom", label: "Votre prénom", requis: true, placeholder: "Marie" },
  { id: "Nombre de participants", label: "Nombre de participants", type: "nombre", placeholder: "2" },
  {
    id: "Message",
    label: "Un mot pour moi",
    type: "zone",
    large: true,
    placeholder: "Âge des enfants, allergies, questions…",
  },
];

export const CHAMPS_LIBRE: Champ[] = [
  { id: "Prénom", label: "Votre prénom", requis: true, placeholder: "Marie" },
  {
    id: "Message",
    label: "Votre message",
    type: "zone",
    large: true,
    requis: true,
    placeholder: "Dites-moi tout.",
  },
];

type Props = {
  /* Complète la phrase « Je vous écris pour … ». */
  sujet: string;
  champs?: Champ[];
  /* Lignes ajoutées d'office au message (l'atelier choisi, par exemple). */
  contexte?: Record<string, string>;
  titre?: string;
  chapo?: string;
};

export function DemandeWhatsapp({
  sujet,
  champs = CHAMPS_GATEAU,
  contexte,
  titre = "Parlons de votre projet",
  chapo = "Quelques informations, et votre demande part directement sur mon WhatsApp — déjà rédigée.",
}: Props) {
  const [valeurs, setValeurs] = useState<Record<string, string>>({});
  const [tenteSansRemplir, setTenteSansRemplir] = useState(false);

  const manquants = champs
    .filter((c) => c.requis && !valeurs[c.id]?.trim())
    .map((c) => c.id);

  const complet = manquants.length === 0;

  const message = useMemo(() => {
    const lignes: string[] = [
      `Bonjour ${site.nom} !`,
      "",
      `Je vous écris depuis votre site pour ${sujet}.`,
      "",
    ];

    if (contexte) {
      for (const [cle, valeur] of Object.entries(contexte)) {
        lignes.push(`• ${cle} : ${valeur}`);
      }
    }

    for (const champ of champs) {
      const valeur = valeurs[champ.id]?.trim();
      if (!valeur) continue;
      if (champ.type === "zone") continue;
      lignes.push(`• ${champ.id} : ${valeur}`);
    }

    for (const champ of champs) {
      if (champ.type !== "zone") continue;
      const valeur = valeurs[champ.id]?.trim();
      if (!valeur) continue;
      lignes.push("", `${champ.id} :`, valeur);
    }

    lignes.push("", "Merci beaucoup !");
    return lignes.join("\n");
  }, [champs, contexte, sujet, valeurs]);

  function modifier(id: string, valeur: string) {
    setValeurs((v) => ({ ...v, [id]: valeur }));
  }

  function surClic(e: React.MouseEvent) {
    if (complet) return;
    e.preventDefault();
    setTenteSansRemplir(true);
  }

  return (
    <div className="rounded-3xl border border-sauge-200/70 bg-gradient-to-b from-white to-creme-100 p-6 shadow-[0_1px_40px_-20px_rgba(38,64,58,0.35)] sm:p-10">
      <h2 className="font-display text-3xl text-sauge-900 sm:text-4xl">{titre}</h2>
      <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-sauge-700 texte-joli">
        {chapo}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {champs.map((champ) => (
          <ChampFormulaire
            key={champ.id}
            champ={champ}
            valeur={valeurs[champ.id] ?? ""}
            manquant={tenteSansRemplir && manquants.includes(champ.id)}
            onChange={(v) => modifier(champ.id, v)}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <motion.a
          href={complet ? lienWhatsapp(message) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          onClick={surClic}
          aria-disabled={!complet}
          whileHover={complet ? { scale: 1.02 } : undefined}
          whileTap={complet ? { scale: 0.98 } : undefined}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
          className={`lueur-survol inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 font-sans text-[15px] font-medium tracking-wide transition-colors duration-200 ${
            complet
              ? "bg-sauge-700 text-creme-50 hover:bg-sauge-800"
              : "cursor-not-allowed bg-sauge-200 text-sauge-600"
          }`}
        >
          <IconeWhatsapp />
          Envoyer sur WhatsApp
        </motion.a>

        <p className="text-[13px] leading-relaxed text-sauge-600">
          {tenteSansRemplir && !complet
            ? "Il manque juste les champs marqués d'une étoile."
            : "Votre messagerie s'ouvre avec le message déjà écrit. Vous relisez avant d'envoyer."}
        </p>
      </div>
    </div>
  );
}

/* Un champ du formulaire, quel que soit son type.
   Le style est commun ; seule la balise change. */
function ChampFormulaire({
  champ,
  valeur,
  manquant,
  onChange,
}: {
  champ: Champ;
  valeur: string;
  manquant: boolean;
  onChange: (valeur: string) => void;
}) {
  const style = [
    "w-full rounded-xl border bg-white/70 px-4 py-3 font-sans text-[15px] text-encre",
    "outline-none transition-[border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]",
    "placeholder:text-sauge-500/50 focus:border-sauge-400 focus:bg-white focus:shadow-[0_0_0_4px_var(--color-sauge-100)]",
    manquant ? "border-poudre-400" : "border-sauge-200",
  ].join(" ");

  function typeHtml(): string {
    if (champ.type === "date") return "date";
    if (champ.type === "nombre") return "number";
    return "text";
  }

  return (
    <div className={champ.large || champ.type === "zone" ? "sm:col-span-2" : ""}>
      <label
        htmlFor={champ.id}
        className="mb-2 block font-sans text-[11px] uppercase tracking-[0.16em] text-sauge-600"
      >
        {champ.label}
        {champ.requis ? <span className="text-or-400"> *</span> : null}
      </label>

      {champ.type === "zone" ? (
        <textarea
          id={champ.id}
          rows={4}
          placeholder={champ.placeholder}
          value={valeur}
          onChange={(e) => onChange(e.target.value)}
          className={`${style} resize-y`}
        />
      ) : null}

      {champ.type === "choix" ? (
        <select
          id={champ.id}
          value={valeur}
          onChange={(e) => onChange(e.target.value)}
          className={`${style} ${valeur ? "" : "text-sauge-500/60"}`}
        >
          <option value="">Choisissez…</option>
          {champ.options?.map((option) => (
            <option key={option} value={option} className="text-encre">
              {option}
            </option>
          ))}
        </select>
      ) : null}

      {champ.type !== "zone" && champ.type !== "choix" ? (
        <input
          id={champ.id}
          type={typeHtml()}
          inputMode={champ.type === "nombre" ? "numeric" : undefined}
          min={champ.type === "nombre" ? 1 : undefined}
          placeholder={champ.placeholder}
          value={valeur}
          onChange={(e) => onChange(e.target.value)}
          className={style}
        />
      ) : null}
    </div>
  );
}

function IconeWhatsapp() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.02a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.7.97.99-3.62-.23-.37a9.8 9.8 0 0 1-1.5-5.24c0-5.4 4.4-9.8 9.82-9.8a9.75 9.75 0 0 1 6.94 2.88 9.75 9.75 0 0 1 2.87 6.94c0 5.4-4.4 9.81-9.82 9.81M20.52 3.45A11.7 11.7 0 0 0 12.05 0C5.55 0 .26 5.29.26 11.79c0 2.08.54 4.11 1.58 5.9L.16 24l6.45-1.69a11.75 11.75 0 0 0 5.44 1.38h.01c6.5 0 11.79-5.29 11.79-11.79 0-3.15-1.23-6.11-3.45-8.34" />
    </svg>
  );
}
