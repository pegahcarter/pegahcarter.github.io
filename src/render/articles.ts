import type { ArticleMeta, PageMeta, SiteConfig } from "../types";

export interface ArticleSource {
  article: ArticleMeta;
  meta: PageMeta;
  html: string;
}

const HEADER = /^<!--([\s\S]*?)-->\s*/;

function checkDate(file: string, key: string, value: string): void {
  // The round trip also rejects forms like 20260131 and days like 2026-02-30.
  const time = Date.parse(value);
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== value) {
    throw new Error(`${file}: ${key} '${value}' is not YYYY-MM-DD`);
  }
}

export function parseArticle(file: string, text: string, site: SiteConfig): ArticleSource {
  const header = text.match(HEADER);
  if (!header) throw new Error(`${file}: missing header comment`);
  const fields = new Map<string, string>();
  for (const line of header[1]!.split("\n")) {
    const colon = line.indexOf(":");
    if (colon > 0) fields.set(line.slice(0, colon).trim(), line.slice(colon + 1).trim());
  }
  const need = (key: string) => {
    const value = fields.get(key);
    if (!value) throw new Error(`${file}: article header needs '${key}'`);
    return value;
  };

  const title = need("title");
  const date = need("date");
  const modified = fields.get("updated") ?? date;
  checkDate(file, "date", date);
  checkDate(file, "updated", modified);
  if (modified < date) throw new Error(`${file}: updated '${modified}' is before date '${date}'`);

  const html = text.slice(header[0].length).trimEnd().replaceAll("{{root}}", site.base);
  const leftover = html.match(/\{\{\w+\}\}/);
  if (leftover) throw new Error(`${file}: unknown placeholder ${leftover[0]}`);

  return {
    article: {
      slug: file.slice(file.lastIndexOf("/") + 1, -".html".length),
      heading: title.replace(new RegExp(` · ${site.name}$`), ""),
      summary: need("summary"),
      date,
      modified,
    },
    meta: { title, description: need("description"), nav: fields.get("nav") },
    html,
  };
}

/** Newest first, ties by slug. */
export function byDate(a: ArticleSource, b: ArticleSource): number {
  return b.article.date.localeCompare(a.article.date) || a.article.slug.localeCompare(b.article.slug);
}
