import { districtsAt, districtsText, site } from "./site";

/** Adresse publique du site. Le nom de domaine est encore à fournir : variable NEXT_PUBLIC_SITE_URL. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const seo = {
  title: `Poulets de chair et lapins à ${site.city}, ${districtsText} | ${site.name}`,
  description: `Poulets de chair vivants ou prêts à cuire, lapins mâles et femelles de 1 à 7 mois, élevés ${districtsAt}, ${site.city}. Commande sur WhatsApp, livraison dans ${site.delivery.zone}.`,
};

/** Données structurées LocalBusiness : uniquement les informations visibles sur la page. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: seo.description,
    url: siteUrl,
    logo: `${siteUrl}${site.logo}`,
    image: `${siteUrl}/opengraph-image.png`,
    telephone: site.phones.map((phone) => phone.tel),
    ...(site.email ? { email: site.email } : {}),
    // Un site par quartier (pas de rue connue).
    address: site.districts.map((district) => ({
      "@type": "PostalAddress",
      addressLocality: `${district}, ${site.city}`,
      addressCountry: site.country,
    })),
    areaServed: site.delivery.zone,
    ...(site.socials ? { sameAs: site.socials.map((social) => social.href) } : {}),
    // Même horaire que site.hours, au format schema.org (le dimanche sur rendez-vous n'y figure pas).
    ...(site.hours ? { openingHours: "Mo-Sa 08:00-18:00" } : {}),
  };
}
