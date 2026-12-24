import { orderSteps } from "@/data/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function HowToOrder() {
  return (
    <section id="commander" aria-labelledby="commander-titre" className="section on-green">
      <div className="wrap">
        <div className="section-head">
          <h2 id="commander-titre">Commander en quatre étapes</h2>
          <p className="text-on-brand">Tout se fait par message, sans compte ni paiement en ligne.</p>
        </div>

        <ol className="mt-8 grid sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {orderSteps.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[3rem_1fr] border-t border-paper/30 py-5 sm:block sm:pb-0"
            >
              <span className="font-display text-4xl leading-none" aria-hidden="true">
                {index + 1}
              </span>
              <div className="sm:mt-4">
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-1 text-on-brand sm:mt-2">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Sur téléphone, la barre fixe du bas porte déjà ce bouton. */}
        <div className="mt-12 hidden md:block">
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
