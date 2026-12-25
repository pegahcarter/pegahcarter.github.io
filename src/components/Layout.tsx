import { useRef, type ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";
import type { SiteConfig } from "../types";
import { AskAi } from "./AskAi";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout({ site, current, children }: { site: SiteConfig; current?: string; children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  useReveal(main);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header site={site} current={current} />
      <main id="main" ref={main}>
        <div className="wrap">{children}</div>
      </main>
      <Footer site={site} />
      <AskAi prompt={site.askPrompt} />
    </>
  );
}
