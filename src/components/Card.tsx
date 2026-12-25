import type { ReactNode } from "react";
import { Tags } from "./Tags";

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="grid cols-2">{children}</div>;
}

interface CardProps {
  href: string;
  meta: ReactNode;
  title: string;
  /** Call to action at the bottom, without the arrow. */
  more: string;
  tags?: string[];
  newTab?: boolean;
  children: ReactNode;
}

export function Card({ href, meta, title, more, tags, newTab, children }: CardProps) {
  return (
    <a className="card" href={href} {...(newTab && { target: "_blank", rel: "noopener" })}>
      <span className="meta">{meta}</span>
      <h3>{title}</h3>
      <p>{children}</p>
      {tags && <Tags tags={tags} />}
      <span className="more">{`${more} →`}</span>
    </a>
  );
}
