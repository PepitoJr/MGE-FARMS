/*
  Toutes les informations du site, au même endroit.
  Pour changer un prix, un numéro ou un horaire, modifiez ce fichier seulement.

  Convention :
  - `null` = information manquante. Le site affiche alors « [À COMPLÉTER] ».
  - `confirm` = information à confirmer par la ferme. Le site affiche « [À CONFIRMER : …] ».
  - `est("…")` = estimation d'après le marché de Yaoundé (décembre 2026), faute de prix
    de la ferme. Le site l'affiche avec l'étiquette « estimé ». Remplacez par la vraie
    valeur, sans est(), dès que la ferme l'a fixée.

  Source des valeurs déjà remplies : les affiches publiées par la ferme
  (dossier images/). Elles restent à valider par la ferme avant la mise en ligne.
*/

import { photos, type Photo } from "./photos";

export type Estimate = { value: string; estimated: true };
export type Maybe = string | null;
/** Valeur affichée : connue, estimée, ou manquante (null). */
export type Val = Maybe | Estimate;

/** Marque une valeur comme estimation, à faire valider par la ferme. */
export const est = (value: string): Estimate => ({ value, estimated: true });

/** Photo d'une section : le sujet à photographier, et l'image en place s'il y en a une. */
export type PhotoSlotData = { subject: string; image?: Photo };

export type Phone = {
  /** Affichage, tel qu'il est écrit sur les affiches. */
  display: string;
  /** Format international pour les liens tel:. */
  tel: string;
};

export type ProductRow = {
  label: string;
  price: Val;
};

export type Product = {
  id: string;
  name: string;
  summary: string;
  rows: ProductRow[];
  /** Ligne supplémentaire, par exemple les races. */
  extra?: { label: string; value: Val };
  availability: Val;
  /** Point à confirmer par la ferme, affiché sur la fiche. */
  confirm?: string;
  /** Nom utilisé dans le message WhatsApp prérempli. */
  orderName: string;
  photo: PhotoSlotData;
};

export const site = {
  name: "MGE Farms",
  /** Logo SVG ou PNG transparent, à déposer dans public/images/ (ex. logo.png). */
  logo: null as Maybe,
  startDate: "novembre 2026",
  city: "Yaoundé",
  district: "Messassi",
  country: "CM",

  /** Numéro WhatsApp : indicatif du pays, sans « + », espace ni tiret. */
  whatsapp: "237657426974",
  phones: [
    { display: "+237 657 42 69 74", tel: "+237657426974" },
    { display: "+237 695 63 52 03", tel: "+237695635203" },
  ] as Phone[],
  email: null as Maybe,

  hours: null as Maybe,
  delivery: {
    zone: "Yaoundé",
    fee: null as Maybe,
  },
  socials: null as { label: string; href: string }[] | null,

  /** Nom de domaine, sans « https:// ». Utilisé aussi par NEXT_PUBLIC_SITE_URL. */
  domain: null as Maybe,
  /** Autre langue du site, en plus du français. */
  otherLanguage: null as Maybe,
};

export const hero = {
  title: "Poulets de chair et lapins de race, élevés à Yaoundé",
  subline:
    "Poulet vivant de 2,1 à 4 kg, de 4 000 à 7 000 FCFA. Lapins de chair et reproducteurs. Livraison dans Yaoundé.",
  photo: { subject: "Vue d'ensemble de la ferme ou du bâtiment", image: photos.ferme } as PhotoSlotData,
};

/** Avertissement affiché au-dessus des prix tant que la ferme ne les a pas validés. */
export const pricesConfirmed = false;

export const products: Product[] = [
  {
    id: "poulet-vivant",
    name: "Poulet de chair vivant",
    summary: "Vendu vivant, au poids.",
    rows: [
      // Prix des affiches de la ferme.
      { label: "2,1 kg", price: "4 000 FCFA" },
      { label: "3 kg", price: "5 000 FCFA" },
      { label: "4 kg", price: "7 000 FCFA" },
    ],
    availability: est("Sur commande"),
    orderName: "poulet de chair vivant",
    photo: { subject: "Poulets de la bande en cours", image: photos.poulets },
  },
  {
    id: "poulet-pret",
    name: "Poulet prêt à cuire",
    summary: "Le poulet vivant de votre choix, plumé et vidé à la ferme. Découpe sur demande.",
    rows: [
      // Nettoyage : service annoncé sur les affiches ; prix estimé (plumage au marché : 300 à 500 FCFA).
      { label: "Nettoyage", price: est("+ 500 FCFA") },
      // Découpe : prix des affiches.
      { label: "Découpe", price: "+ 200 FCFA" },
    ],
    availability: est("Sur commande"),
    orderName: "poulet prêt à cuire",
    photo: { subject: "Produit prêt à être remis au client", image: photos.pouletPret },
  },
  {
    id: "lapin-chair",
    name: "Lapin de chair",
    summary: "Vendu vivant ou nettoyé, prêt à cuire.",
    rows: [
      // Estimations : repères camerounais de 5 000 à 8 000 FCFA le lapin selon le poids.
      { label: "Vivant, 2 à 2,5 kg", price: est("7 000 FCFA") },
      { label: "Nettoyé, prêt à cuire", price: est("7 500 FCFA") },
    ],
    availability: est("Sur commande"),
    orderName: "lapin de chair",
    photo: { subject: "Lapins de chair", image: photos.lapinChair },
  },
  {
    id: "lapin-reproducteur",
    name: "Lapins reproducteurs et lapereaux",
    summary: "Mâles, femelles et lapereaux sevrés, pour démarrer ou renouveler un élevage.",
    rows: [
      // Estimations : lapine gestante vers 20 000 FCFA, lapereau vers 5 000 FCFA au Cameroun.
      { label: "Mâle reproducteur", price: est("15 000 FCFA") },
      { label: "Femelle reproductrice", price: est("15 000 FCFA") },
      { label: "Lapereau sevré", price: est("5 000 FCFA") },
    ],
    extra: { label: "Races", value: est("Néo-Zélandais blanc, Californien") },
    availability: est("Sur commande"),
    orderName: "lapin reproducteur",
    photo: { subject: "Lapins, une photo nette par race", image: photos.lapinsRace },
  },
];

/** Conditions d'élevage : uniquement des faits vérifiables. */
export const farming = {
  photo: { subject: "Alimentation et abreuvement", image: photos.alimentation } as PhotoSlotData,
  facts: [
    { title: "Logement", text: null as Maybe },
    { title: "Alimentation", text: null as Maybe },
    { title: "Hygiène", text: null as Maybe },
    { title: "Suivi sanitaire", text: null as Maybe },
  ],
};

export const orderSteps = [
  { title: "Choisissez", text: "Le produit, le format et la quantité." },
  { title: "Écrivez-nous", text: "Sur WhatsApp. Le message est déjà prérempli avec le produit." },
  { title: "Confirmez", text: "Nous confirmons le prix, la quantité et la date de remise." },
  { title: "Recevez", text: "Retrait à la ferme ou livraison dans Yaoundé." },
];

export const about = {
  // Pas de photo d'illustration ici : des inconnus ne doivent pas passer pour l'équipe.
  photo: { subject: "L'équipe au travail, avec l'accord des personnes" } as PhotoSlotData,
  story: null as Maybe,
  team: null as Maybe,
  trainings: null as Maybe,
  /** Services relevés sur les affiches de la ferme. */
  services: "La ferme construit aussi des clapiers et conseille les éleveurs de lapins.",
};

export type FaqItem = { question: string; answer: Maybe; known?: string };

export const faq: FaqItem[] = [
  {
    question: "Livrez-vous à domicile ?",
    known: "Oui, dans Yaoundé.",
    answer: null, // frais et délai de livraison
  },
  { question: "Y a-t-il une quantité minimale ?", answer: null },
  { question: "Peut-on réserver des poulets d'une bande à venir ?", answer: null },
  { question: "Quels modes de paiement acceptez-vous ?", answer: null },
];

/** Lien wa.me avec le message prérempli du brief. */
export function whatsappLink(product?: string): string {
  const text = [
    `Bonjour MGE Farms, je suis intéressé par : ${product ?? "vos produits"}.`,
    "Quantité :",
    "Ville ou quartier :",
  ].join("\n");
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Recherche du quartier sur OpenStreetMap (pas de rue connue : le quartier seul). */
export const mapLink = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
  `${site.district} ${site.city}`,
)}`;

export const nav = [
  { href: "#produits", label: "Produits" },
  { href: "#elevage", label: "Élevage" },
  { href: "#commander", label: "Commander" },
  { href: "#ferme", label: "La ferme" },
  { href: "#questions", label: "Questions" },
  { href: "#contact", label: "Contact" },
];
