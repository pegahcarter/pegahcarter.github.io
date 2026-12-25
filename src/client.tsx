import type { ComponentType } from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import type { PageData } from "./render/document";
import type { SiteConfig } from "./types";

const sites = import.meta.glob<SiteConfig>("./sites/*/site.ts", { import: "site" });
const pages = import.meta.glob<ComponentType>("./sites/*/pages/**/*.tsx", { import: "default" });

const root = document.getElementById("root")!;
const data: PageData = JSON.parse(document.getElementById("page-data")!.textContent!);

// An article's body is already in the page, so it isn't repeated in the page data.
const article = root.querySelector("[data-article-body]");
const props = article ? { ...data.props, html: article.innerHTML } : data.props;

const [site, Page] = await Promise.all([
  sites[`./sites/${data.site}/site.ts`]!(),
  pages[`./sites/${data.site}/pages/${data.page}.tsx`]!(),
]);
hydrateRoot(root, <App site={site} nav={data.nav} Page={Page} props={props} />);
