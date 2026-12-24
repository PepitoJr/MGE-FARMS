import Image from "next/image";
import { illustrationCredits } from "@/data/photos";
import { locations, nav, site } from "@/data/site";
import { Todo } from "./Todo";

export function Footer() {
  return (
    <footer className="on-green pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <Image src={site.logo} width={96} height={96} alt="" className="size-24 shrink-0" />
            <p className="font-display text-3xl">{site.name}</p>
          </div>
          <p className="mt-4">
            {locations.map((location, index) => (
              <span key={location.district}>
                {index > 0 && " et "}
                <a className="footer-link inline-flex min-h-11 items-center" href={location.mapLink} target="_blank" rel="noopener noreferrer">
                  {location.district}
                </a>
              </span>
            ))}
            , {site.city}
          </p>
        </div>

        <nav aria-label="Plan du site" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a className="footer-link flex min-h-11 items-center" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="font-semibold">Réseaux sociaux</p>
          {site.socials ? (
            <ul className="mt-2">
              {site.socials.map((social) => (
                <li key={social.href}>
                  <a
                    className="footer-link flex min-h-11 items-center"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2">
              <Todo />
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-paper/85 md:flex-row md:items-start md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          {illustrationCredits.length > 0 && (
            <details className="credits md:max-w-xl md:text-right">
              <summary>Photos d&apos;illustration en attendant celles de la ferme : crédits</summary>
              <ul className="mt-3 grid gap-1 text-left">
                {illustrationCredits.map((photo) => (
                  <li key={photo.src}>
                    <a className="footer-link" href={photo.credit.page} target="_blank" rel="noopener noreferrer">
                      {photo.alt}
                    </a>{" "}
                    : {photo.credit.by}, {photo.credit.source ?? "Wikimedia Commons"},{" "}
                    <a className="footer-link" href={photo.credit.licenceUrl} target="_blank" rel="noopener noreferrer">
                      {photo.credit.licence}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </footer>
  );
}
