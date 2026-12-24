/*
  Photos d'illustration, en attendant les photos de la ferme.

  Ce ne sont PAS des photos de MGE Farms : elles viennent de Wikimedia Commons
  (licences CC BY ou CC BY-SA) ou d'Unsplash (licence Unsplash), et le pied de page le dit avec les crédits.
  Remplacez chaque fichier de public/images/ par la photo de la ferme du même sujet,
  puis supprimez son champ `credit` (la photo est alors celle de la ferme).
*/

export type Credit = {
  by: string;
  /** Site d'où vient la photo. Wikimedia Commons si absent. */
  source?: string;
  licence: string;
  licenceUrl: string;
  page: string;
};

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Point de cadrage quand la photo est recadrée (CSS object-position). */
  position?: string;
  /** Présent tant que la photo est une illustration et non une photo de la ferme. */
  credit?: Credit;
};

export const photos = {
  /* La ferme telle qu'elle se projette : bâtiments d'élevage modernes, ventilés. */
  ferme: {
    src: "/images/ferme-moderne.jpg",
    alt: "Deux longs bâtiments d'élevage modernes de part et d'autre d'une allée de terre rouge, sous un ciel bleu",
    width: 1920,
    height: 1278,
    credit: {
      by: "USDA NRCS Texas",
      licence: "Domaine public",
      licenceUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      page: "https://commons.wikimedia.org/wiki/File:Poultry_houses._(25085779736).jpg",
    },
  },
  batiments: {
    src: "/images/ferme-batiments.jpg",
    alt: "Rangée de bâtiments d'élevage blancs au bout d'un grand terrain herbeux",
    width: 1920,
    height: 1433,
    credit: {
      by: "Idd ninga",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Napoko_Farm.jpg",
    },
  },
  poulets: {
    src: "/images/poulets-bande.jpg",
    alt: "Poulets de chair blancs dans un enclos en bois",
    width: 1920,
    height: 1440,
    credit: {
      by: "Iwai-Dialax",
      licence: "CC BY 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Broilers_for_sale.jpg",
    },
  },
  pouletPret: {
    src: "/images/poulet-entier-planche.jpg",
    alt: "Poulet entier plumé et nettoyé, sur une planche en bois avec du citron et des herbes",
    width: 1920,
    height: 1280,
    credit: {
      by: "JK Sloan",
      source: "Unsplash",
      licence: "Licence Unsplash",
      licenceUrl: "https://unsplash.com/fr/licence",
      page: "https://unsplash.com/fr/photos/viande-de-poulet-crue-sur-une-planche-a-decouper-en-bois-brun-9zLa37VNL38",
    },
  },
  lapinsRace: {
    src: "/images/lapins-californiens.jpg",
    alt: "Deux lapins de race californienne, blancs aux oreilles et au nez noirs, sur la paille",
    width: 960,
    height: 706,
    credit: {
      by: "Pleple2000",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      page: "https://commons.wikimedia.org/wiki/File:Kr%C3%B3liki_kalifornijskie_666.jpg",
    },
  },
  alimentation: {
    src: "/images/alimentation.jpg",
    alt: "Poussins de chair rassemblés autour d'une mangeoire remplie d'aliment",
    width: 1920,
    height: 1517,
    credit: {
      by: "Shadow Ayush",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Broiler_chicks_around_a_week_old.jpg",
    },
  },
} satisfies Record<string, Photo>;

/** Toutes les photos d'illustration utilisées, pour les crédits du pied de page. */
export const illustrationCredits = Object.values(photos as Record<string, Photo>).filter(
  (photo): photo is Photo & { credit: Credit } => Boolean(photo.credit),
);
