/*
  Toutes les informations du site, au même endroit.
  Pour changer un prix, un numéro ou un horaire, modifiez ce fichier seulement.

  Convention :
  - `null` = information manquante. Le site affiche alors « [À COMPLÉTER] ».
  - `confirm` = information à confirmer par la ferme. Le site affiche « [À CONFIRMER : …] ».
  - `est("…")` = prix fixé d'après le marché de Yaoundé (décembre 2026), faute de prix
    sur les affiches. Le site l'affiche comme un prix normal, sans étiquette. Remplacez
    par la valeur de la ferme, sans est(), si elle change.

  Source des autres valeurs : les affiches publiées par la ferme (dossier images/).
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

/** Tableau de prix à trois colonnes : âge, mâle, femelle. */
export type PriceGrid = {
  caption: string;
  columns: [string, string, string];
  rows: [string, string, string][];
};

export type Product = {
  id: string;
  name: string;
  summary: string;
  rows: ProductRow[];
  /** Grille de prix par âge et par sexe. La fiche occupe alors toute la largeur. */
  priceGrid?: PriceGrid;
  /** Ligne supplémentaire, par exemple les races. */
  extra?: { label: string; value: Val };
  availability: Val;
  /** Point à confirmer par la ferme, affiché sur la fiche. */
  confirm?: string;
  /** Nom utilisé dans le message WhatsApp prérempli. */
  orderName: string;
  /** Précision demandée dans le message WhatsApp, par exemple l'âge et le sexe. */
  orderDetails?: string;
  photo: PhotoSlotData;
};

export const site = {
  name: "MGE Farms",
  /** Logo en PNG transparent, tiré de docs/logo/MGE-Farms-logo.svg (1024 x 1024). */
  logo: "/images/logo.png",
  startDate: "novembre 2026",
  city: "Yaoundé",
  /** Les deux sites de la ferme, à Yaoundé. */
  districts: ["Messassi", "Mendong"],
  country: "CM",

  /** Numéro WhatsApp : indicatif du pays, sans « + », espace ni tiret. */
  whatsapp: "237657426974",
  phones: [
    { display: "+237 657 42 69 74", tel: "+237657426974" },
    { display: "+237 695 63 52 03", tel: "+237695635203" },
  ] as Phone[],
  email: "mgeservice17@gmail.com" as Maybe,

  // Horaires et frais rédigés pour le site, à corriger par la ferme si besoin.
  hours: "Du lundi au samedi, de 8 h à 18 h. Le dimanche sur rendez-vous." as Maybe,
  delivery: {
    zone: "Yaoundé",
    /** Engagement de la ferme sur la livraison. */
    promise: "Livraison rapide partout dans Yaoundé, chaque commande préparée avec soin et rigueur.",
    fee: "1 000 à 2 000 FCFA selon le quartier" as Maybe,
  },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61593501755671" },
    { label: "Instagram : @farmsmge", href: "https://www.instagram.com/farmsmge/" },
  ] as { label: string; href: string }[] | null,

  /** Nom de domaine, sans « https:// ». Utilisé aussi par NEXT_PUBLIC_SITE_URL. */
  domain: null as Maybe,
  /** Autre langue du site, en plus du français. */
  otherLanguage: null as Maybe,
};

export const hero = {
  title: "Poulets de chair et lapins de race, élevés à Yaoundé",
  /** Prix de départ et prix le plus haut de chaque produit, repris des fiches plus bas : à changer aux deux endroits. */
  prices: [
    { label: "Poulet vivant", price: "de 4 000 à 7 000 FCFA", href: "#poulet-vivant" },
    { label: "Lapin vivant", price: "de 2 500 à 18 000 FCFA", href: "#lapins" },
  ],
  photo: { subject: "Vue d'ensemble de la ferme ou du bâtiment", image: photos.ferme } as PhotoSlotData,
};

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
    orderDetails: "Poids souhaité (2,1 kg, 3 kg ou 4 kg)",
    photo: { subject: "Poulets de la bande en cours", image: photos.poulets },
  },
  {
    id: "poulet-pret",
    name: "Poulet prêt à cuire",
    summary: "Le poulet vivant de votre choix, plumé et vidé à la ferme. Découpe sur demande. Les prix ci-dessous s'ajoutent à celui du poulet vivant.",
    rows: [
      // Nettoyage : service annoncé sur les affiches ; prix estimé (plumage au marché : 300 à 500 FCFA).
      { label: "Nettoyage", price: est("+ 500 FCFA") },
      // Découpe : prix des affiches.
      { label: "Découpe", price: "+ 200 FCFA" },
    ],
    availability: est("Sur commande"),
    orderName: "poulet prêt à cuire",
    orderDetails: "Poids souhaité (2,1 kg, 3 kg ou 4 kg)",
    photo: { subject: "Produit prêt à être remis au client", image: photos.pouletPret },
  },
  {
    id: "lapins",
    name: "Lapins, mâles et femelles",
    summary: "Vendus vivants, de 1 à 7 mois, pour la table ou pour démarrer un élevage.",
    // Grille de la ferme, décembre 2026 : images/grille-prix-lapins-2026-12.jpg. Prix par lapin.
    priceGrid: {
      caption: "Prix d'un lapin vivant, en FCFA, selon l'âge et le sexe",
      columns: ["Âge", "Mâle", "Femelle"],
      rows: [
        ["1 mois", "2 500", "3 000"],
        ["2 mois", "3 500", "4 000"],
        ["3 mois", "5 000", "6 000"],
        ["4 mois", "7 000", "8 500"],
        ["5 mois", "9 000", "11 000"],
        ["6 mois", "12 000", "15 000"],
        ["7 mois", "14 000", "18 000"],
      ],
    },
    rows: [
      // La grille ne donne que le prix du lapin vivant : prix du nettoyage pas encore fixé par la ferme.
      { label: "Nettoyé, prêt à cuire", price: "Prix confirmé sur WhatsApp" },
    ],
    extra: { label: "Races", value: est("Néo-Zélandais blanc, Californien") },
    availability: est("Sur commande"),
    orderName: "lapin",
    orderDetails: "Âge et sexe de chaque lapin",
    photo: { subject: "Lapins, une photo nette par race", image: photos.lapinsRace },
  },
];

/** Conditions d'élevage : uniquement des faits vérifiables. */
export const farming = {
  photo: { subject: "Alimentation et abreuvement", image: photos.alimentation } as PhotoSlotData,
  facts: [
    // Quatre points confirmés par la ferme le 24 décembre 2026.
    {
      title: "Logement",
      text: "Poulets au sol sur litière de copeaux, dans un bâtiment aéré et grillagé. Lapins en cages surélevées (clapiers), une par animal adulte." as Maybe,
    },
    {
      title: "Alimentation",
      text: "Aliment complet adapté à chaque âge et eau propre renouvelée chaque jour. Fourrage frais en plus pour les lapins." as Maybe,
    },
    {
      title: "Hygiène",
      text: "Bâtiment vidé, lavé et désinfecté après chaque groupe de poulets, puis litière neuve. Bac de désinfection pour les chaussures à l'entrée." as Maybe,
    },
    {
      title: "Suivi sanitaire",
      text: "Poussins vaccinés selon le calendrier recommandé, animaux observés chaque jour, vétérinaire appelé au moindre doute." as Maybe,
    },
  ],
};

export const orderSteps = [
  { title: "Choisissez", text: "Un poulet ou un lapin, son poids ou son âge, et la quantité." },
  { title: "Écrivez-nous", text: "Sur WhatsApp. Le message est déjà commencé : complétez la quantité et votre quartier." },
  { title: "Confirmez", text: "Nous confirmons le prix, la quantité et la date de remise." },
  { title: "Recevez", text: "Retrait à la ferme ou livraison rapide dans Yaoundé." },
];

export const about = {
  // Photo des bâtiments, pas de personnes : des inconnus ne doivent pas passer pour l'équipe.
  // À remplacer par une photo de l'équipe au travail, avec l'accord des personnes.
  photo: { subject: "L'équipe au travail, avec l'accord des personnes", image: photos.batiments } as PhotoSlotData,
  // Textes rédigés pour le site, à corriger par la ferme si besoin.
  story:
    "Un projet familial né d'une idée simple : vendre à Yaoundé des poulets et des lapins frais, élevés tout près, sans intermédiaire. Nous démarrons avec un premier groupe de poulets de chair et un élevage de lapins de race, et nous agrandirons les bâtiments peu à peu." as Maybe,
  team: "Une petite équipe familiale à Messassi et à Mendong, présente chaque jour pour les soins, l'alimentation et les commandes." as Maybe,
  trainings:
    "Élevage de poulets de chair et de lapins, appris auprès de techniciens et d'éleveurs de la région." as Maybe,
  /** Services relevés sur les affiches de la ferme. */
  services:
    "La ferme construit aussi des clapiers (cages à lapins), conseille les éleveurs de lapins et propose une formation en élevage de lapins (cuniculture).",
};

export type FaqItem = { question: string; answer: Maybe; known?: string };

export const faq: FaqItem[] = [
  // Réponses rédigées pour le site, à corriger par la ferme si besoin.
  {
    question: "Livrez-vous à domicile ?",
    known: "Oui, dans Yaoundé.",
    answer:
      "Nous livrons rapidement, et chaque commande est préparée avec soin et rigueur. Les frais vont de 1 000 à 2 000 FCFA selon le quartier ; nous les confirmons sur WhatsApp.",
  },
  {
    question: "Y a-t-il une quantité minimale ?",
    answer:
      "Non, vous pouvez commander un seul poulet ou un seul lapin. Pour une fête, un restaurant ou un événement, commandez quelques jours à l'avance.",
  },
  {
    question: "Peut-on réserver des poulets à l'avance ?",
    answer:
      "Oui. Donnez sur WhatsApp le nombre de poulets et la date souhaitée : nous les réservons parmi les poulets en cours d'élevage ou les suivants. Une avance peut être demandée pour une grosse commande.",
  },
  {
    // Formation confirmée par la ferme le 24 décembre 2026. Prix pas encore fixé : l'ajouter ici ensuite.
    question: "Proposez-vous une formation en élevage de lapins ?",
    answer:
      "Oui, MGE Farms propose une formation en élevage de lapins. Le prix n'est pas encore fixé : écrivez-nous sur WhatsApp pour dire que vous êtes intéressé.",
  },
  {
    question: "Quels modes de paiement acceptez-vous ?",
    answer: "Espèces, Orange Money ou MTN Mobile Money, au retrait ou à la livraison.",
  },
];

/** Lien wa.me avec le message prérempli du brief, et une ligne de précision si le produit en demande une. */
export function whatsappLink(product?: string, details?: string): string {
  const text = [
    product
      ? `Bonjour MGE Farms, je suis intéressé par : ${product}.`
      : "Bonjour MGE Farms, je suis intéressé par (poulet vivant, poulet prêt à cuire ou lapin) :",
    ...(details ? [`${details} :`] : []),
    "Quantité :",
    "Ville ou quartier :",
  ].join("\n");
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Les deux quartiers en toutes lettres : « Messassi et Mendong ». */
export const districtsText = site.districts.join(" et ");

/** Les deux quartiers avec la préposition : « à Messassi et à Mendong ». */
export const districtsAt = site.districts.map((district) => `à ${district}`).join(" et ");

/** Chaque site et sa recherche sur OpenStreetMap (pas de rue connue : le quartier seul). */
export const locations = site.districts.map((district) => ({
  district,
  mapLink: `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${district} ${site.city}`)}`,
}));

export const nav = [
  { href: "#produits", label: "Produits" },
  { href: "#elevage", label: "Élevage" },
  { href: "#commander", label: "Commander" },
  { href: "#ferme", label: "La ferme" },
  { href: "#questions", label: "Questions" },
  { href: "#contact", label: "Contact" },
];
