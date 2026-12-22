import { about, site } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { Confirm, Value } from "./Todo";

export function About() {
  return (
    <section id="ferme" aria-labelledby="ferme-titre" className="section">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">
          <h2 id="ferme-titre">La ferme et l&apos;équipe</h2>
          <p className="mt-6 text-xl leading-relaxed">
            {site.name} a démarré en {site.startDate} à {site.district}, {site.city}.
          </p>
          <p className="mt-4 text-lg text-muted">
            <Value value={about.story} label="histoire courte de la ferme" />
          </p>

          <dl className="rows mt-8">
            <div className="rows__row">
              <dt>L&apos;équipe</dt>
              <dd>
                <Value value={about.team} />
              </dd>
            </div>
            <div className="rows__row">
              <dt>Formations en élevage</dt>
              <dd>
                <Value value={about.trainings} />
              </dd>
            </div>
          </dl>

          <p className="mt-8 text-muted">{about.services}</p>
          <p className="mt-2">
            <Confirm label="services à présenter sur le site ou non" />
          </p>
        </div>

        <div className="md:col-span-6">
          <PhotoSlot photo={about.photo} ratio="4 / 3" />
        </div>
      </div>
    </section>
  );
}
