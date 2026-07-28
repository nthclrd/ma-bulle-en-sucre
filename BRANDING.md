# Ma Bulle en Sucre — la charte

> Ce document est la source de vérité du design. Toute valeur présente dans le
> code (couleur, taille, courbe, durée, rayon) doit exister ici. Une valeur
> improvisée dans un composant est un bug.

---

## Phase 0 — L'enquête

**Matériau examiné** : les 26 photos de `public/photos/` ouvertes une à une,
échantillonnées par extraction de couleurs (script Pillow, pixels de saturation
> 28 %, plus recadrages ciblés sur les zones qui comptent) ; l'intégralité de
`content/site.ts`, `content/prestations.ts`, `content/ateliers.json`,
`content/saisons.json` et les trois avis de `app/page.tsx` ; le logo.

**Réseaux** : mes propres tentatives depuis cette session se sont heurtées à un
mur de connexion sur Instagram comme sur Facebook. Le relevé a été fait autrement
et déposé dans le dépôt : **`RECHERCHE-RESEAUX.md`** (Instagram, fiche Google).
Facebook reste inaccessible — checkpoint d'identité. Ce qui suit s'appuie sur les
photos, les textes du dépôt **et** ce relevé.

Ce qu'il apporte de décisif :
- **Elle s'appelle Katty**, et elle répond elle-même aux avis, à la première
  personne. La page portrait a un prénom.
- **5,0 sur 5, sur 32 avis Google**, sans une seule note basse. C'est le meilleur
  argument de la maison, et il n'était nulle part sur l'ancien site. Elle est la
  mieux notée de sa zone.
- **~200 pièces publiées par an, cinq ans de suite.** Une régularité de métier.
- **L'anniversaire d'enfant est le cœur du métier** (362 posts sur 1 032), loin
  devant le mariage (73). La hiérarchie du site le reflète : « Gâteaux sur
  mesure » ouvre, et le titre d'accueil s'adresse à une mère qui a un thème en
  tête.
- **Le vocabulaire de ses clientes est constant** : « magnifique » d'abord,
  « mais aussi très bon » ensuite, et l'émerveillement de l'enfant comme
  récompense. C'est ce qu'on cite, et dans cet ordre.

---

### Le portrait

Katty travaille seule dans une cuisine d'Hermalle-sous-Argenteau, devant un mur
qu'elle a peint elle-même : des ronds vert d'eau, une colline rose, une balance
et un fouet dessinés au trait noir. C'est le décor de vingt de ses vingt-six
photos, et sa vitrine porte son numéro de GSM peint à la main sur le verre. Elle
publie une pièce presque tous les jours ouvrés depuis cinq ans, et elle est notée
5,0 sur 32 avis — la mieux notée de sa commune.

Ses clientes sont des mères de famille de la banlieue liégeoise. Elles écrivent
sur WhatsApp trois semaines avant, avec une capture d'écran trouvée sur Pinterest
et un prénom à faire écrire en lettres dorées : Gioia, Josephine, Célian, Louis,
Lucie. Le prénom est le produit.

Elle a monté un wedding cake perlé à trois étages avec des roses rouges, et le
mois suivant un Bob l'éponge jaune vif avec des bras en carton. Les deux avec le
même sérieux, la même crème au beurre lissée au millimètre.

- Elle n'est pas une pâtissière **de bon goût**, elle est une pâtissière **au
  service du goût des autres**.
- Elle ne vend pas un **produit**, elle rend un **thème** — le K-pop, les
  dinosaures, CR7, le maquillage, la jungle.
- Elle ne cherche pas la **sobriété**, elle cherche la **ressemblance** : que ça
  ressemble exactement à ce que l'enfant avait dans la tête.

Ce qu'elle refuse, et qu'elle écrit elle-même : « jamais à l'avance, jamais
congelé », « six à dix personnes maximum, parce qu'au-delà on ne peut plus
corriger les gestes de chacun », « pas d'images générées, pas de décors achetés
tout faits ».

---

### L'audit du générique

Ce qui, dans le site actuel, se transplante tel quel sur une fleuriste, une
céramiste ou un studio de yoga. Liste à tuer, fichier par fichier.

| Fichier | Ce qui est transplantable |
| --- | --- |
| `app/globals.css` | La palette sauge / crème / or dans son entier (`--color-sauge-*`, `--color-creme-*`, `--color-or-*`). Aucun de ces onze verts n'existe dans ses photos. |
| `app/globals.css` | `.filet-or` — le filet doré dégradé qui sépare les sections. |
| `app/globals.css` | `.lueur-survol` — le reflet blanc qui traverse chaque bouton. Tic de page de vente SaaS. |
| `app/globals.css` | `@keyframes derive` / `respire` — l'animation d'ambiance perpétuelle. |
| `app/layout.tsx` | Cormorant Garamond + Jost + Parisienne. Le trio par défaut de « l'artisan premium ». |
| `components/Ambiance.tsx` | Trois blobs flous qui dérivent en fond. Le fichier entier. |
| `components/TitreSection.tsx` | Le trio surtitre petites capitales + filet doré + titre serif + chapô, répété **onze fois** sur le site. |
| `components/Reveal.tsx` | Le fondu-vers-le-haut de 24 px appliqué uniformément à tous les blocs de toutes les pages. |
| `app/page.tsx` L.77-125 | La grille de trois cartes `rounded-3xl` identiques pour les prestations. |
| `app/page.tsx` L.193-197 | La ligne de chiffres-clés `1 087 / 30 / 100 %`. |
| `app/page.tsx` L.226-261 | Le bloc d'avis sur fond vert foncé avec le glyphe de guillemets doré. |
| `components/Hero.tsx` L.113-122 | Les trois repères chiffrés sous les boutons du hero. |
| `components/Hero.tsx` L.148-158 | La carte flottante « Fait main, ici » posée en bas à gauche de la photo. |
| `components/Hero.tsx`, `Nav`, `Footer`, `DemandeWhatsapp`, `ListeAteliers`, `BandeauSaison`, `not-found` | `rounded-full` sur absolument tous les boutons. |
| `Hero`, `PagePrestation`, `page.tsx` | `shadow-[0_40px_80px_-45px_rgba(38,64,58,0.45)]` sous chaque visuel. L'ombre molle générique. |
| `components/Nav.tsx` | Le nom écrit en Parisienne : un faux script qui imite son vrai logo sans être lui. |
| `components/CadreAttente.tsx` | Les dégradés diagonaux pastel. |
| `components/BulleWhatsapp.tsx` | La pastille verte `#25D366` avec halo flouté qui respire. |
| `components/Footer.tsx` | « Pâtisserie artisanale · Commandes 2 à 3 semaines à l'avance ». |
| `app/page.tsx` (structure) | L'enchaînement hero 2 colonnes → bandeau → 3 cartes → 4 étapes numérotées → portrait 2 colonnes → galerie → avis fond sombre → formulaire. C'est le squelette d'un gabarit, pas d'une maison. |

---

## Phase 1 — L'idée directrice

# « Rien ne flotte : tout est posé. »

**La preuve.** Sur les vingt-six photos, aucune pièce n'est en l'air. Chacune est
posée sur son disque : le cake board blanc (01, 03, 04, 07, 09, 10), le plateau
doré (02), le plateau gris perle (11), l'assiette blanche (06), la planche du
tour à gâteau (ateliers 02), la plaque blanche (08, 12, 14). Son logo est
lui-même un disque posé sur du blanc, dont une bulle s'échappe. Sur ses boîtes,
ce logo est une **pastille ronde collée** sur un bandeau (photos 18, 20, fête des
pères). Et le mur devant lequel elle photographie est un mur de ronds vert d'eau
posés sur du blanc.

Elle ne pose jamais un gâteau sans son plateau. Le plateau est la discipline :
c'est ce qui fait qu'une pièce chargée de macarons, de papillons et de disco
balls reste tenue. **Le site applique la même discipline à la générosité.**

**Où ça s'incarne, concrètement :**

1. **La ligne de pose.** Un filet horizontal d'1 px traverse la largeur utile.
   Titres, photos, prix, boutons *reposent* dessus — ils ne flottent pas dans une
   carte ombrée. Il n'y a aucune ombre portée sur ce site.
2. **Le socle.** Chaque photo est présentée sur un plateau blanc qui dépasse de
   16 px **par le bas uniquement**, et qui porte sa légende. Un ensemble
   hétérogène devient une série parce que tout arrive sur le même plateau.
3. **Le mouvement « poser ».** Rien ne monte en fondu. Ce qui apparaît **descend
   de 10 px sur sa ligne et s'y arrête net**, sans rebond. C'est le geste de la
   main qui dépose le carton sur la table.
4. **La transgression : le décor déborde toujours du plateau.** Sur chaque page,
   exactement **un** élément franchit sa ligne ou sort de la colonne — parce que
   sur ses photos, les papillons sur tige, les fleurs et la crème débordent
   toujours du cake board. Une règle stricte et une seule sortie de route.

---

## Phase 2 — Le système

### Couleur

Échantillonnée, pas imaginée. Méthode : histogramme des pixels saturés
(s > 28 %, v > 35 %) sur les 26 photos, plus des recadrages ciblés.

**Ce que la mesure a donné.** La famille de teinte largement dominante sur
l'ensemble du corpus est **30–45°** — le biscuit, le macaron, le caramel, le
lettrage acrylique doré. La deuxième famille, et de loin la plus identifiable,
est **336–350°** : la crème au beurre framboise (`#CE6A7C` sur le macaron de la
photo 12, `#D1748B` sur la fête des mères, `#C67091` sur le lettrage rose de la
photo 07). Le vert n'apparaît nulle part ailleurs que sur le mur et dans le logo.

| Rôle | Valeur | Contraste /fond | Ce que la couleur a le droit de faire |
| --- | --- | --- | --- |
| `--fond` — papier sucre | `#F9F3EB` | — | Le fond de toutes les pages. Rien d'autre. |
| `--plateau` — le blanc du cake board | `#FFFFFF` | 1.10 | Surfaces posées : socle des photos, disque du logo, panneaux. **Réservé** : c'est ce qui signale « ceci est posé ». |
| `--encre` | `#2A1D22` | **14.68** | Tout le texte courant, les titres, les boutons primaires, le fond du pied de page. Noir chaud à dominante framboise, relevé sur les rouges profonds des photos 01-mariages et 16. |
| `--encre-doux` | `#5E4B50` | **7.33** | Texte secondaire, légendes, libellés. Jamais en dessous de 13 px. |
| `--framboise-700` | `#A62A4C` | **6.23** | La couleur de marque. Liens, focus, chiffres, pastilles, accent des titres. |
| `--framboise-800` | `#8C1F3E` | **8.00** | État survolé / actif de la précédente. Blanc dessus : 8.82. |
| `--framboise-500` | `#D1607A` | 2.80 | **Graphique uniquement** — pastilles, filets, aplats. Jamais de texte. C'est la crème au beurre mesurée. |
| `--framboise-100` | `#FBE9EC` | 1.06 | Aplats de fond, surlignage de sélection. |
| `--or-700` | `#8A6B2A` | **4.52** | Le lettrage acrylique. Accent rare : au maximum **une** occurrence par page, sur un mot. AA à partir de 16 px. |
| `--or-400` | `#C9A961` | 2.13 | Filet et pastille dorés uniquement, jamais de texte sur fond clair. Sur `--encre` : 7.19. |
| `--trait` | `#E4D9CE` | 1.26 | La ligne de pose, les séparateurs. |
| `--trait-fort` | `#C9B9AC` | 1.72 | Bordures de champs au repos. |

**Interdits chromatiques.** Aucun vert. Aucun dégradé. Aucune ombre portée
colorée. Aucun `backdrop-blur` décoratif.

#### Le cas du logo — la zone réservée

Le problème : `public/logo.jpg` est un lavis vert d'eau, et la palette du site
est framboise. Les faire cohabiter en les mélangeant produirait une bouillie.
On ne les mélange donc pas — on les **sépare physiquement**, exactement comme
elle le fait déjà sur ses boîtes.

1. **Le logo n'est jamais posé sur le fond.** Il occupe toujours un **disque
   blanc pur** (`--plateau`), avec une réserve égale à 12 % du diamètre. C'est le
   même geste que la pastille ronde collée sur ses bandeaux de packaging.
2. **Le vert d'eau ne sort jamais de ce disque.** Il n'entre pas dans la palette.
   Aucun texte, aucun filet, aucun bouton, aucun fond du site n'est vert. Le vert
   n'existe qu'à l'intérieur du cercle, où il redevient ce qu'il est : une
   étiquette.
3. **Taille minimale : 40 px.** En dessous, on n'utilise pas le logo.
4. **En dessous de 40 px : le monogramme dérivé.** On reprend **la bulle** — la
   sphère photographique en haut à gauche du logo — redessinée en un disque
   `--framboise-700` portant un croissant de lumière blanc. Favicon, icône
   d'application, puce de liste. Il tient en 32 px et il dit le nom.
5. **Sur fond sombre** (pied de page), le disque reste blanc. C'est précisément
   ce qui le fait lire comme une étiquette collée — ce qu'il est.

Le logo n'est ni redessiné, ni recolorisé, ni recadré. Il est **mis en réserve**.

#### Les six accents saisonniers

`content/saisons.json` contient six couleurs dont elle est propriétaire et qu'elle
peut changer : `#D9722F` (Halloween), `#B03A48`, `#2F6B54`, `#C78BA6`, `#B04A63`,
`#4F7A6B`. Trois d'entre elles échouent au contraste AA avec du blanc dessus
(Halloween 3.28, Pâques 2.74, Fête des pères 4.85 en dessous de 4.5 pour le texte
fin). Le système ne peut donc pas leur confier du texte.

**La règle, valable pour toute couleur qu'elle saisira à l'avenir :**

> L'accent saisonnier n'est jamais porteur de texte et n'est jamais un fond de
> bouton. Il a droit à trois choses, et trois seulement : **la pastille** du
> bandeau, **le filet** sous le titre de l'opération, et **la bande de 4 px** en
> haut du panneau. Le bouton « Commander » de l'opération reste `--encre` avec
> une pastille à l'accent.

Le `accentClair` (`#FBEEE3` et cousins) est autorisé comme **surface** sous du
texte `--encre` : le contraste y est supérieur à 13 dans les six cas. Halloween
en orange ne peut donc pas déchirer le système : l'orange n'a nulle part où
mordre.

---

### Typographie

**Interdits respectés** : ni Cormorant Garamond, ni Playfair, ni Jost, ni Inter,
ni Poppins, ni Montserrat, ni Great Vibes, ni Lato.

**Titres — Fraunces** (variable, axes `SOFT` et `WONK`, `opsz` optique).
Justification par le caractère : c'est un romain à empattements dont les
terminaisons s'arrondissent quand on pousse l'axe `SOFT`, et dont l'axe `WONK`
tord les italiques et le `g`. Réglé à `SOFT 80, WONK 1`, il donne des lettres
grasses, bombées, un peu bancales — la crème au beurre sortie de la douille.
C'est le seul caractère de cette liste qui soit à la fois généreux et tenu. Il
porte aussi bien « Bob l'éponge » que « Le gâteau du grand jour ».

**Texte — Karla** (variable). Une linéale à l'anglaise, aux formes légèrement
carrées et aux détails un peu gauches (`a`, `y`, `R`, `æ`), très lisible en petit
corps et parfaitement équipée pour le français accentué. Elle a du caractère sans
prendre la parole, et ses chiffres tabulaires servent les prix.

**Le script reste le logo, et rien d'autre.** Aucune police script n'est chargée.

#### L'échelle

| Nom | Famille | Taille | Interligne | Approche | Graisse | Longueur max |
| --- | --- | --- | --- | --- | --- | --- |
| `t-affiche` | Fraunces | `clamp(2.75rem, 7.2vw, 5.25rem)` | 0.96 | **−0.035em** | 400 | 16 mots |
| `t-1` | Fraunces | `clamp(2.1rem, 4.6vw, 3.4rem)` | 1.00 | −0.028em | 400 | 12 mots |
| `t-2` | Fraunces | `clamp(1.5rem, 2.4vw, 1.875rem)` | 1.12 | −0.018em | 500 | — |
| `t-3` | Fraunces | `1.0625rem` | 1.3 | −0.005em | 600 | — |
| `corps-l` | Karla | `1.0625rem` | 1.62 | 0 | 400 | **62ch** |
| `corps` | Karla | `0.9375rem` | 1.65 | 0 | 400 | **68ch** |
| `petit` | Karla | `0.8125rem` | 1.5 | 0 | 400 | 70ch |
| `etiquette` | Karla | `0.6875rem` | 1.2 | **+0.14em**, capitales | 600 | 6 mots |
| `prix` | Fraunces | `1.125rem` | 1 | −0.01em | 500 | — |
| `date` | Fraunces | `2.75rem` | 0.9 | −0.03em | 400 | — |

**Détails optiques, non négociables :**

- Approche négative uniquement au-dessus de 2 rem. En dessous : zéro. Le seul
  espacement positif du site est celui de `etiquette`, sur des capitales.
- `font-variant-numeric: tabular-nums` sur tous les prix, toutes les dates
  chiffrées, tous les compteurs de jours. Les colonnes de prix s'alignent.
- Ligatures et crénage actifs partout (`kern`, `liga`, `calt`).
- `text-wrap: balance` sur `t-affiche`, `t-1`, `t-2` — pas de veuve d'un mot.
- `text-wrap: pretty` sur tous les paragraphes.
- `hanging-punctuation: first` sur les citations, et les guillemets français
  `« »` avec espace fine insécable, jamais les guillemets droits.
- Aucun texte justifié. Aucun texte centré au-delà de trois lignes.
- **Les axes de Fraunces s'appliquent partout où elle sert**, y compris hors
  des balises `<h1>`–`<h4>` : prix, numéros, nom de la maison. C'est le rôle de
  l'utilitaire `.en-titre`. Sans lui, le caractère perdrait ses empattements
  bombés et son léger travers — c'est-à-dire tout ce pour quoi il a été choisi.
- **Typographie française appliquée au contenu** (`lib/typo.ts`) : apostrophe
  courbe, espace fine insécable avant `! ? : ;` et à l'intérieur des guillemets
  `« »`. Elle s'applique aux textes de `content/`, pour qu'on puisse continuer à
  y taper une apostrophe droite sans que ça se voie à l'écran.

---

### Grille et rythme

- **Largeur utile** : `73.75rem` (1180 px). Gouttières 20 px / 32 px à partir de
  `sm`.
- **Colonne de texte** : jamais plus de 62ch en corps large, 68ch en corps.
- **Échelle d'espacement** (multiples de 4, rythme de 8) :
  `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`. Rien entre.
- **Rythme des sections** : 96 px (mobile) / 128 px (desktop) d'une section à la
  suivante. 24 px entre une ligne de pose et ce qu'elle porte. 48 px entre le
  titre d'une section et son contenu.
- **La règle** : tout s'aligne sur la colonne de gauche du conteneur et sur les
  lignes de pose. Le site est ferré à gauche, du début à la fin.
- **La transgression, une par page** : un visuel sort du conteneur par la droite
  jusqu'au bord de la fenêtre, ou franchit sa ligne de pose. Le décor déborde
  toujours du plateau. Une seule fois par page — deux, et ce n'est plus une
  transgression, c'est du désordre.

---

### Traitement photo

Les 26 photos sont prises au smartphone, dans une cuisine domestique, à des
qualités très inégales (de 640×1136 à 3090×3771). La charte les transforme en
série par cinq contraintes.

1. **Le socle.** Toute photo est présentée sur un plateau `--plateau` qui dépasse
   de 16 px **par le bas seulement**, et porte sa légende en `petit`
   `--encre-doux`. Jamais de cadre sur les quatre côtés (ce serait un polaroïd),
   jamais rien en haut ni sur les côtés.
2. **Deux formats, pas trois.** `4/5` (portrait) partout, `1/1` (carré) dans les
   emplacements carrés du feuilleté d'accueil. Dans la galerie, **un seul
   format** : c'est l'uniformité des plateaux qui transforme un ensemble
   hétérogène en série, et une grille régulière (et non une mosaïque en
   colonnes) préserve l'ordre de lecture voulu par les préfixes `01-`, `02-`.
   Le `4/5` n'est
   pas un choix arbitraire : vingt-sept des vingt-neuf fichiers sont en portrait,
   entre 0,75 et 0,82 de rapport — c'est le format Instagram, celui qu'elle
   cadre déjà. Recadrer en `4/5` est ce qui rogne le moins. Le format est déduit
   des proportions réelles du fichier, pas choisi à la main. Recadrage
   `object-cover`, centré. Aucun filtre, aucune désaturation : les couleurs sont
   le sujet.
3. **Le grand format se mérite, et c'est automatique.** `lib/galerie.ts` lit les
   dimensions réelles de chaque fichier au moment de la construction (en-tête
   JPEG/PNG/WebP, lu à la main dans `lib/dimensions.ts`, sans dépendance). Une
   photo de moins de **1000 px** de large n'est jamais choisie pour un grand
   emplacement — ouverture de page, tête de prestation, panneau de saison :
   `photoPrincipale()` prend la première du dossier qui tienne la charge. Le
   contrôle qualité est dans le système, pas dans la vigilance de quelqu'un.
   Dans la galerie, toutes les vignettes ont la même largeur : le rythme vient
   des proportions réelles, pas d'un patron décoratif.
   - Mesure du fonds actuel : **26 fichiers sur 29 ont droit au grand format**
     (de 1080 à 3090 px de large).
   - **Trois sont relégués aux petites vignettes**, tous à 640 px de large et
     tous flous ou mal cadrés : `gateaux/02-number-cake-fruits-rouges`,
     `gateaux/17-cookies-maison`, `ateliers/02-lissage-dans-l-atelier`. Ce sont
     exactement les trois qu'on aurait retirées à la main.
4. **Ordre de lecture.** Le préfixe numérique du nom de fichier reste l'unique
   ordonnanceur. `01-` passe en premier et en grand. Le comportement décrit dans
   `public/photos/LISEZ-MOI.md` ne change pas.
5. **Les faibles ne disparaissent pas.** Une photo floue en petit format, à côté
   de trois nettes, ne se remarque pas. C'est le mélange des tailles qui la
   trahissait.

---

### Motion

**Une courbe.** `--pose: cubic-bezier(0.16, 0.84, 0.24, 1)` — départ rapide,
freinage long, arrêt net. Aucun rebond, aucun ressort. C'est la main qui dépose.

**Trois durées.** `--vif: 160ms` (survols, couleurs, focus) · `--pose-duree:
380ms` (états, ouvertures) · `--ample: 620ms` (entrées).

**Les règles d'emploi :**

| Situation | Ce qui se passe |
| --- | --- |
| Entrée d'un bloc au défilement | `translateY(−10px) scale(1.012)` → repos, opacité 0 → 1, `--ample`. **Il descend, il ne monte pas.** |
| Qui a le droit d'entrer | Le **premier** bloc d'une section et les photos. Un paragraphe sous un titre déjà animé n'anime pas. Fini le fondu appliqué à tout. |
| Cascade | 60 ms de décalage, plafonnée à 3 éléments (180 ms). Au-delà, tout arrive ensemble. |
| Survol d'un élément posé | Le socle s'élargit de 6 px vers le bas. L'élément ne bouge pas, ne se soulève pas, ne grandit pas. |
| Survol d'un bouton | La pastille glisse de 4 px vers la droite. Le fond change de teinte en `--vif`. |
| Focus clavier | Anneau `--framboise-700` de 2 px, décalé de 3 px, rayon 3 px. Dessiné, jamais `outline: auto`. |
| Transition de page | Le contenu descend de 8 px et s'arrête, `--pose-duree`. |
| Animation perpétuelle | **Aucune.** Pas de blob, pas de halo, pas de respiration. |

`prefers-reduced-motion: reduce` coupe tout : durées à 0.01 ms, aucun décalage,
aucun `transform` d'entrée, `scroll-behavior: auto`.

---

### Composants

| Composant | Décision |
| --- | --- |
| **Bouton primaire** | Plaque `--encre`, rayon **6 px** (pas une pilule : la pilule est le défaut de tout le monde), texte `--plateau` en `petit` graisse 600, et **une pastille pleine de 6 px à gauche** — la bulle. Au survol, la pastille glisse de 4 px, le fond passe à `--framboise-800`. |
| **Bouton secondaire** | Même plaque, fond transparent, filet `--trait-fort` d'1 px, texte `--encre`. La pastille est un cercle vide qui se remplit au survol. |
| **Lien d'action** | Texte `--framboise-700` posé sur un filet d'1 px qui se dessine de gauche à droite au survol. C'est une ligne de pose miniature. |
| **Champ de formulaire** | Pas de boîte. Libellé en `etiquette` au-dessus, puis le champ **sans fond et sans bordure sauf en bas** : un filet de 2 px `--trait-fort` qui devient `--framboise-700` au focus. Un champ, c'est une ligne sur laquelle on pose une réponse. |
| **Cartes** | Il n'y en a pas. Les prestations sont un **feuilleté éditorial** : trois lignes pleine largeur, photo + texte, numérotées dans une pastille, séparées par des lignes de pose. Jamais trois rectangles identiques côte à côte. |
| **Étiquette** (Complet, places restantes) | Pastille pleine de 6 px + texte `etiquette`. Aucun fond, aucune pilule colorée. |
| **Bandeau saisonnier** | Panneau `--plateau` sur fond `accentClair`, bande de 4 px à l'accent en haut, pastille à l'accent, filet à l'accent sous le titre. Bouton `--encre`. L'accent ne porte jamais de texte. |
| **Bulle WhatsApp** | Le seul cercle plein du site — c'est une bulle, c'est cohérent. Fond `--encre`, glyphe blanc, et sur grand écran une plaque « Écrire sur WhatsApp » attachée à gauche. Pas de vert `#25D366`, pas de halo, pas d'ombre floue. La reconnaissance passe par le glyphe. |
| **État vide** (photo absente) | Plateau blanc, cercle au trait `--trait-fort` d'1 px avec sa petite bulle de reflet, légende « photo à venir » en `etiquette`. Il tient la page sans faire semblant d'être une photo. |
| **Cadres d'attente** | Mêmes proportions que les vraies photos, même socle : une page sans photos a l'air d'une page qui attend ses photos. |
| **Sélection de texte** | Fond `--framboise-100`, texte `--framboise-800`. |
| **Curseur de galerie** | `zoom-in` sur les vignettes, `zoom-out` sur la visionneuse. |
| **404** | Un plateau vide, au centre, avec le cercle au trait — et « Il n'y a rien sur ce plateau. » |

---

## Ce qui ne bouge pas

`content/*` reste la seule source de vérité, modifiable sans savoir coder. Le
dépôt de photos reste « je dépose un fichier, il est publié ». Le moteur
saisonnier, WhatsApp, les métadonnées, le `schema.org` Bakery, le sitemap, le
robots, l'image de partage, le statique intégral et l'accessibilité AA : intacts.
