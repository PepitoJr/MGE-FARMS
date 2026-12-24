import { districtsAt, farming, site } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { Value } from "./Todo";

export function Farming() {
  return (
    <section id="elevage" aria-labelledby="elevage-titre" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h2 id="elevage-titre">Conditions d&apos;élevage</h2>
          <p className="mt-4 text-lg text-muted">
            Poulets et lapins élevés {districtsAt} depuis {site.startDate}. Ici, seulement ce que
            vous pouvez vérifier en visitant la ferme.
          </p>

          <dl className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {farming.facts.map((fact) => (
              <div key={fact.title} className="border-t border-line pt-4">
                <dt className="font-display text-xl">{fact.title}</dt>
                <dd className="mt-2 text-muted">
                  <Value value={fact.text} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-first lg:order-none lg:col-span-6">
          <PhotoSlot photo={farming.photo} ratio="var(--side-ratio)" className="side-photo" note />
        </div>
      </div>
    </section>
  );
}
