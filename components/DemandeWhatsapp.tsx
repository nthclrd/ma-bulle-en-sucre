"use client";

import { useId, useMemo, useState } from "react";
import { lienWhatsapp, site } from "@/content/site";
import { Pastille } from "./Pastille";

/* ============================================================
   LA DEMANDE
   Le visiteur remplit quelques champs ici, et arrive dans la
   conversation WhatsApp avec son message déjà rédigé et mis en
   forme. Rien n'est stocké, rien n'est envoyé par courriel :
   la demande atterrit directement sur le téléphone.

   Aucun serveur, donc aucune donnée personnelle qui traîne
   quelque part — et aucun formulaire qui tombe en panne.

   Les champs ne sont pas des boîtes : ce sont des lignes. On
   pose une réponse sur une ligne, comme on pose un gâteau sur
   son plateau.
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

/* L'ordre est celui de sa story « Commander » : nombre de parts,
   thème ou occasion, date, saveurs, allergies. C'est la liste
   qu'elle réclame en message — autant la poser telle quelle. */
export const CHAMPS_GATEAU: Champ[] = [
  { id: "Prénom", label: "Votre prénom", requis: true, placeholder: "Marie" },
  { id: "Nombre de parts", label: "Nombre de parts", type: "nombre", placeholder: "20", requis: true },
  {
    id: "Occasion",
    label: "Le thème ou l'occasion",
    type: "choix",
    options: ["Anniversaire", "Baptême", "Communion", "Babyshower ou gender reveal", "Fête de famille", "Événement d'entreprise", "Autre"],
    requis: true,
  },
  { id: "Date souhaitée", label: "Date souhaitée", type: "date", requis: true },
  {
    id: "Saveurs",
    label: "Saveurs, si vous les connaissez",
    placeholder: "Vanille, chocolat, spéculoos…",
  },
  {
    id: "Allergies",
    label: "Allergies éventuelles",
    placeholder: "Fruits à coque, lactose…",
  },
  {
    id: "Mon idée",
    label: "Votre idée",
    type: "zone",
    large: true,
    placeholder: "Le thème, les couleurs, un personnage… même flou, ça aide.",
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
    options: [
      "Une pièce montée",
      "Un buffet de desserts",
      "La pièce montée et le buffet",
      "Je ne sais pas encore",
    ],
  },
  {
    id: "Notre univers",
    label: "Votre univers",
    type: "zone",
    large: true,
    placeholder: "Le thème, les teintes, les fleurs prévues…",
  },
];

/* Les ateliers sont pour les enfants, et rien que pour eux :
   le formulaire demande donc combien ils sont, pas combien vous
   êtes. */
export const CHAMPS_ATELIER: Champ[] = [
  { id: "Prénom", label: "Votre prénom", requis: true, placeholder: "Marie" },
  { id: "Nombre d'enfants", label: "Nombre d'enfants", type: "nombre", placeholder: "2", requis: true },
  { id: "Âge des enfants", label: "Leur âge", placeholder: "7 et 9 ans" },
  {
    id: "Allergies",
    label: "Allergies éventuelles",
    placeholder: "Fruits à coque, lactose…",
  },
  {
    id: "Message",
    label: "Un mot pour moi",
    type: "zone",
    large: true,
    placeholder: "Une date qui vous arrangerait, une question…",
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
  titre = "Racontez-moi",
  chapo = "Quelques lignes, et votre demande part sur mon WhatsApp déjà rédigée. Vous relisez avant d'envoyer.",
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
      if (!valeur || champ.type === "zone") continue;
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

  function surClic(e: React.MouseEvent) {
    if (complet) return;
    e.preventDefault();
    setTenteSansRemplir(true);
  }

  return (
    <div className="bg-plateau px-6 py-10 sm:px-12 sm:py-14">
      <h2 className="text-t1">{titre}</h2>
      <p className="mt-4 max-w-[52ch] text-corps-l text-encre-doux texte-joli">
        {chapo}
      </p>

      <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {champs.map((champ) => (
          <ChampFormulaire
            key={champ.id}
            champ={champ}
            valeur={valeurs[champ.id] ?? ""}
            manquant={tenteSansRemplir && manquants.includes(champ.id)}
            onChange={(v) => setValeurs((etat) => ({ ...etat, [champ.id]: v }))}
          />
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
        <a
          href={complet ? lienWhatsapp(message) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          onClick={surClic}
          aria-disabled={!complet}
          className={`group/plaque inline-flex items-center gap-2.5 rounded-plaque px-6 py-3.5 text-petit font-semibold transition-colors duration-[var(--duree-vif)] ease-pose ${
            complet
              ? "bg-encre text-plateau hover:bg-framboise-800"
              : "cursor-not-allowed bg-trait text-encre-doux"
          }`}
        >
          <Pastille
            className={`transition-transform duration-[var(--duree-vif)] ease-pose group-hover/plaque:translate-x-1 ${
              complet ? "bg-framboise-500" : "bg-encre-doux"
            }`}
          />
          Envoyer sur WhatsApp
        </a>

        <p className="max-w-[40ch] text-petit text-encre-doux" aria-live="polite">
          {tenteSansRemplir && !complet
            ? "Il manque juste les champs marqués d'une étoile."
            : "Rien n'est enregistré ici : le message part directement sur mon téléphone."}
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
  const identifiant = useId();

  const style = [
    "w-full appearance-none border-0 border-b-2 bg-transparent px-0 py-2.5 font-texte text-corps-l text-encre",
    "outline-none transition-colors duration-[var(--duree-vif)] ease-pose",
    "placeholder:text-encre-doux/45 focus:border-framboise-700",
    manquant ? "border-framboise-700" : "border-trait-fort",
  ].join(" ");

  function typeHtml(): string {
    if (champ.type === "date") return "date";
    if (champ.type === "nombre") return "number";
    return "text";
  }

  return (
    <div className={champ.large || champ.type === "zone" ? "sm:col-span-2" : ""}>
      <label
        htmlFor={identifiant}
        className="mb-1 block text-etiquette uppercase text-encre-doux"
      >
        {champ.label}
        {champ.requis ? (
          <span className="text-framboise-700" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>

      {champ.type === "zone" ? (
        <textarea
          id={identifiant}
          rows={3}
          placeholder={champ.placeholder}
          value={valeur}
          required={champ.requis}
          onChange={(e) => onChange(e.target.value)}
          className={`${style} resize-y`}
        />
      ) : champ.type === "choix" ? (
        <select
          id={identifiant}
          value={valeur}
          required={champ.requis}
          onChange={(e) => onChange(e.target.value)}
          className={`${style} ${valeur ? "" : "text-encre-doux/60"}`}
        >
          <option value="">Choisissez…</option>
          {champ.options?.map((option) => (
            <option key={option} value={option} className="text-encre">
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={identifiant}
          type={typeHtml()}
          inputMode={champ.type === "nombre" ? "numeric" : undefined}
          min={champ.type === "nombre" ? 1 : undefined}
          placeholder={champ.placeholder}
          value={valeur}
          required={champ.requis}
          data-chiffres={
            champ.type === "nombre" || champ.type === "date" ? "" : undefined
          }
          onChange={(e) => onChange(e.target.value)}
          className={style}
        />
      )}
    </div>
  );
}
