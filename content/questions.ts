import { site } from "./site";

/* ============================================================
   LES QUESTIONS QU'ON LUI POSE
   Chaque réponse est reprise d'une de ses publications — stories
   « Commander », « Info », « Allergènes », « Cadeau »,
   « Ateliers », et sa fiche Google pour les horaires.

   Ces questions sont aussi balisées en FAQPage pour les moteurs.
   D'où une règle absolue : la réponse balisée doit être celle
   qui est affichée, mot pour mot. Une donnée structurée qui ne
   correspond pas au texte visible fait perdre les résultats
   enrichis, et c'est mérité.
   ============================================================ */

export type Question = { question: string; reponse: string };

export const questions: Question[] = [
  {
    question: "Combien de temps à l'avance faut-il commander ?",
    reponse:
      "Je conseille de me contacter au plus tard deux semaines à l'avance. Même si le délai est plus court, n'hésitez pas à tenter votre chance : je ferai toujours de mon mieux pour vous aider.",
  },
  {
    question: "Travaillez-vous la pâte à sucre ?",
    reponse:
      "Non. Je ne travaille pas la pâte à sucre : tous mes gâteaux sont recouverts de crème. Le décor se pose dessus — drip, fleurs, modelages, lettrages — et s'adapte à vos envies, à vos thèmes et à vos couleurs.",
  },
  {
    question: "Comment se passe une commande ?",
    reponse:
      "Tout se fait par WhatsApp, au 0497 54 11 75. Indiquez-moi le nombre de parts, le thème ou l'occasion, la date souhaitée, les saveurs si vous les connaissez et les allergies éventuelles. Je reviens vers vous avec une proposition et un prix. La commande est validée après confirmation, selon mes disponibilités.",
  },
  {
    question: "Où et quand récupère-t-on le gâteau ?",
    reponse: `À l'atelier, ${site.adresse.rue} à ${site.adresse.ville}. L'atelier est ouvert du mardi au vendredi de 9h à 17h, et le samedi de 10h à 12h. Il est fermé le dimanche et le lundi.`,
  },
  {
    question: "Comment transporter le gâteau sans l'abîmer ?",
    reponse:
      "Placez-le au sol, du côté passager : la surface est plate et empêche la boîte de bouger. Tenez toujours la boîte par le bas, jamais par les côtés. Par temps chaud, allumez la climatisation avant de venir, prenez le chemin le plus court, et remettez le gâteau au frigo dès votre retour.",
  },
  {
    question: "Proposez-vous des ateliers ?",
    reponse:
      "Oui, l'Atelier Cupcakes & Meringues, uniquement pour les enfants, de 13h à 16h30. Réalisation de cupcakes et de meringues, décoration gourmande, et chaque enfant repart avec toutes ses créations. Le tarif est de 60 € par enfant.",
  },
  {
    question: "Existe-t-il des cartes cadeaux ?",
    reponse:
      "Oui, du montant de votre choix, valables un an, à retirer à l'atelier. La commande se fait par WhatsApp comme le reste.",
  },
  {
    question: "Et si j'ai une allergie ?",
    reponse:
      "Si vous avez une allergie ou une intolérance, n'hésitez pas à m'en informer lors de votre commande. Je ferai mon possible pour vous conseiller. Sept des quatorze allergènes à déclaration obligatoire sont manipulés dans l'atelier : gluten, œufs, arachides, soja, lait, fruits à coque et graines de sésame.",
  },
];
