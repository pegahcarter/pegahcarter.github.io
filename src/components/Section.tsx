import type { ReactNode } from "react";

/** A section labelled by a small heading above it, rather than by an h2. */
export function LabelledSection({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <p className="eyebrow" id={id}>{label}</p>
      {children}
    </section>
  );
}
