import type { Val } from "@/data/site";

/** Information manquante, laissée visible comme le demande le brief. */
export function Todo({ label }: { label?: string }) {
  return <span className="todo">[À COMPLÉTER{label ? ` : ${label}` : ""}]</span>;
}

/** Information à confirmer par la ferme. */
export function Confirm({ label }: { label: string }) {
  return <span className="todo">[À CONFIRMER : {label}]</span>;
}

/**
 * Affiche la valeur, ou [À COMPLÉTER] quand elle manque.
 * Une estimation (est()) s'affiche comme une valeur normale : la ferme a accepté les prix
 * du marché de Yaoundé. Elle reste repérable dans data/site.ts.
 */
export function Value({ value, label }: { value: Val; label?: string }) {
  if (value === null) return <Todo label={label} />;
  if (typeof value === "string") return <>{value}</>;
  return <>{value.value}</>;
}
