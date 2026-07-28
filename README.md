# Ma Bulle en Sucre — site vitrine

Site de la pâtisserie **Ma Bulle en Sucre**, Hermalle-sous-Argenteau (Oupeye).
Toutes les demandes des visiteurs arrivent sur **WhatsApp**, déjà rédigées.

Next.js · Tailwind · Motion. Entièrement statique : rien à administrer, rien qui tombe en panne.

---

## La règle avant tout le reste

**Rien ne s'invente.** Prix, horaires, techniques, dates : chaque affirmation du
site doit se retrouver dans une publication de Katty, sur sa fiche Google ou
dans un avis client. Les sources sont listées dans `RECHERCHE-RESEAUX.md` et en
tête de `content/maison.ts`.

Deux pièges déjà tombés dans le panneau une fois :

- **Elle ne travaille pas la pâte à sucre.** Tous ses gâteaux sont recouverts de
  crème. Ne réintroduisez jamais la pâte à sucre nulle part.
- **Elle ne publie aucun prix de gâteau.** Ils se chiffrent après échange. Les
  seuls tarifs affichables sont dans le tableau de `RECHERCHE-RESEAUX.md`.

---

## Les fichiers à connaître

Tout le contenu modifiable tient dans `content/`. Aucun autre fichier n'a besoin
d'être touché.

| Pour changer… | Ouvrez |
| --- | --- |
| Téléphone, adresse, horaires, délais | `content/site.ts` |
| Son histoire, sa façon de faire, le guide de transport, les allergènes | `content/maison.ts` |
| Les questions fréquentes (affichées **et** balisées pour Google) | `content/questions.ts` |
| Les prestations et leurs tarifs | `content/prestations.ts` |
| Les dates d'ateliers | `content/ateliers.json` — lisez `content/LISEZ-MOI-ateliers.md` |
| Halloween, Saint-Nicolas, Fête des mères… | `content/saisons.json` |
| Les avis et la note Google | `content/avis.ts` |
| Les photos | `public/photos/` — voir le mode d'emploi dans chaque dossier |
| **La grande photo de Katty en haut de l'accueil** | `public/photos/portrait/` — voir son `LISEZ-MOI.md` |

### Ajouter un atelier

`content/ateliers.json` est **volontairement vide** : les trois ateliers qu'il
contenait n'ont jamais existé. Le modèle à copier, avec le seul atelier
confirmé (Cupcakes & Meringues, 60 € par enfant), est dans
`content/LISEZ-MOI-ateliers.md`.

Un atelier dont la date est passée **disparaît tout seul** du site.
`restantes: 0` affiche « Complet » et bascule le bouton en liste d'attente.
Sans aucune date, la page affiche une invitation à se faire prévenir.

### Programmer une opération saisonnière

Dans `content/saisons.json`, ce sont les dates qui commandent :

- `du` / `au` : la fenêtre pendant laquelle l'opération s'affiche
- `limiteCommande` : la date annoncée aux clients
- `accent` : la couleur qui teinte la bannière et les boutons

Halloween apparaît le 1er octobre et s'efface le 3 novembre, sans intervention.
Entre deux opérations, le site annonce la suivante avec un décompte.

Chaque produit listé a son bouton « Commander » qui ouvre WhatsApp avec le nom
du produit déjà écrit.

### Changer le numéro WhatsApp

Une seule ligne, dans `content/site.ts` :

```ts
whatsapp: "32497541175",        // format international, sans + ni espace
telephoneAffiche: "+32 497 54 11 75",
```

---

## Développement

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # vérifie que tout compile
npm run lint
```

## Mise en ligne

```bash
npx vercel        # aperçu
npx vercel --prod # production
```

Après avoir branché le nom de domaine définitif, reportez-le dans `content/site.ts`
(champ `url`) : il alimente le plan du site et les aperçus de partage.

Pensez aussi à mettre à jour `REVISION` dans `app/sitemap.ts` quand le contenu
change vraiment — la date n'est pas celle du build, exprès.

## Référencement

Le site déclare trois blocs de données structurées, tous alimentés par
`content/` : la fiche d'établissement (`Bakery`, avec adresse, horaires et note
Google), le site lui-même, et les questions fréquentes (`FAQPage`).

Deux règles :

1. **Une donnée structurée doit être visible sur la page.** La note Google est
   balisée parce qu'elle est affichée sur l'accueil ; les réponses de la FAQ
   sont balisées parce qu'elles sont écrites en toutes lettres sur `/contact`.
   Un balisage qui ne correspond pas au texte visible fait perdre les résultats
   enrichis.
2. **Pas de balise `keywords`.** Aucun moteur ne la lit, et sa présence signale
   un site référencé à la va-vite. Ce qui compte, c'est le texte des pages.
