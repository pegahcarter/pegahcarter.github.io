import type { ComponentType } from "react";
import { Layout } from "./components/Layout";
import type { SiteConfig } from "./types";

export interface AppProps {
  site: SiteConfig;
  nav?: string;
  Page: ComponentType<any>;
  props: Record<string, unknown>;
}

/** The tree inside #root. The build renders it and the browser hydrates it, so both must
    pass the same props. */
export function App({ site, nav, Page, props }: AppProps) {
  return <Layout site={site} current={nav}><Page {...props} /></Layout>;
}
