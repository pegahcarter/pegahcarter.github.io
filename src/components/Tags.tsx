import type { CSSProperties } from "react";

export interface TagLink {
  label: string;
  href: string;
}

export function Tags({ tags, style }: { tags: (string | TagLink)[]; style?: CSSProperties }) {
  return (
    <ul className="tags" style={style}>
      {tags.map((tag) =>
        typeof tag === "string"
          ? <li key={tag}>{tag}</li>
          : <li key={tag.href}><a href={tag.href}>{tag.label}</a></li>)}
    </ul>
  );
}
