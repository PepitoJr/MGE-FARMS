import type { Val } from "@/data/site";

/** Information manquante, laissée visible comme le demande le brief. */
export function Todo({ label }: { label?: string }) {
  return <span className="todo">[À COMPLÉTER{label ? ` : ${label}` : ""}]</span>;
}

/** Information à confirmer par la ferme. */
export function Confirm({ label }: { label: string }) {
  return <span className="todo">[À CONFIRMER : {label}]</span>;
}

/** Affiche la valeur, l'estimation avec son étiquette, ou [À COMPLÉTER] quand elle manque. */
export function Value({ value, label }: { value: Val; label?: string }) {
  if (value === null) return <Todo label={label} />;
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.value} <span className="estimate">estimé</span>
    </>
  );
}
