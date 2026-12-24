import { locations, site, whatsappLink } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { Value } from "./Todo";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-titre" className="section">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="contact-titre">Contact et accès</h2>
          <p className="mt-4 text-muted">
            WhatsApp reste le plus rapide. Le formulaire convient pour une question plus longue.
          </p>

          <dl className="rows mt-8">
            <div className="rows__row rows__row--stack">
              <dt>WhatsApp</dt>
              <dd>
                <a className="link" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  {site.phones[0].display}
                </a>
              </dd>
            </div>
            <div className="rows__row rows__row--stack">
              <dt>Téléphone</dt>
              <dd className="flex flex-col items-start">
                {site.phones.map((phone) => (
                  <a key={phone.tel} className="link" href={`tel:${phone.tel}`}>
                    {phone.display}
                  </a>
                ))}
              </dd>
            </div>
            <div className="rows__row rows__row--stack">
              <dt>Courriel</dt>
              <dd>
                {site.email ? (
                  <a className="link break-all" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                ) : (
                  <Value value={site.email} />
                )}
              </dd>
            </div>
            <div className="rows__row rows__row--stack">
              <dt>Nos deux sites à {site.city}</dt>
              <dd className="flex flex-col items-start">
                {locations.map((location) => (
                  <a
                    key={location.district}
                    className="link"
                    href={location.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {location.district} : voir sur la carte
                  </a>
                ))}
              </dd>
            </div>
            <div className="rows__row rows__row--stack">
              <dt>Horaires de retrait et de visite</dt>
              <dd>
                <Value value={site.hours} />
              </dd>
            </div>
            <div className="rows__row rows__row--stack">
              <dt>Livraison</dt>
              <dd>
                {site.delivery.promise} Frais : <Value value={site.delivery.fee} />
              </dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="bg-surface p-6 md:p-10">
            <h3 className="text-2xl">Écrire à la ferme</h3>
            <p className="mt-2 mb-6 text-muted">Réponse sur le numéro que vous indiquez.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
