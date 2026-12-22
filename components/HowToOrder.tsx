import { orderSteps } from "@/data/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function HowToOrder() {
  return (
    <section id="commander" aria-labelledby="commander-titre" className="section border-y border-line">
      <div className="wrap">
        <div className="section-head">
          <h2 id="commander-titre">Commander en quatre étapes</h2>
          <p className="text-muted">Tout se fait par message, sans compte ni paiement en ligne.</p>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {orderSteps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-brand pt-5">
              <span className="font-display text-4xl text-brand" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="mt-3 text-xl">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
