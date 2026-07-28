# Où déposer les photos

Il n'y a aucune liste à tenir à jour : **déposer un fichier dans un dossier suffit à le publier.**
Le supprimer le retire du site. C'est tout.

```
public/photos/
  hero/        →  l'image qui ouvre l'accueil (une seule)
  gateaux/     →  page « Gâteaux sur mesure » + accueil
  mariages/    →  page « Mariages »
  ateliers/    →  page « Ateliers gourmands »
  saisons/     →  visuels d'Halloween, Saint-Nicolas, Noël…
```

`hero/` est un **dossier de service** : la photo qui s'y trouve prend la première
place de la rangée d'ouverture, et **n'apparaît pas dans la galerie ni dans ses
filtres**. Une seule photo suffit ; s'il y en a plusieurs, c'est la première dans
l'ordre alphabétique qui sert.

Dans la galerie et dans le menu des filtres, les rubriques apparaissent dans cet
ordre : **Gâteaux, Mariages, Ateliers, Créations de saison**, puis tout dossier
supplémentaire par ordre alphabétique.

## Nommer les fichiers

Le nom du fichier devient la légende affichée sous la photo.

| Fichier                          | Légende affichée      |
| -------------------------------- | --------------------- |
| `01-licorne-arc-en-ciel.jpg`     | Licorne arc-en-ciel   |
| `02-gateau-personnalise.jpg`     | Gâteau personnalisé   |
| `03-gateau-bob-l-eponge.jpg`     | Gâteau Bob l'éponge   |

Le nombre au début (`01-`, `02-`…) ne sert qu'à **ranger les photos dans l'ordre voulu** :
il n'apparaît jamais à l'écran. La première photo de `gateaux/` est celle qui s'affiche
en grand sur la page d'accueil — mettez la plus belle en `01-`.

**Les accents reviennent tout seuls.** Vous n'en mettez pas dans le nom du fichier
(c'est la règle, et elle est bonne), et le site les remet à l'affichage : `gateau`
devient « Gâteau », `personnalise` devient « personnalisé », `bob-l-eponge` devient
« Bob l'éponge ». Si un mot manque à l'appel, il s'ajoute dans `lib/typo.ts`.

## Bonnes pratiques

- **Formats acceptés** : `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`
- **Largeur** : visez **1600 px**. C'est important : le site mesure chaque photo à
  la construction, et **une photo de moins de 1000 px de large ne sera jamais
  choisie pour un grand emplacement** (ouverture de page, tête de rubrique,
  panneau de saison). Elle reste dans la galerie, en vignette, où elle est nette.
  C'est volontaire : une photo trop petite étirée sur une demi-page se voit.
- **Poids** : sous 500 Ko par photo. Un outil comme [squoosh.app](https://squoosh.app) fait ça en deux clics.
- **Cadrage** : le site recadre en portrait `4/5` (le format Instagram) ou en carré
  selon les proportions du fichier. Gardez le sujet **au centre**.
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

Le site affiche des **plateaux en attente** — un cadre au pointillé, la bulle au
trait et la mention « photo à venir ». Jamais une page cassée, jamais un trou.
Ils disparaissent d'eux-mêmes dès la première photo déposée.
