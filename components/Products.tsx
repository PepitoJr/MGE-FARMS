import { products, type PriceGrid } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { Confirm, Value } from "./Todo";
import { WhatsAppButton } from "./WhatsAppButton";

/** Vrai tant qu'une photo de produit n'est pas une photo de la ferme. */
const hasIllustrations = products.some((product) => product.photo.image?.credit);

/** Grille de prix : une ligne par âge, une colonne par sexe. */
function PriceTable({ grid }: { grid: PriceGrid }) {
  return (
    <table className="price-table">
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
            {hasIllustrations && " Photos d'illustration, en attendant celles de la ferme."}
          </p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <li
              key={product.id}
              id={product.id}
              className={`card product ${product.priceGrid ? "product--wide md:col-span-2" : ""}`}
            >
              <div className="product__photo">
                <PhotoSlot
                  photo={product.photo}
                  ratio={product.priceGrid ? "4 / 3" : "3 / 2"}
                  sizes="(min-width: 768px) 46vw, 100vw"
                />
              </div>

              <div className="product__intro">
                <h3 className="text-2xl">{product.name}</h3>
                <p className="mt-2 text-muted">{product.summary}</p>
                {product.confirm && (
                  <p className="mt-2">
                    <Confirm label={product.confirm} />
                  </p>
                )}
              </div>

              <div className="product__prices">
                {product.priceGrid && <PriceTable grid={product.priceGrid} />}

                <dl className={`rows ${product.priceGrid ? "mt-2" : ""}`}>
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
              </div>

              <div className="product__action">
                <WhatsAppButton
                  product={product.orderName}
                  details={product.orderDetails}
                  label="Commander"
                  ariaLabel={`Commander sur WhatsApp : ${product.name}`}
                  className="w-full md:w-auto"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
