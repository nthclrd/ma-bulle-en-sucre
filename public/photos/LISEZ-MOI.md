# Où déposer les photos

Il n'y a aucune liste à tenir à jour : **déposer un fichier dans un dossier suffit à le publier.**
Le supprimer le retire du site. C'est tout.

```
public/photos/
  gateaux/     →  page « Gâteaux sur mesure » + accueil
  mariages/    →  page « Mariages »
  ateliers/    →  page « Ateliers gourmands »
  saisons/     →  visuels d'Halloween, Saint-Nicolas, Noël…
```

## Nommer les fichiers

Le nom du fichier devient la légende affichée sous la photo.

| Fichier                          | Légende affichée      |
| -------------------------------- | --------------------- |
| `01-licorne-arc-en-ciel.jpg`     | Licorne arc-en-ciel   |
| `02-number-cake-fleuri.jpg`      | Number cake fleuri    |
| `gateau-bapteme-bleu.jpg`        | Gâteau baptême bleu   |

Le nombre au début (`01-`, `02-`…) ne sert qu'à **ranger les photos dans l'ordre voulu** :
il n'apparaît jamais à l'écran. La première photo de `gateaux/` est celle qui s'affiche
en grand sur la page d'accueil — mettez la plus belle en `01-`.

## Bonnes pratiques

- **Formats acceptés** : `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`
- **Taille** : visez 1600 px de large. Plus grand ne se verra pas, mais ralentira le site.
- **Poids** : sous 500 Ko par photo. Un outil comme [squoosh.app](https://squoosh.app) fait ça en deux clics.
- **Pas d'accents ni d'espaces** dans les noms de fichiers : utilisez des tirets.
  `gateau-licorne.jpg` plutôt que `Gâteau licorne.jpg`.

## Les photos de saison

Les visuels d'opération vont dans `saisons/` et doivent porter **exactement** le nom
indiqué dans `content/saisons.json` :

```
saisons/halloween.jpg
saisons/saint-nicolas.jpg
saisons/noel.jpg
saisons/paques.jpg
saisons/fete-des-meres.jpg
```

## Tant qu'un dossier est vide

Le site affiche des cadres d'attente aux teintes de la marque, jamais une page cassée.
Ils disparaissent d'eux-mêmes dès la première photo déposée.
