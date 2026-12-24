import { about, districtsText, site } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { Value } from "./Todo";

export function About() {
  return (
    <section id="ferme" aria-labelledby="ferme-titre" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h2 id="ferme-titre">La ferme et l&apos;équipe</h2>
          <p className="mt-6 text-xl leading-relaxed">
            {site.name} a démarré en {site.startDate} à {site.city}, sur deux sites : {districtsText}.
          </p>
          <p className="mt-4 text-lg text-muted">
            <Value value={about.story} label="histoire courte de la ferme" />
          </p>

          <dl className="rows mt-8">
            <div className="rows__row rows__row--stack">
              <dt>L&apos;équipe</dt>
              <dd>
                <Value value={about.team} />
              </dd>
            </div>
            <div className="rows__row rows__row--stack">
              <dt>Formations en élevage</dt>
              <dd>
                <Value value={about.trainings} />
              </dd>
            </div>
          </dl>

          <p className="mt-8 text-muted">{about.services}</p>
        </div>

        <div className="order-first lg:order-none lg:col-span-6">
          <PhotoSlot photo={about.photo} ratio="var(--side-ratio)" className="side-photo" note />
        </div>
      </div>
    </section>
  );
}
