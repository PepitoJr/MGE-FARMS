import { pricesConfirmed, products } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { Confirm, Value } from "./Todo";
import { WhatsAppButton } from "./WhatsAppButton";

export function Products() {
  return (
    <section id="produits" aria-labelledby="produits-titre" className="section bg-surface">
      <div className="wrap">
        <div className="section-head">
          <h2 id="produits-titre">Produits et prix</h2>
          <p className="text-muted">
            Prix en FCFA, à la ferme. Chaque bouton ouvre WhatsApp avec le produit déjà écrit.
          </p>
        </div>

        {!pricesConfirmed && (
          <p className="mt-6">
            <Confirm label="prix des affiches et prix « estimé » d'après le marché de Yaoundé, à valider par la ferme" />
          </p>
        )}

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <li key={product.id} id={product.id} className="card flex flex-col">
              <PhotoSlot photo={product.photo} ratio="16 / 9" sizes="(min-width: 768px) 46vw, 100vw" />

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="text-2xl">{product.name}</h3>
                <p className="mt-2 text-muted">{product.summary}</p>
                {product.confirm && (
                  <p className="mt-2">
                    <Confirm label={product.confirm} />
                  </p>
                )}

                <dl className="rows mt-6">
                  {product.rows.map((row) => (
                    <div key={row.label} className="rows__row">
                      <dt>{row.label}</dt>
                      <dd className="tabular-nums">
                        <Value value={row.price} label="prix" />
                      </dd>
                    </div>
                  ))}
                  {product.extra && (
                    <div className="rows__row">
                      <dt>{product.extra.label}</dt>
                      <dd>
                        <Value value={product.extra.value} />
                      </dd>
                    </div>
                  )}
                  <div className="rows__row">
                    <dt>Disponibilité</dt>
                    <dd>
                      <Value value={product.availability} />
                    </dd>
                  </div>
                </dl>

                <div className="mt-auto pt-8">
                  <WhatsAppButton
                    product={product.orderName}
                    label="Commander"
                    ariaLabel={`Commander sur WhatsApp : ${product.name}`}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
