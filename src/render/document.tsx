import type { ReactNode } from "react";
import { THEME_BOOT_SCRIPT } from "../theme";
import type { ArticleMeta, PageMeta, SiteConfig } from "../types";
import { ORIGIN } from "./origin";

/** What the browser needs to rebuild the page's React tree. */
export interface PageData {
  site: string;
  /** Module path under the site's pages directory, without the extension. */
  page: string;
  nav?: string;
  props: Record<string, unknown>;
}

export interface Assets {
  script: string;
  /** Chunks the script imports for this page, fetched in parallel with it. */
  preload: string[];
}

interface Props {
  site: SiteConfig;
  url: string;
  meta: PageMeta;
  article?: ArticleMeta;
  data: PageData;
  assets: Assets;
  /** Rendered App. */
  body: string;
}

// "<" is escaped so page text can never close the script element.
const json = (value: unknown) => ({ __html: JSON.stringify(value).replaceAll("<", "\\u003c") });

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={json({ "@context": "https://schema.org", ...data })} />;
}

function favicon(initials: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#257de0'/><text x='32' y='43' font-family='Arial,sans-serif' font-size='30' font-weight='700' fill='white' text-anchor='middle'>${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function Font({ name }: { name: string }) {
  return <link rel="preload" href={`/assets/fonts/${name}.woff2`} as="font" type="font/woff2" crossOrigin="" />;
}

type AboutPage = Pick<Props, "site" | "url" | "meta" | "article">;

function StructuredData({ site, url, meta, article }: AboutPage): ReactNode {
  const home = ORIGIN + site.base;
  const person = { "@type": "Person", name: site.name, url: home };
  if (article) {
    return (
      <>
        <meta property="article:published_time" content={article.date} />
        <meta property="article:modified_time" content={article.modified} />
        <JsonLd
          data={{
            "@type": "BlogPosting",
            headline: article.heading,
            description: meta.description,
            datePublished: article.date,
            dateModified: article.modified,
            author: person,
            url,
            mainEntityOfPage: url,
            image: ORIGIN + site.ogImage,
          }}
        />
      </>
    );
  }
  if (url === home) {
    return <JsonLd data={{ ...person, jobTitle: site.jobTitle, description: meta.description, sameAs: site.sameAs }} />;
  }
  return null;
}

/** What browser tabs, search results and link previews show for a page. */
function Preview({ site, url, meta, article }: AboutPage) {
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:type" content={article ? "article" : "website"} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:image" content={ORIGIN + site.ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={site.ogImageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
}

/** Sends an old URL to `to`, keeping the query and hash. It has the page's own title and
    preview tags and an empty body, so the visitor and link previews see only the page. */
export function Redirect({ to, ...page }: AboutPage & { to: string }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(to)}+location.search+location.hash)` }} />
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        <Preview {...page} />
        <meta name="color-scheme" content="light dark" />
      </head>
      <body><noscript><a href={to}>{page.meta.title}</a></noscript></body>
    </html>
  );
}

export function Document({ site, url, meta, article, data, assets, body }: Props) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Preview site={site} url={url} meta={meta} article={article} />
        <StructuredData site={site} url={url} meta={meta} article={article} />
        <meta name="color-scheme" content="light dark" />
        <link rel="icon" href={favicon(site.initials)} />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <Font name="inter-latin" />
        <Font name="jetbrains-mono-latin" />
        <link rel="stylesheet" href="/assets/css/site.css" />
        {assets.preload.map((href) => <link key={href} rel="modulepreload" href={href} />)}
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={json({ prefetch: [{ where: { href_matches: "/*" }, eagerness: "moderate" }] })}
        />
      </head>
      <body>
        <div id="root" dangerouslySetInnerHTML={{ __html: body }} />
        <script id="page-data" type="application/json" dangerouslySetInnerHTML={json(data)} />
        <script type="module" src={assets.script} />
      </body>
    </html>
  );
}
