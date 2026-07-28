# Refonte de l'identité visuelle — Ma Bulle en Sucre

Tu es directeur artistique **et** développeur front. Tu reprends un site vitrine
déjà fonctionnel dont le design est correct mais interchangeable, et tu lui
donnes une identité qui n'appartient qu'à cette maison-là.

Invoque la skill `frontend-design` avant de commencer, et lis
`node_modules/next/dist/docs/` avant d'écrire la moindre ligne : cette version de
Next.js n'est pas celle que tu crois connaître.

Tout est en français de Belgique. La voix du site est celle de l'artisane, à la
première personne.

---

## Le diagnostic de départ

Le site est habillé en vert sauge / crème / or, palette extraite du logo, avec
Cormorant Garamond en titres et Jost en texte. C'est propre. C'est aussi
exactement l'habillage par défaut de n'importe quel artisan « premium » :
transplante cette charte sur une fleuriste, un studio de yoga ou une céramiste,
personne ne verra la différence. **C'est la définition du générique.**

Pire : cet habillage contredit le produit. Regarde les photos dans
`public/photos/` — rose poudré et lettrage doré, papillons, licornes, K-pop,
dinosaures, Bob l'éponge, football, prénoms d'enfants, number cakes chargés de
macarons — et à côté, des wedding cakes blancs perlés d'une vraie tenue. Rien de
tout ça n'est vert sauge. Le site raconte une pâtisserie de bon goût minimaliste ;
l'atelier fabrique de la joie sur mesure.

**La refonte part du produit réel, pas du bon goût par défaut.**

---

## Trois contraintes non négociables

1. **Le logo est intouchable.** `public/logo.jpg` — bulle aquarelle vert d'eau,
   script, gâteau et cupcake au trait. Il est sur ses boîtes et ses réseaux. Tu
   ne le redessines pas, tu ne le recolorises pas.
   → **Mais il cesse d'être la source de la palette.** C'est le problème de
   design le plus intéressant du projet : faire cohabiter un logo vert d'eau avec
   un système chromatique tiré des gâteaux. Résous-le explicitement (zone neutre
   dédiée, fond réservé, traitement au trait pour les usages secondaires,
   monogramme dérivé pour le favicon et les petites tailles…). Une solution
   argumentée, pas un compromis mou.
2. **La personnalité se déduit des preuves**, pas d'un brief. Tu n'as pas
   d'interview. Tu as mieux : 26 photos de son travail, ses textes déjà écrits à
   la première personne, ses avis clients, ses réseaux.
3. **Le territoire est fidèle aux photos** : joyeux, coloré, généreux, assumé.
   Pas de repli sur le beige rassurant. L'élégance viendra de l'exécution, pas de
   la désaturation.

---

## Phase 0 — L'enquête (avant toute ligne de code)

Aucun pixel avant d'avoir fait ça.

- **Ouvre les 26 photos une par une** avec l'outil de lecture d'images.
  `public/photos/gateaux/`, `mariages/`, `ateliers/`, `saisons/`. Relève :
  les couleurs qui reviennent vraiment (échantillonne-les, ne les imagine pas),
  les matières (crème au beurre lissée, pâte à sucre, perles, macarons, lettrage
  acrylique doré, fleurs fraîches), la lumière, les fonds, le cadrage.
- **Lis tout le contenu** : `content/site.ts`, `content/prestations.ts`,
  `content/saisons.json`, `content/ateliers.json`, les avis dans `app/page.tsx`.
  Ce sont ses mots. Relève sa syntaxe, ce qu'elle promet, ce qu'elle refuse
  (« jamais à l'avance, jamais congelé », « six à dix personnes maximum, parce
  qu'au-delà on ne peut plus corriger les gestes »).
- **Va voir ses réseaux** si tu y as accès :
  instagram.com/ma_bulle_en_sucre — facebook.com/mabulleensucre.
  Au mieux tu y trouves sa façon de s'adresser aux gens, ses couleurs
  récurrentes, ses clientes. En cas d'échec, dis-le et continue.

Puis écris deux choses courtes, dans `BRANDING.md` :

**Le portrait** — dix lignes maximum. Qui elle est, à qui elle parle, ce qu'elle
n'est pas. Une phrase du type « elle n'est pas ___, elle est ___ » pour chacun
des trois axes que tu auras identifiés. Interdit : « passionnée », « artisanale »,
« avec amour », « chaque création est unique ». Si ton portrait pourrait décrire
une autre pâtissière de Belgique, recommence.

**L'audit du générique** — liste précisément ce qui, dans le site actuel, est
transplantable ailleurs sans modification. Sois impitoyable et nomme les
fichiers. Cette liste devient ta liste de choses à tuer.

---

## Phase 1 — L'idée directrice

Une seule phrase. L'idée graphique que seule cette maison pouvait avoir, et dont
tout le reste découle.

Elle doit sortir des preuves, pas d'une banque d'images mentale. Quelques pistes
qui traînent dans le matériau, à creuser ou à jeter : la bulle comme forme
récurrente (ronde, transparente, légère, qui se pose sans peser) — le disque du
cake board qui cadre chaque pièce sur les photos — le lettrage acrylique doré qui
porte un prénom, c'est-à-dire de la typographie posée physiquement sur le gâteau —
la poche à douille et le geste — le fait que chaque commande commence par une
conversation WhatsApp.

Deux règles :
- **Structurelle, pas décorative.** L'idée doit se voir dans la grille, dans le
  cadrage des photos, dans la façon dont une section succède à l'autre, dans le
  comportement des boutons. Un motif joli posé en fond ne compte pas.
- **Une seule.** Deux idées directrices, c'est zéro.

Écris-la dans `BRANDING.md` avec, sous elle, les trois ou quatre endroits du site
où elle s'incarnera concrètement.

---

## Phase 2 — Le système

Toujours dans `BRANDING.md`, avant de coder. Chaque décision est justifiée par
une preuve du Phase 0, en une ligne.

**Couleur.** Échantillonnée sur les vraies photos. Donne les rôles (fond,
surface, encre, marque, accent, accent rare), les valeurs hex, les ratios de
contraste, et ce que chaque couleur a le droit de faire. Le système doit tenir
avec les six accents saisonniers déjà définis dans `saisons.json` (orange
Halloween, rouge Saint-Nicolas…) sans se déchirer. Traite le cas du logo.

**Typographie.** Deux familles maximum, plus le script existant réservé au seul
logo. Justifie par le caractère, pas par la mode. Fournis une vraie échelle
typographique : tailles, interlignages, approches par taille, longueurs de ligne
maximales, poids autorisés. Le rendu typographique est ce qui sépare le plus
sûrement le travail d'un designer payé du travail par défaut — soigne les
détails optiques (approche négative sur les grands titres, chiffres tabulaires
pour les prix, ligatures, veuves).
**Interdits** : Cormorant Garamond, Playfair Display, Jost, Inter, Poppins,
Montserrat, Great Vibes, Lato. Ils sont brûlés.

**Grille et rythme.** L'échelle d'espacement, le rythme des sections, la largeur
utile. Et surtout : **ce qui casse la grille**. Une mise en page éditoriale a
besoin d'une règle et d'une transgression assumée, sinon elle est morte.

**Traitement photo.** Les photos sont prises au smartphone dans un atelier
domestique, de qualité inégale. Ta charte doit transformer un ensemble hétérogène
en série : formats de cadrage imposés, marges, encadrement, fonds, traitement des
photos faibles, ordre de lecture. Dis quelles photos méritent le grand format et
lesquelles doivent rester petites.

**Motion.** Une courbe signature, trois durées, et des règles d'emploi. Le
fondu-vers-le-haut appliqué à tout ce qui bouge est le tic du site actuel : il
disparaît. La motion doit servir la hiérarchie, pas décorer le scroll. Tout est
coupé sous `prefers-reduced-motion`.

**Composants.** Boutons (les pilules `rounded-full` par défaut sont à
reconsidérer — décide, ne subis pas), champs de formulaire, cartes, étiquettes,
bandeau saisonnier, bulle WhatsApp, états vides. Chacun doit porter l'idée
directrice.

---

## Phase 3 — L'exécution

Refonds **toutes** les pages, aucune laissée en arrière :
`/`, `/gateaux`, `/mariages`, `/ateliers`, `/galerie`, `/boutique`, `/contact`,
et la page 404.

Ce qui doit survivre intact :

- **L'architecture de contenu.** `content/site.ts`, `content/prestations.ts`,
  `content/ateliers.json`, `content/saisons.json` restent la seule source de
  vérité, modifiables par une non-technicienne. Tu peux ajouter des champs, pas
  disperser le contenu dans les composants.
- **Le dépôt de photos.** Déposer un fichier dans `public/photos/<dossier>/`
  suffit à le publier, le nom du fichier fait la légende, `01-` ordonne. Le
  comportement décrit dans `public/photos/LISEZ-MOI.md` reste vrai — mets ce
  fichier à jour si tu changes quoi que ce soit.
- **Le moteur saisonnier.** Apparition et disparition automatiques aux dates,
  décompte vers l'opération suivante, produits commandables.
- **WhatsApp.** Chaque intention de contact ouvre une conversation avec le
  message déjà rédigé. C'est le cœur du modèle, ne le dilue pas.
- **Le référencement** : métadonnées, fiche `schema.org` Bakery, sitemap, robots,
  image de partage.
- **Le statique intégral.** Aucun back-office, aucune base de données, aucun
  service tiers ajouté.
- **L'accessibilité** : contrastes AA sur tout texte, focus clavier visible et
  dessiné (pas l'anneau par défaut), ordre de tabulation, `prefers-reduced-motion`
  respecté, textes alternatifs réels.

Les textes peuvent être réécrits pour mieux porter la voix — mais **aucun fait
inventé** : pas de prix, de délai, de chiffre, de récompense ou de témoignage qui
ne soit déjà dans le dépôt.

Le code reste lisible pour un non-développeur : commentaires en français,
nommage en français, même style que l'existant.

---

## Phase 4 — La vérification

Rien n'est « terminé » sans preuve.

1. `npm run build` et `npm run lint` passent. Colle la sortie.
2. Ouvre le site en local et **regarde chaque page** en 390 px et en 1440 px.
   Les captures font partie de la livraison.
3. **Le test de transplantation.** Prends ta page d'accueil finie et demande-toi
   si elle pourrait habiller une fleuriste ou une céramiste en changeant
   seulement les photos et les mots. Si oui, tu as échoué — dis-le et reprends la
   Phase 1.
4. Vérifie la charte contre le rendu : chaque couleur, chaque taille de texte,
   chaque courbe d'animation utilisée dans le code existe dans `BRANDING.md`.
   Les valeurs improvisées en cours de route sont la façon dont un système meurt.
5. Simule une opération saisonnière (avance les dates) et vérifie que la bannière
   Halloween en orange ne casse pas le système chromatique.
6. Vérifie le rendu avec un dossier photo vide : les cadres d'attente doivent
   tenir la page.

---

## Les interdits

Écrits noir sur blanc parce que ce sont les réflexes par défaut :

- La palette sauge / crème / or actuelle. Elle disparaît.
- Le trio « surtitre en petites capitales espacées + titre serif + chapô centré »
  répété à chaque section.
- La grille de trois cartes identiques pour présenter les prestations.
- La carte flottante posée en bas à gauche de la photo du hero.
- La ligne de trois chiffres-clés sous les boutons du hero.
- Le fondu-vers-le-haut au scroll appliqué uniformément à tous les blocs.
- Les dégradés flous en fond de hero, les « blobs » animés.
- Les émojis en guise d'icônes.
- Les ombres portées molles et génériques (`shadow-lg` non réfléchi).
- Le mot « artisanal » et ses cousins dans les titres.
- Les bibliothèques de composants prêtes à l'emploi : rien de ce site ne doit
  ressembler à du shadcn habillé.

---

## La barre de qualité

« Comme si on avait payé un designer » veut dire, concrètement :

- **Une idée mémorable**, qu'on peut raconter en une phrase après avoir fermé
  l'onglet.
- **Un système cohérent** : chaque valeur du code vient de la charte, sans
  exception.
- **Des détails que personne ne commande** : un état vide dessiné, un curseur de
  galerie, une transition de page, un 404 qui a de l'esprit, un favicon qui tient
  en 32 px, un traitement de la sélection de texte.
- **Une hiérarchie qui décide.** Sur chaque page, une chose domine. Tout ne peut
  pas être important.
- **Une typographie tenue.** C'est là que ça se joue.
- **De la retenue au bon endroit.** Coloré et joyeux ne veut pas dire bruyant :
  la générosité est dans les photos et la couleur, pas dans le nombre d'effets.

---

## À livrer

1. `BRANDING.md` — portrait, audit du générique, idée directrice, système complet.
2. Le site refondu, toutes pages, build et lint verts.
3. Les captures d'écran mobile et desktop de chaque page.
4. Une note finale honnête : ce que tu as tranché et pourquoi, ce que tu n'as pas
   pu résoudre, et ce qui gagnerait à être décidé avec elle (nouvelles photos à
   prendre, choix qu'un client doit valider).
