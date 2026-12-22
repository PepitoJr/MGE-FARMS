"use server";

/*
  Envoi du formulaire de contact.

  - Validation côté serveur : rien ne part sans nom, moyen de contact et message valides.
  - Pourriel : un champ caché que seuls les robots remplissent, et un délai minimal
    entre l'affichage du formulaire et l'envoi.
  - Destination : l'adresse de la variable d'environnement CONTACT_WEBHOOK_URL
    (un service de formulaire ou d'envoi de courriel qui accepte du JSON en POST).
    Aucune clé ni adresse n'est écrite dans le dépôt.
*/

export type Field = "name" | "contact" | "message";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<Field, string>>;
  values?: Partial<Record<Field, string>>;
};

const MIN_FILL_MS = 3000;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: text(formData, "name"),
    contact: text(formData, "contact"),
    message: text(formData, "message"),
  };

  // Champ piège rempli : on répond comme si tout allait bien, sans rien envoyer.
  if (text(formData, "website")) {
    return { status: "sent" };
  }

  const started = Number(text(formData, "started"));
  if (!started || Date.now() - started < MIN_FILL_MS) {
    return {
      status: "error",
      message: "Le message est parti trop vite. Attendez quelques secondes, puis renvoyez-le.",
      values,
    };
  }

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2 || values.name.length > 80) {
    errors.name = "Écrivez votre nom, entre 2 et 80 caractères.";
  }
  const digits = values.contact.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    errors.contact = "Écrivez un numéro de téléphone ou WhatsApp, avec l'indicatif si possible.";
  }
  if (values.message.length < 10 || values.message.length > 1000) {
    errors.message = "Écrivez votre message, entre 10 et 1 000 caractères.";
  }
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    return {
      status: "error",
      message:
        "Le formulaire n'est pas encore relié à une boîte de réception. Écrivez-nous sur WhatsApp en attendant.",
      values,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...values, source: "Site MGE Farms" }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    console.error("Envoi du formulaire de contact impossible", error);
    return {
      status: "error",
      message: "Le message n'a pas pu partir. Réessayez, ou écrivez-nous sur WhatsApp.",
      values,
    };
  }

  return { status: "sent" };
}
