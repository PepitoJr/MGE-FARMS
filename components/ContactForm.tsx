"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactState, type Field } from "@/app/actions";

const initial: ContactState = { status: "idle" };

const fields: { name: Field; label: string; type: "text" | "tel" | "textarea"; autoComplete?: string }[] = [
  { name: "name", label: "Nom", type: "text", autoComplete: "name" },
  { name: "contact", label: "Téléphone ou WhatsApp", type: "tel", autoComplete: "tel" },
  { name: "message", label: "Message", type: "textarea" },
];

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const startedAt = useRef(0);

  // Heure d'affichage du formulaire, pour écarter les envois instantanés des robots.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = (formData: FormData) => {
    formData.set("started", String(startedAt.current));
    return action(formData);
  };

  if (state.status === "sent") {
    return (
      <p role="status" className="text-lg">
        Votre message est envoyé. Nous vous répondons sur le numéro indiqué.
      </p>
    );
  }

  return (
    <form action={submit} noValidate className="grid gap-5">
      {fields.map((field) => {
        const error = state.errors?.[field.name];
        // Identifiants préfixés : « contact » est déjà l'id de la section.
        const id = `champ-${field.name}`;
        const errorId = `${id}-erreur`;
        const common = {
          id,
          name: field.name,
          required: true,
          defaultValue: state.values?.[field.name] ?? "",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          className: "field",
        };
        return (
          <div key={field.name}>
            <label htmlFor={id} className="mb-1.5 block font-semibold">
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea {...common} rows={5} maxLength={1000} />
            ) : (
              <input {...common} type={field.type} autoComplete={field.autoComplete} />
            )}
            {error && (
              <p id={errorId} className="mt-1.5 text-sm font-semibold text-[#9a2a12]">
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Champ piège : invisible pour les visiteurs, rempli par les robots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Site web</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="font-semibold text-[#9a2a12]">
          {state.message}
        </p>
      )}

      <div>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Envoi en cours…" : "Envoyer le message"}
        </button>
      </div>
    </form>
  );
}
