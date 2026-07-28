# Les dates d'ateliers — `ateliers.json`

Le fichier est **volontairement vide**.

Les trois ateliers qui s'y trouvaient (« Atelier cupcakes 35 € »,
« Initiation à la pâte à sucre 95 € », « Biscuits décorés de Noël 45 € »)
n'existaient nulle part dans les publications de Katty. Pire, l'un d'eux
proposait un cours de pâte à sucre alors qu'elle écrit noir sur blanc, dans sa
story « Commander » : **« Je ne travaille pas la pâte à sucre. »**

Tant que Katty n'a pas donné de vraies dates, la page ateliers affiche son état
d'attente — « Aucune date au programme » avec un bouton pour se faire prévenir.
C'est honnête, et c'est mieux qu'un agenda inventé.

## Le seul atelier confirmé

Relevé sur son affiche Instagram (story à la une « Ateliers ») :

| | |
| --- | --- |
| Nom | Atelier Cupcakes & Meringues |
| Public | **Uniquement pour les enfants** |
| Horaire | 13h00 — 16h30 |
| Lieu | Rue Wérihet 4, 4681 Hermalle-sous-Argenteau |
| Prix | **60 € par enfant** |
| Au programme | Réalisation de cupcakes et meringues · décoration gourmande et créativité · chaque enfant repart avec toutes ses créations |
| Réservations | WhatsApp 0497 54 11 75 |

Il est décrit sur `/ateliers` (voir `content/prestations.ts`). Il ne manque que
les **dates**.

## Ajouter une date

Copiez ce bloc dans le tableau, avec une vraie date à venir :

```json
{
  "id": "cupcakes-meringues-2026-09-07",
  "titre": "Atelier Cupcakes & Meringues",
  "date": "2026-09-07",
  "heure": "13h00 — 16h30",
  "duree": "3h30",
  "public": "Uniquement pour les enfants",
  "places": 8,
  "restantes": 8,
  "prix": "60 € par enfant",
  "lieu": "Atelier de Hermalle-sous-Argenteau",
  "description": "Réalisation de cupcakes et de meringues, décoration gourmande et créativité. Chaque enfant repart avec toutes ses créations.",
  "photo": "ateliers/01-atelier-enfants-poche-a-douille.jpg"
}
```

Une date passée disparaît toute seule du site (`lib/ateliers.ts`) : il n'y a
jamais d'atelier périmé affiché, même si personne ne fait le ménage.
