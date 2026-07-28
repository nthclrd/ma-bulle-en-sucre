# Ma Bulle en Sucre — site vitrine

Site de la pâtisserie **Ma Bulle en Sucre**, Hermalle-sous-Argenteau (Oupeye).
Toutes les demandes des visiteurs arrivent sur **WhatsApp**, déjà rédigées.

Next.js · Tailwind · Motion. Entièrement statique : rien à administrer, rien qui tombe en panne.

---

## Les trois fichiers à connaître

Tout le contenu modifiable tient dans trois endroits. Aucun autre fichier n'a besoin d'être touché.

| Pour changer… | Ouvrez |
| --- | --- |
| Téléphone, adresse, horaires, délais | `content/site.ts` |
| Les dates d'ateliers | `content/ateliers.json` |
| Halloween, Saint-Nicolas, Fête des mères… | `content/saisons.json` |
| Les photos | `public/photos/` — voir le mode d'emploi dans le dossier |

### Ajouter un atelier

Copiez un bloc dans `content/ateliers.json` et changez les valeurs :

```json
{
  "id": "cupcakes-mars",
  "titre": "Atelier cupcakes — enfants",
  "date": "2027-03-14",
  "heure": "14h00 — 16h30",
  "duree": "2h30",
  "public": "Enfants de 6 à 12 ans",
  "places": 8,
  "restantes": 8,
  "prix": "35 €",
  "lieu": "Atelier de Hermalle-sous-Argenteau",
  "description": "Ce qu'on y fait, en deux phrases.",
  "photo": "ateliers/cupcakes.jpg"
}
```

Un atelier dont la date est passée **disparaît tout seul** du site.
`restantes: 0` affiche « Complet » et bascule le bouton en liste d'attente.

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
