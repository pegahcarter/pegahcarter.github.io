import type { ReactNode } from "react";

/** Collapsed block of architecture diagrams. */
export function Diagram({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <details className="diagram">
      <summary>{title} <span>{`· ${note}`}</span></summary>
      <div className="body">{children}</div>
    </details>
  );
}

interface FigureProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Page or file the image links to. */
  href?: string;
  /** Caps the width of portrait images. */
  tall?: boolean;
  /** Caption. */
  children: ReactNode;
}

export function Figure({ src, width, height, alt, href, tall, children }: FigureProps) {
  const image = <img src={src} width={width} height={height} loading="lazy" alt={alt} />;
  return (
    <figure className={tall ? "tall" : undefined}>
      {href ? <a href={href}>{image}</a> : image}
      <figcaption>{children}</figcaption>
    </figure>
  );
}
