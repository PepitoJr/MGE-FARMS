# DESIGN : site vitrine MGE Farms

**Intention** : une ferme sobre et chaleureuse, où l'on voit l'animal, son prix et le bouton WhatsApp sans chercher.

**Chef retenu** : `impeccable`, en critique et finition, sur l'identité existante. Ne pas le combiner avec `taste-skill`, `ui-ux-pro-max` ou `frontend-design`.

**Lecteur type** : téléphone Android modeste, 360 à 390 px de large, données payantes, une seule main.

## Couleurs

Tirées du logo. Définies dans `app/globals.css`, jamais en dur dans un composant.

| Nom | Valeur | Usage |
| --- | --- | --- |
| `paper` | `#f7f3ea` | Fond de page, cartes, texte sur vert |
| `surface` | `#efe8da` | Fond de Produits, Questions et du formulaire |
| `line` | `#ddd3c0` | Filets |
| `ink` | `#1e2a1c` | Texte, texte des boutons |
| `muted` | `#4d5948` | Texte secondaire (6,1:1 au moins) |
| `brand` | `#2e6b2e` | Filet d'en-tête de tableau, contour de focus |
| `brand-deep` | `#1f4d22` | Liens, bande « Commander », pied de page |
| `on-brand` | `#e3ead9` | Texte secondaire sur vert (7,9:1) |
| `accent` | `#e8842a` | **Boutons seulement** |
| `accent-hover` | `#f09a4c` | Survol des boutons |
| `field-line` | `#8a7d63` | Bordure des champs (3,3:1 au moins) |

Rythme des fonds : papier, surface, papier, **vert**, papier, surface, papier, vert. Une seule bande verte dans la page, « Commander en quatre étapes », en plus du pied de page.

## Polices et tailles

Fraunces (graisse 400) pour les titres, 600 pour le nom de la ferme. Source Sans 3 pour le reste, 400 et 600. Pas de troisième police.

| Élément | Téléphone | Tablette | Ordinateur |
| --- | --- | --- | --- |
| Titre d'accueil | 36 à 40 px | 48 px | 60 px |
| Titre de section | 32 px | 41 px | 48 px |
| Titre de fiche | 24 px | 24 px | 24 px |
| Texte courant | 17 px | 17 px | 17 px |
| Légende de photo | 14 px | 14 px | 14 px |

Pas de petite ligne au-dessus d'un titre. Prix en chiffres alignés (`tabular-nums`).

## Espacements

- Largeur utile 72 rem ; marges de 20 px sur téléphone, 32 px ensuite.
- Sections : 56 px en haut et en bas sur téléphone, 96 px dès 768 px.
- Cible tactile : 44 px au moins, 48 px pour les boutons et les champs.

## Composants

- **Bouton** (`.btn`) : un seul style, orange, texte foncé, angles de 8 px. Pleine largeur dans les fiches sur téléphone.
- **Barre WhatsApp** : fixe en bas sous 768 px. Tant qu'elle est là, aucun autre bouton générique « Commander sur WhatsApp » dans la page ; seuls restent les « Commander » des fiches. Le pied de page réserve sa hauteur.
- **Message WhatsApp** : un produit nommé depuis une fiche ; ailleurs, la liste des produits à choisir. Jamais « vos produits ».
- **Lignes de prix** (`.rows`) et **grille** (`.price-table`) : libellé à gauche, prix à droite, filet fin. Aucune carte dans une carte.
- **Fiche** (`.card`) : fond papier, filet de 1 px, angles droits, sans ombre.

## Photos

- Angles droits, sans filtre ni texte posé dessus, hormis la légende.
- Sur téléphone, la photo vient avant le texte ; celle de l'accueil touche les deux bords.
- Une photo ne sert qu'une fois dans la page.
- Tant qu'une photo a un champ `credit`, le site dit « Photo d'illustration » : légende dans le coin pour l'accueil, l'élevage et la ferme ; une phrase en tête de Produits. La mention disparaît avec le champ.
- À l'accueil, des bâtiments d'élevage modernes : choix du propriétaire (21 décembre 2026), une image qui « reflète notre futur ». La légende « Photo d'illustration » reste obligatoire tant que ce ne sont pas les bâtiments de la ferme.
- Élevage et La ferme : photo au-dessus du texte jusqu'à 1023 px, à côté ensuite, sur toute la hauteur du texte.

## Mouvement

Une entrée discrète du texte d'accueil, 700 ms, une seule fois. La photo d'accueil s'affiche sans animation, pour arriver vite. Rien d'autre, sauf le survol et l'appui des boutons et liens. `prefers-reduced-motion` respecté.

## Mots

Vouvoiement, phrases courtes, mots de tous les jours. À ne pas employer : pédiluve, cheptel, bande (d'animaux), prérempli. « Clapier » et « cuniculture » sont expliqués dans la même phrase.

## Interdits

3D, carrousel automatique, icônes décoratives, dégradés, ombres, texte ou contour orange, superlatifs, témoignage, chiffre ou label inventé, animal généré par IA, photo d'illustration présentée comme celle de la ferme.
