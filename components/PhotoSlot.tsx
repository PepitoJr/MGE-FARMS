import Image from "next/image";
import type { PhotoSlotData } from "@/data/site";

/*
  Photo d'une section, dans un cadre au format donné.
  - Avec une image : next/image la sert en AVIF ou WebP, aux bonnes dimensions.
  - `note` : dit « Photo d'illustration » tant que la photo n'est pas de la ferme (champ `credit`).
  - Sans image : un emplacement marqué [À COMPLÉTER], avec le sujet à photographier.
*/
export function PhotoSlot({
  photo,
  ratio = "4 / 3",
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
  className = "",
  note = false,
}: {
  photo: PhotoSlotData;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  note?: boolean;
}) {
  const { image, subject } = photo;

  if (!image) {
    return (
      <div
        className={`photo-slot ${className}`}
        style={{ aspectRatio: ratio }}
        role="img"
        aria-label={`Photo à fournir : ${subject}`}
      >
        <span className="todo">[À COMPLÉTER : photo]</span>
        <span className="photo-slot__subject">{subject}</span>
      </div>
    );
  }

  return (
    <div className={`photo-frame ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectFit: "cover", objectPosition: image.position ?? "50% 50%" }}
      />
      {note && image.credit && <span className="photo-note">Photo d&apos;illustration</span>}
    </div>
  );
}
