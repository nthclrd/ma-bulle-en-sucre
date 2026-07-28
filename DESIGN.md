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

## Les cinq règles qu'on ne discute pas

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
- **Le débordement à droite** utilise `lg:pl-[max(2rem,calc((100vw-73.75rem)/2+2rem))]`.
  Le `+2rem` compense la gouttière du conteneur — sans lui, le visuel ne s'aligne
  plus sur le texte.
- **`html { overflow-x: clip }`** et non `hidden` : `hidden` casserait la
  navigation collante.
- **`public/photos/hero/`** est un dossier de service. Il alimente l'ouverture de
  l'accueil et est exclu de la galerie (`DOSSIERS_TECHNIQUES` dans `lib/galerie.ts`).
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
