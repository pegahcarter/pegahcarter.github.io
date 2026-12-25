import type { ComponentType } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "../App";
import type { ArticleMeta, PageMeta, SiteConfig } from "../types";
import { byDate, parseArticle } from "./articles";
import { Document, type Assets, type PageData } from "./document";
import { ORIGIN } from "./origin";
import { htmlToText } from "./text";

interface PageModule {
  default: ComponentType<any>;
  meta?: PageMeta;
}

export interface Page {
  siteId: string;
  site: SiteConfig;
  /** Folder under the site's base, such as "work/frax/"; empty for the home page. */
  path: string;
  /** Module path under the site's pages directory, without the extension. */
  module: string;
  Component: ComponentType<any>;
  meta: PageMeta;
  /** Sent to the browser for hydration. */
  props: Record<string, unknown>;
  article?: ArticleMeta;
  /** Article body. */
  html?: string;
  /** Known only for articles and their index: search engines ignore the field on sites
      where it is wrong. */
  lastmod?: string;
}

const ARTICLE_MODULE = "articles/[slug]";
const ARTICLES_INDEX = "articles/index";

/** "work/frax" is served from "work/frax/", and "articles/index" from "articles/". */
const folder = (name: string) => `${name}/`.replace(/(^|\/)index\/$/, "$1");

const siteModules = import.meta.glob<SiteConfig>("../sites/*/site.ts", { eager: true, import: "site" });
const pageModules = import.meta.glob<PageModule>("../sites/*/pages/**/*.tsx", { eager: true });
const articleFiles = import.meta.glob<string>("../sites/*/articles/*.html", { eager: true, query: "?raw", import: "default" });

function sitePages(siteId: string, site: SiteConfig): Page[] {
  const under = (dir: string) => `../sites/${siteId}/${dir}/`;
  const articles = Object.entries(articleFiles)
    .filter(([file]) => file.startsWith(under("articles")))
    .map(([file, text]) => parseArticle(file, text, site))
    .sort(byDate);

  return Object.entries(pageModules)
    .filter(([file]) => file.startsWith(under("pages")))
    .flatMap(([file, { default: Component, meta }]): Page[] => {
      const module = file.slice(under("pages").length, -".tsx".length);
      const shared = { siteId, site, module, Component };
      if (module === ARTICLE_MODULE) {
        return articles.map(({ article, meta, html }) => ({
          ...shared, path: folder(`articles/${article.slug}`), meta, props: { article }, article, html, lastmod: article.modified,
        }));
      }
      if (!meta) throw new Error(`${file}: page needs a 'meta' export`);
      const page: Page = { ...shared, path: folder(module), meta, props: {} };
      if (module === ARTICLES_INDEX) {
        page.props = { articles: articles.map(({ article }) => article) };
        page.lastmod = articles[0]?.article.date;
      }
      return [page];
    });
}

export const pages: Page[] = Object.entries(siteModules).flatMap(([file, site]) => sitePages(file.split("/")[2]!, site));

/** Root-relative URL. It ends in a slash because each page is a folder's index.html, which
    lets GitHub Pages answer with or without the slash. */
export const pagePath = ({ site, path }: Page) => site.base + path;

const pageUrl = (page: Page) => ORIGIN + pagePath(page);

const componentProps = (page: Page) => (page.article ? { ...page.props, html: page.html } : page.props);

export function renderPage(page: Page, assets: Assets): string {
  const { site, siteId, module, Component, meta, props, article } = page;
  const data: PageData = { site: siteId, page: module, nav: meta.nav, props };
  const body = renderToString(<App site={site} nav={meta.nav} Page={Component} props={componentProps(page)} />);
  return "<!doctype html>\n" + renderToStaticMarkup(
    <Document site={site} url={pageUrl(page)} meta={meta} article={article} data={data} assets={assets} body={body} />,
  ) + "\n";
}

/** Sends an old URL to its new one, keeping the query and hash. */
function renderRedirect(to: string): string {
  return "<!doctype html>\n" + renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>Page moved</title>
        <link rel="canonical" href={ORIGIN + to} />
        <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(to)}+location.search+location.hash)` }} />
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
      </head>
      <body><a href={to}>This page moved.</a></body>
    </html>,
  ) + "\n";
}

function llmsFiles(site: SiteConfig, sitePages: Page[]): Record<string, string> {
  // Articles follow their index, newest first, which is the order sitePages has them in.
  const order = site.llms.order.flatMap((path) =>
    path === folder(ARTICLES_INDEX) ? [path, ...sitePages.filter((p) => p.article).map((p) => p.path)] : [path]);
  const rank = (page: Page) => (order.includes(page.path) ? order.indexOf(page.path) : order.length);
  const sorted = sitePages.toSorted((a, b) => rank(a) - rank(b) || a.path.localeCompare(b.path));

  const home = sitePages.find((page) => page.path === "")!;
  const index = [
    `# ${site.name}`, "", `> ${home.meta.description}`, "",
    `Full text of every page: ${ORIGIN}${site.base}llms-full.txt`, "", "## Pages", "",
    ...sorted.map((page) => `- [${page.meta.title}](${pageUrl(page)}): ${page.meta.description}`),
  ];
  const full = [
    `# ${site.llms.fullTitle}`, "",
    `Source: ${pageUrl(home)} (generated from the site's pages; the pages are canonical).`,
  ];
  for (const page of sorted) {
    if (site.llms.skipText.includes(page.path)) continue;
    const published = page.article ? [`Published: ${page.article.date}`] : [];
    const text = htmlToText(renderToStaticMarkup(<page.Component {...componentProps(page)} />));
    full.push("", "---", "", `# ${page.meta.title}`, `URL: ${pageUrl(page)}`, ...published, "", text);
  }
  return {
    [`${site.base}llms.txt`]: `${index.join("\n")}\n`,
    [`${site.base}llms-full.txt`]: `${full.join("\n")}\n`,
  };
}

function sitemap(): string {
  const urls = pages
    .toSorted((a, b) => (pageUrl(a) < pageUrl(b) ? -1 : 1))
    .map((page) => `  <url><loc>${pageUrl(page)}</loc>${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ""}</url>\n`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`;
}

/** Every generated file except the pages: root-relative path to contents. */
export function supportFiles(): Record<string, string> {
  const files: Record<string, string> = {
    "/sitemap.xml": sitemap(),
    "/robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
  };
  for (const site of Object.values(siteModules)) {
    const own = pages.filter((page) => page.site === site);
    Object.assign(files, llmsFiles(site, own));
    for (const path of site.oldPaths ?? []) {
      const target = own.find((page) => page.path === folder(path.replace(/\.html$/, "")));
      if (!target) throw new Error(`oldPaths: no page for ${path}`);
      files[`/${path}`] = renderRedirect(pagePath(target));
      // An index.html under the base is the page itself.
      if (site.base + path !== `${pagePath(target)}index.html`) files[site.base + path] = files[`/${path}`]!;
    }
  }
  return files;
}

export const siteBases = Object.values(siteModules).map((site) => site.base);
