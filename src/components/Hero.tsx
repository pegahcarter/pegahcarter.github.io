import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  name: string;
  role: string;
  intro: string;
  /** Shown above the eyebrow. */
  notice?: ReactNode;
  children?: ReactNode;
}

export function Hero({ eyebrow, name, role, intro, notice, children }: Props) {
  return (
    <section className="hero">
      {notice}
      <p className="eyebrow">{eyebrow}</p>
      <h1>{name}</h1>
      <p className="role">{role}</p>
      <p className="muted" style={{ maxWidth: "40em" }}>{intro}</p>
      {children}
    </section>
  );
}
