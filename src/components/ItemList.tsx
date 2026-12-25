import type { ReactNode } from "react";

export function ItemList({ children }: { children: ReactNode }) {
  return <ul className="items">{children}</ul>;
}

export function Item({ name, href, when, children }: { name: string; href?: string; when: string; children: ReactNode }) {
  return (
    <li>
      <span>{href ? <a href={href}>{name}</a> : name}</span>
      <span className="y">{when}</span>
      <span className="d">{children}</span>
    </li>
  );
}
