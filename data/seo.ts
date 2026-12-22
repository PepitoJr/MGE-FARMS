import { site } from "./site";

/** Adresse publique du site. Le nom de domaine est encore à fournir : variable NEXT_PUBLIC_SITE_URL. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const seo = {
  title: `Poulets de chair et lapins à ${site.city}, ${site.district} | ${site.name}`,
  description: `Poulets de chair vivants ou prêts à cuire, lapins de chair et reproducteurs, élevés à ${site.district}, ${site.city}. Commande sur WhatsApp, livraison dans ${site.delivery.zone}.`,
};

/** Données structurées LocalBusiness : uniquement les informations visibles sur la page. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: seo.description,
    url: siteUrl,
    telephone: site.phones.map((phone) => phone.tel),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: `${site.district}, ${site.city}`,
      addressCountry: site.country,
    },
    areaServed: site.delivery.zone,
    ...(site.hours ? { openingHours: site.hours } : {}),
  };
}
