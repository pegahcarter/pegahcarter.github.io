import type { ReactNode } from "react";

interface Props {
  eyebrow: ReactNode;
  title: string;
  lede?: string;
  children?: ReactNode;
}

export function PageHead({ eyebrow, title, lede, children }: Props) {
  return (
    <section className="page-head">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </section>
  );
}
