import { products, type PriceGrid } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { Confirm, Value } from "./Todo";
import { WhatsAppButton } from "./WhatsAppButton";

/** Grille de prix : une ligne par âge, une colonne par sexe. */
function PriceTable({ grid }: { grid: PriceGrid }) {
  return (
    <table className="price-table mt-6">
      <caption>{grid.caption}</caption>
      <thead>
        <tr>
          {grid.columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {grid.rows.map(([age, male, female]) => (
          <tr key={age}>
            <th scope="row">{age}</th>
            <td>{male}</td>
            <td>{female}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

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

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <li key={product.id} id={product.id} className={`card flex flex-col ${product.priceGrid ? "md:col-span-2 md:flex-row" : ""}`}>
              {product.secondPhoto ? (
                // Pleine largeur : les deux photos côte à côte sur téléphone, empilées à gauche ensuite.
                <div className="grid shrink-0 grid-cols-2 md:w-[44%] md:grid-cols-1 md:grid-rows-2">
                  {[product.photo, product.secondPhoto].map((photo) => (
                    <PhotoSlot
                      key={photo.subject}
                      photo={photo}
                      ratio="var(--duo-ratio)"
                      sizes="(min-width: 768px) 42vw, 50vw"
                      className="photo-duo"
                    />
                  ))}
                </div>
              ) : (
                <PhotoSlot photo={product.photo} ratio="16 / 9" sizes="(min-width: 768px) 46vw, 100vw" />
              )}

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="text-2xl">{product.name}</h3>
                <p className="mt-2 text-muted">{product.summary}</p>
                {product.confirm && (
                  <p className="mt-2">
                    <Confirm label={product.confirm} />
                  </p>
                )}

                {product.priceGrid && <PriceTable grid={product.priceGrid} />}

                <dl className={`rows ${product.priceGrid ? "mt-2" : "mt-6"}`}>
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
                    details={product.orderDetails}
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
