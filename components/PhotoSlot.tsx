import Image from "next/image";
import type { PhotoSlotData } from "@/data/site";

/*
  Photo d'une section, dans un cadre au format donné.
  - Avec une image : next/image la sert en AVIF ou WebP, aux bonnes dimensions.
  - Sans image : un emplacement marqué [À COMPLÉTER], avec le sujet à photographier.
*/
export function PhotoSlot({
  photo,
  ratio = "4 / 3",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  className = "",
}: {
  photo: PhotoSlotData;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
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
    </div>
  );
}
