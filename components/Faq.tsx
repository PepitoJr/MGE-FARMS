import { faq } from "@/data/site";
import { Todo } from "./Todo";

export function Faq() {
  return (
    <section id="questions" aria-labelledby="questions-titre" className="section bg-surface">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <h2 id="questions-titre">Questions fréquentes</h2>
          <p className="mt-4 text-muted">Livraison, quantités, réservation, formation et paiement.</p>
        </div>

        <dl className="md:col-span-8">
          {faq.map((item) => (
            <div key={item.question} className="border-t border-line py-6 first:border-t-0 first:pt-0">
              <dt className="font-display text-xl">{item.question}</dt>
              <dd className="mt-2 text-muted">
                {item.known && <>{item.known} </>}
                {item.answer ?? <Todo />}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
