# MGE Farms : site vitrine

Brief de projet, version 1, 21 décembre 2026.

Les éléments marqués `[À COMPLÉTER]` manquent encore. Ne jamais les remplacer par une information inventée.

## 1. Le projet

MGE Farms élève des poulets de chair et des lapins de race. L'activité a démarré en novembre 2026.

**But du site :** présenter la ferme, inspirer confiance et amener le visiteur à commander ou à poser une question.

**Action principale :** écrire sur WhatsApp. L'appel téléphonique et le formulaire viennent en second.

**Hors périmètre de la version 1 :** paiement en ligne, panier, compte client, blogue.

## 2. Informations à fournir

| Élément                                 | Valeur                                  |
| --------------------------------------- | --------------------------------------- |
| Logo (SVG ou PNG transparent)           | `[À COMPLÉTER]`                         |
| Numéro WhatsApp, avec indicatif du pays | `[À COMPLÉTER]`                         |
| Téléphone et courriel de la ferme       | `[À COMPLÉTER]`                         |
| Ville et quartier                       | `[À COMPLÉTER]`                         |
| Zone et frais de livraison              | `[À COMPLÉTER]`                         |
| Horaires de retrait ou de visite        | `[À COMPLÉTER]`                         |
| Liens des réseaux sociaux               | `[À COMPLÉTER]`                         |
| Nom de domaine                          | `[À COMPLÉTER]`                         |
| Langues du site                         | Français ; autre langue `[À COMPLÉTER]` |

### Produits et prix

| Produit                      | Format                          | Prix et devise  | Disponibilité   |
| ---------------------------- | ------------------------------- | --------------- | --------------- |
| Poulet de chair vivant       | Poids `[À COMPLÉTER]`           | `[À COMPLÉTER]` | `[À COMPLÉTER]` |
| Poulet de chair prêt à cuire | `[À CONFIRMER : offert ou non]` | `[À COMPLÉTER]` | `[À COMPLÉTER]` |
| Lapin de chair               | `[À CONFIRMER : offert ou non]` | `[À COMPLÉTER]` | `[À COMPLÉTER]` |
| Lapin reproducteur           | Races `[À COMPLÉTER]`           | `[À COMPLÉTER]` | `[À COMPLÉTER]` |

### Photos à prendre

- [ ] Vue d'ensemble de la ferme ou du bâtiment
- [ ] Poulets de la bande en cours
- [ ] Lapins, une photo nette par race
- [ ] Alimentation et abreuvement
- [ ] L'équipe au travail, avec l'accord des personnes
- [ ] Produit prêt à être remis au client

Conseils : lumière du jour, format horizontal, au moins 2000 px de large, enclos propre et sans filtre.

## 3. Structure

Une seule page, avec un menu qui mène aux sections.

1. **Accueil** : ce que vend la ferme, où elle se trouve, une grande photo réelle et le bouton WhatsApp.
2. **Nos produits** : poulets et lapins, avec format, prix, disponibilité et un bouton « Commander » par produit.
3. **Notre élevage** : conditions d'élevage, alimentation, hygiène et suivi. Uniquement des faits vérifiables.
4. **Comment commander** : choisir, écrire sur WhatsApp, confirmer, retirer ou se faire livrer.
5. **La ferme et l'équipe** : histoire courte, début de l'activité, formations suivies en élevage.
6. **Questions fréquentes** : livraison, quantité minimale, réservation d'une bande, modes de paiement.
7. **Contact** : WhatsApp, téléphone, carte, horaires et formulaire court.

Sur mobile, le bouton WhatsApp reste visible pendant le défilement.

### Message WhatsApp prérempli

```text
Bonjour MGE Farms, je suis intéressé par : [produit].
Quantité :
Ville ou quartier :
```

Format du lien : `https://wa.me/NUMERO?text=MESSAGE_ENCODE`
Le numéro s'écrit avec l'indicatif du pays, sans `+`, espace ni tiret.

## 4. Textes

- Phrases courtes et concrètes, vouvoiement.
- Formes masculines dans tous les textes.
- Aucun superlatif gratuit (« le meilleur », « numéro 1 »).
- Aucun témoignage, chiffre ou label inventé.
- N'écrire « bio », « sans antibiotiques » ou « certifié » qu'avec une preuve.

**Titre provisoire :** Poulets de chair et lapins de race, élevés à `[VILLE]`.

## 5. Design

- **Style :** sobre et chaleureux. Les photos portent la page.
- **Couleurs :** à tirer du logo. Une couleur d'accent, réservée aux boutons.
- **Typographie :** deux polices au maximum, texte courant de 16 px ou plus.
- **Animations :** une entrée discrète à l'accueil, rien de plus. Respecter `prefers-reduced-motion`.
- **À éviter :** 3D, carrousels automatiques, icônes décoratives partout, dégradés génériques.
- **Images :** ne jamais présenter des animaux générés par IA ou des photos de banque d'images comme ceux de la ferme.

## 6. Technique

Pile proposée, à confirmer :

- Next.js (App Router), TypeScript et Tailwind CSS
- Pages générées de façon statique
- Produits et coordonnées regroupés dans un seul fichier, `data/site.ts`, pour changer un prix sans toucher aux composants
- Hébergement : `Vercel`

### Arborescence

```text
app/
  layout.tsx
  page.tsx
  sitemap.ts
  robots.ts
components/
  Header.tsx
  Hero.tsx
  Products.tsx
  Farming.tsx
  HowToOrder.tsx
  About.tsx
  Faq.tsx
  Contact.tsx
  WhatsAppButton.tsx
data/
  site.ts
public/
  images/
```

### Règles de code

- Aucun `console.log` dans le code livré en production.
- Aucune clé ni aucun secret dans le dépôt : utiliser des variables d'environnement.
- Formulaire : validation côté serveur et protection contre le pourriel.
- Images en WebP ou AVIF, dimensions déclarées, chargement différé sous la ligne de flottaison.

### Objectifs de qualité

- Affichage correct à partir de 360 px de large
- LCP sous 2,5 s, CLS sous 0,1, INP sous 200 ms
- Contraste WCAG AA, navigation au clavier, texte alternatif sur chaque photo utile

## 7. Référencement

- Titre et description uniques, avec le produit et la ville
- Données structurées `LocalBusiness`, identiques aux informations visibles sur la page
- `sitemap.xml`, `robots.txt` et image de partage pour WhatsApp et Facebook
- Fiche Google Business Profile avec les mêmes nom, adresse et téléphone

## 8. Outils Claude

| Étape                    | Outil                       |
| ------------------------ | --------------------------- |
| Design et construction   | `taste-skill`               |
| Critique et finition     | `impeccable`                |
| Confort sur téléphone    | `mobile-native`             |
| Tests dans le navigateur | `playwright-cli`            |
| Référencement            | `SEO & GEO & AEO Optimizer` |

`taste-skill` dirige le design. Ne pas le combiner avec `ui-ux-pro-max` ou `frontend-design`.

## 9. Étapes

- [ ] Rassembler les informations et les photos (section 2)
- [ ] Valider la structure et les textes
- [ ] Construire la page
- [ ] Vérifier sur mobile et ordinateur
- [ ] Mettre en ligne et relier le nom de domaine
- [ ] Vérifier l'indexation et créer la fiche Google

## 10. Critères d'acceptation

- [ ] Il ne reste aucun `[À COMPLÉTER]` ni `[À CONFIRMER]` sur le site
- [ ] Le bouton WhatsApp ouvre la bonne conversation, avec le bon produit
- [ ] Les prix et disponibilités sont validés par la ferme
- [ ] Toutes les photos d'animaux viennent de la ferme
- [ ] Le formulaire envoie bien le message et affiche une confirmation
- [ ] Aucun `console.log` et aucune erreur dans la console
- [ ] Les objectifs de qualité de la section 6 sont atteints

## 11. Consigne de départ pour Claude

```text
Lis MGE-Farms-site-vitrine.md en entier. Construis la version 1 du site
avec taste-skill, en suivant la structure de la section 3 et les règles
des sections 4 à 6. Laisse les informations manquantes visibles sous la
forme [À COMPLÉTER] et n'invente aucun prix, témoignage ni label.
Termine par la liste des critères de la section 10 non remplis.
```
