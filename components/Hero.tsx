import { districtsAt, hero, site } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  return (
    <section id="accueil" aria-labelledby="accueil-titre" className="border-b border-line">
      <div className="wrap grid items-center gap-5 pb-10 md:grid-cols-12 md:gap-12 md:py-12">
        <div className="enter md:col-span-6">
          <h1 id="accueil-titre" className="text-[clamp(2.25rem,10.2vw,2.5rem)] md:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <ul className="mt-5 max-w-[30rem] border-t border-line md:mt-8">
            {hero.prices.map((item) => (
              <li key={item.href} className="border-b border-line">
                <a className="price-link" href={item.href}>
                  <span className="price-link__label">{item.label}</span>
                  <span className="tabular-nums">{item.price}</span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-5 max-w-xl text-lg text-muted">
            {districtsAt.replace(/^à/, "À")}. Retrait à la ferme ou livraison dans {site.delivery.zone}.
          </p>

          {/* Sur téléphone, la barre fixe du bas porte déjà ce bouton. */}
          <div className="mt-8 hidden md:block">
            <WhatsAppButton />
          </div>
        </div>

        {/* Image d'accueil, chargée en priorité (LCP) et sans animation. En premier sur téléphone, bord à bord. */}
        <div className="order-first -mx-5 md:order-none md:col-span-6 md:mx-0">
          <PhotoSlot photo={hero.photo} ratio="var(--hero-ratio)" className="hero-photo" priority note />
        </div>
      </div>
    </section>
  );
}
