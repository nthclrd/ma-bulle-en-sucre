# DESIGN.md — à lire avant de toucher à quoi que ce soit

Ce fichier est le mémo court. La charte complète, avec les preuves et les
justifications, est dans **`BRANDING.md`** — c'est elle qui fait autorité.
Ici, seulement ce qu'il faut avoir en tête pour ne pas défaire le travail.

---

## L'idée en une phrase

> **« Rien ne flotte : tout est posé. »**

Chaque pièce quitte l'atelier posée sur son cake board blanc. Le site fait
pareil : des lignes de pose, des plateaux, et un mouvement qui **descend et
s'arrête**. Le jour où une carte se met à flotter avec une ombre portée, l'idée
est morte.

Les quatre incarnations : la **ligne de pose** (filet 1 px), le **socle** blanc
sous chaque photo, le mouvement **« poser »**, et **une transgression par page**
— un visuel qui sort de la colonne.

---

## Les six règles qu'on ne discute pas

0. **Rien ne s'invente.** Prix, horaires, techniques, dates d'atelier,
   anecdotes : chaque affirmation du site doit se retrouver dans une
   publication de Katty, sur sa fiche Google ou dans un avis. Les sources sont
   listées en tête de `content/maison.ts` et dans `RECHERCHE-RESEAUX.md`. Le
   jour où on écrit un « dès 60 € » que personne n'a vérifié, on a fabriqué un
   mensonge sur le site d'une vraie commerçante.
   → En particulier : **elle ne travaille pas la pâte à sucre**, tous ses
   gâteaux sont recouverts de crème.
1. **Aucune ombre portée.** Nulle part. C'est la contrepartie de l'idée.
2. **Le vert du logo ne sort jamais de son disque blanc.** Il n'est pas dans la
   palette. Aucun texte, aucun filet, aucun bouton du site n'est vert.
   → `components/Marque.tsx`, utilitaire `.disque-logo`.
3. **L'accent saisonnier ne porte jamais de texte** et n'est jamais un fond de
   bouton. Trois des six couleurs de `content/saisons.json` échouent au
   contraste. Il a droit à trois choses : la bande de 4 px, la pastille, le
   filet. → `components/BandeauSaison.tsx`, `app/boutique/page.tsx`.
4. **Toute valeur vient de `app/globals.css`.** Couleur, taille de texte, courbe,
   durée, rayon. Une valeur écrite en dur dans un composant est un bug.
5. **On ne pose que ce qui porte la hiérarchie.** Le premier bloc d'une section,
   et les photos. Pas les paragraphes qui suivent. Le fondu appliqué à tout,
   c'était le défaut de l'ancien site.

---

## Où se trouve quoi

| Besoin | Fichier |
| --- | --- |
| Couleurs, échelle typo, courbe, durées, utilitaires | `app/globals.css` |
| Polices (Fraunces + Karla), métadonnées, `schema.org` | `app/layout.tsx` |
| **Ce que Katty dit d'elle-même** (histoire, façon de faire, guide de transport, allergènes) | `content/maison.ts` |
| **Les questions fréquentes** et leur balisage `FAQPage` | `content/questions.ts` + `components/Questions.tsx` |
| **La bannière d'accueil** | `components/Banniere.tsx`, dossier `public/photos/portrait/` |
| Guide de transport et allergènes affichés | `components/BonASavoir.tsx` |
| Mouvement d'entrée | `components/Pose.tsx` + `lib/rythme.ts` |
| Réglage global de `prefers-reduced-motion` | `components/ReglagesMotion.tsx` |
| Photo posée sur son socle | `components/Plateau.tsx` |
| Boutons et liens | `components/Plaque.tsx` |
| Logo et sa zone réservée | `components/Marque.tsx` |
| Titre de section | `components/Titre.tsx` |
| État vide / bulle au trait | `components/CadreAttente.tsx` |
| Lecture du dossier photos, formats, dimensions | `lib/galerie.ts`, `lib/dimensions.ts` |
| Apostrophes, espaces fines, accents des légendes | `lib/typo.ts` |
| Icône dérivée (la bulle) | `app/icon.png`, `app/apple-icon.png` |
| Avis clients et note Google | `content/avis.ts` |

---

## Le vocabulaire (en français, comme le reste du code)

- **plateau** — la surface blanche posée. Le socle d'une photo, un panneau.
- **ligne de pose** — le filet horizontal sur lequel repose un bloc.
- **plaque** — un bouton. Rectangle à 6 px de rayon, pastille à gauche.
- **pastille** — le petit disque de 6 px. La bulle, en miniature.
- **poser** — le mouvement d'entrée : descendre de 10 px et s'arrêter net.
- **socle** — le débord blanc sous une photo, qui porte la légende.
- **bannière** — le grand visuel panoramique d'ouverture de l'accueil.

### Le débord du socle

Deux crans, réglés par la variable `--debord` :

| Cas | Classe | Débord |
| --- | --- | --- |
| Photo avec légende | `.socle` | 20 px |
| Photo sans légende | `.socle-nu` | 32 px |

Le débord d'origine (16 px, quel que soit le cas) se lisait comme une marge
oubliée dès qu'il n'y avait pas de légende posée dessus. Sans texte, le socle
est seul à porter la pièce : il lui faut la respiration d'un vrai carton à
gâteau. `Plateau` choisit la classe tout seul.

### Les formats de plateau

`portrait` (4/5) · `carre` · `paysage` (5/4).

Le carré est réservé aux vignettes. Les trois univers de l'accueil sont en
`paysage` : en carré, ils découpaient la pièce et ressemblaient à un catalogue.

La bannière ne passe pas par `Plateau` — elle a sa propre bande dans
`components/Banniere.tsx`, avec son cadrage à trois paliers.

### La taille du logo

| Endroit | Diamètre |
| --- | --- |
| Navigation | 56 px (`--hauteur-nav: 88px`) |
| Pied de page | 72 px |
| Plancher absolu | 40 px — en dessous, on utilise le monogramme (`app/icon.png`), pas le logo |

Le logo est un lavis vert d'eau très clair sur un fond crème : sous 48 px il se
dissout. `Marque` fait passer le nom de `text-t3` à `text-t2` dès 56 px, sinon
il se met à ressembler à une légende collée à côté d'une image.

---

## Les polices

- **Fraunces** (titres) — variable, réglée `SOFT 80, WONK 1` dans `globals.css`.
  C'est ce réglage qui lui donne ses empattements bombés. Ne pas l'enlever.
- **Karla** (texte).
- **Aucune police manuscrite.** Le script, c'est le logo, et rien d'autre.

Interdits hérités du brief, à ne pas réintroduire : Cormorant Garamond,
Playfair Display, Jost, Inter, Poppins, Montserrat, Great Vibes, Lato.

---

## Ce qui a été tué, et qui ne doit pas revenir

La palette sauge / crème / or · les blobs flous animés (`Ambiance.tsx`) · le trio
surtitre-capitales + filet doré + chapô (`TitreSection.tsx`) · le fondu-vers-le-haut
universel (`Reveal.tsx`) · les trois cartes identiques · la carte flottante du
hero · la ligne de chiffres-clés · les `rounded-full` sur les boutons · les
`shadow-lg` · le reflet qui traverse les boutons · la pastille verte WhatsApp
avec son halo · le mot « artisanal ».

---

## Les pièges connus

- **Ne jamais bloquer le défilement sur `<body>`.** Ça en fait un conteneur de
  défilement et l'en-tête collant se décroche. On bloque sur
  `document.documentElement` (voir `Nav.tsx` et `Galerie.tsx`).
- **`delaiCascade` vit dans `lib/rythme.ts`**, pas dans `Pose.tsx` : une fonction
  exportée depuis un fichier `"use client"` ne peut pas être appelée côté serveur.
- **La rangée de plateaux de l'accueil part du bord gauche de l'écran**, pas de
  la colonne. Elle a longtemps porté un
  `lg:pl-[max(2rem,calc((100vw-73.75rem)/2+2rem))]` qui la calait sur le texte :
  sur un grand écran, elle semblait alors démarrer au milieu de nulle part, et
  se lisait comme une grille tronquée à droite plutôt que comme une pellicule.

  La règle qui s'en dégage : **ce qui glisse déborde des deux côtés, ce qui est
  posé se cale sur la colonne.** La rangée glisse, la bannière est posée — leurs
  alignements diffèrent parce que leurs natures diffèrent.
- **`html { overflow-x: clip }`** et non `hidden` : `hidden` casserait la
  navigation collante.
- **`public/photos/hero/`** et **`public/photos/portrait/`** sont des dossiers de
  service, exclus de la galerie (`DOSSIERS_TECHNIQUES` dans `lib/galerie.ts`).
  `hero` porte la première vignette de la rangée d'accueil ; `portrait` porte la
  bannière (premier fichier) et le portrait de Katty (deuxième). Voir
  `public/photos/portrait/LISEZ-MOI.md`.
- **L'accueil a deux gestes larges, et l'ordre entre eux n'est pas négociable.**
  La rangée de plateaux est une *fuite* : elle part du bord gauche du texte et
  file au-delà de l'écran, vers la droite seulement. La bannière est une
  *bande* : elle traverse l'écran, symétrique, et s'arrête net sur sa ligne.

  La rangée passe **avant**, pour deux raisons. C'est une pâtisserie : on vient
  pour les gâteaux, ils précèdent la personne qui les fait. Et entre les deux, le
  lien « toute la galerie » ramène à la colonne — sans ce point d'appui, deux
  blocs pleine largeur s'enchaînent et l'œil n'a nulle part où se reposer. On a
  essayé l'inverse, ça ne tenait pas.

  Ne pas en ajouter un troisième.
- **La bannière n'est pas un panoramique, et ce n'est pas un accident.** Toutes
  les photos de Katty sont en portrait. Un 21/9 la réduirait à une bande de
  buste, et 1 202 px étirés sur un écran large seraient flous. D'où la bande
  partagée : photo à sa mesure d'un côté, plateau blanc avec ses mots de l'autre.
  Voir `public/photos/portrait/LISEZ-MOI.md`.
- **Dans la bannière, le blanc déborde ; le contenu jamais.** Le fond
  `bg-plateau` traverse l'écran d'un bord à l'autre, mais la photo et le texte
  sont dans le conteneur habituel (`mx-auto max-w-[73.75rem] px-5 sm:px-8`). La
  photo démarre donc au même pixel que la première vignette de la rangée de
  gâteaux, et le texte finit au même pixel que l'opération du moment.

  C'est la version corrigée : la photo a d'abord été collée au bord de l'écran
  pendant que la rangée démarrait au bord du texte. Deux départs différents à
  quelques pixels l'un de l'autre, l'œil bute dessus immédiatement. Si un jour
  un bloc doit à nouveau déborder, c'est son fond qui déborde, pas ce qu'il
  contient.
- **Attention en mesurant au `getBoundingClientRect`.** `Pose` anime une entrée
  `scale: 1.012`, donc un bloc mesuré pendant l'animation paraît ~7 px plus
  large de chaque côté. Laisser l'animation se poser avant de conclure à un
  défaut d'alignement.
- **`--hauteur-nav` commande plus que la navigation.** Le film s'y cale
  (`.film-scene`, `.film-boite`) et le portrait collant de l'accueil aussi.
  Changer cette valeur oblige à revérifier que le chapelet de pastilles du film
  reste dans l'écran — c'est ce qui a fait passer son plafond de 44 à 40 rem.
- **Un `<dt>` n'est pas un titre.** Il ne reçoit pas les axes de Fraunces tout
  seul : il lui faut la classe `.en-titre` (voir `components/Questions.tsx`).
- **Le balisage `FAQPage` et le texte affiché sortent du même fichier.** Une
  réponse balisée qui ne correspond pas au texte visible fait perdre les
  résultats enrichis. Ne jamais dupliquer `content/questions.ts`.
- **La note Google affichée et le `aggregateRating` du `schema.org` viennent de la
  même source** (`content/avis.ts`). Ne pas les désynchroniser : un moteur n'a le
  droit de reprendre une note que si elle est visible sur la page.

---

## Le test à repasser avant de livrer quoi que ce soit

1. `npm run build` et `npm run lint` verts.
2. **Le test de transplantation** : cette page pourrait-elle habiller une
   fleuriste en changeant seulement les photos et les mots ? Si oui, c'est raté.
3. Chaque couleur, taille et courbe utilisée existe dans `BRANDING.md`.
4. Contraste AA sur tout texte, focus clavier visible, `prefers-reduced-motion`
   respecté.
5. Un dossier photo vidé ne casse pas la page : il montre des plateaux en attente.
