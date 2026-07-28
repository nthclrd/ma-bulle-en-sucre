# La photo de Katty

Ce dossier porte **la bannière de la page d'accueil** et le portrait de la
section « Moi, c'est Katty ». Il ne sort jamais dans la galerie : c'est un
dossier de service (`DOSSIERS_TECHNIQUES`, dans `lib/galerie.ts`).

## Ce qui est en place

`katty.png` — 1 202 × 1 608, format 3/4. Katty dans son atelier, poche à douille
en main. C'est le **premier fichier par ordre alphabétique**, donc c'est lui qui
alimente la bannière.

## Pourquoi la bannière n'est pas une photo panoramique

Parce qu'il n'en existe pas. Toutes ses photos sont en portrait ou en carré —
c'est Instagram depuis cinq ans, et sa seule photo professionnelle fait
1 202 × 1 608.

Trois options ont été pesées :

| Option | Pourquoi non |
| --- | --- |
| Recadrer en 21/9 | Il ne resterait qu'une bande de son buste : plus de visage, plus de mains, plus de poche à douille. Et 1 202 px étirés sur un écran large, c'est flou. |
| Étendre les côtés par IA | Ça fabriquerait un atelier qui n'existe pas, sur la photo d'une personne réelle, créditée à un photographe. Contraire à la règle 0 de `DESIGN.md`. |
| **Une bande partagée** ✅ | La photo garde une colonne à sa mesure — donc nette — et le plateau blanc à côté porte ses mots. La bande, elle, fait bien toute la largeur de l'écran. |

## Remplacer la photo

Nommez le nouveau fichier de façon à ce qu'il passe **avant** les autres
(`01-…`), ou supprimez `katty.png`.

| | |
| --- | --- |
| Cadrage | **Portrait ou carré**, cadré sur le haut du corps. La colonne se resserre en 4/3 sur tablette et se cale en hauteur libre sur grand écran ; le point d'ancrage est à 28 % du haut (`object-[center_28%]` dans `components/Banniere.tsx`). |
| Largeur | **1 200 px minimum**, 1 800 px c'est mieux |
| Poids | Passez-la en `.webp` si possible — le PNG actuel fait 1,8 Mo |

Un deuxième fichier (`02-…`) sert de portrait vertical pour la section
« Moi, c'est Katty », plus bas sur l'accueil. Format **4/5**, 1 200 px de large
minimum. Tant qu'il n'existe pas, cette section reprend une photo d'atelier.

## Le crédit photo

La photo professionnelle de sa publication « Qui suis-je ? » du 9 octobre 2025
est créditée **« Comme un Coquelicot »**. Si le fichier déposé vient de là, il
faut passer le crédit à la bannière :

```tsx
<Banniere citation="…" signature="…" credit="Comme un Coquelicot" />
```

## Tant que le dossier est vide

La page affiche un cadre d'attente à la bonne taille. Rien ne casse, rien ne
bouge : le jour où vous déposez le fichier, il prend exactement sa place.
