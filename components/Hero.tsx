import { districtsText, hero, site } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  return (
    <section id="accueil" aria-labelledby="accueil-titre" className="hero border-b border-line">
      <div className="wrap grid items-center gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="enter md:col-span-6">
          <p className="font-semibold text-brand-deep">
            {districtsText}, {site.city}
          </p>
          <h1 id="accueil-titre" className="mt-4 text-[2.5rem] md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{hero.subline}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <WhatsAppButton />
            <a className="link self-start sm:self-auto" href="#produits">
              Voir les produits et les prix
            </a>
          </div>
        </div>

        <div className="enter enter-delay md:col-span-6">
          {/* Image d'accueil, chargée en priorité (LCP). */}
          <PhotoSlot photo={hero.photo} ratio="var(--hero-ratio)" priority />
        </div>
      </div>
    </section>
  );
}
