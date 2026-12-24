import Image from "next/image";
import { whatsappLink } from "@/data/site";

/** Le bouton principal du site : ouvre WhatsApp avec le message prérempli. */
export function WhatsAppButton({
  product,
  details,
  label = "Commander sur WhatsApp",
  ariaLabel,
  className = "",
}: {
  product?: string;
  /** Précision à demander dans le message, par exemple « Âge et sexe ». */
  details?: string;
  label?: string;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <a
      className={`btn ${className}`}
      href={whatsappLink(product, details)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {/* Icône officielle de WhatsApp, dans ses couleurs. */}
      <Image src="/icons/whatsapp.svg" width={20} height={20} alt="" aria-hidden="true" unoptimized />
      {label}
    </a>
  );
}

/** Barre fixe en bas de l'écran sur téléphone : WhatsApp reste visible au défilement. */
export function WhatsAppBar() {
  return (
    <div className="whatsapp-bar md:hidden">
      <WhatsAppButton className="w-full" />
    </div>
  );
}
