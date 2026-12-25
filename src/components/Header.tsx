import { useState } from "react";
import { toggleTheme } from "../theme";
import type { SiteConfig } from "../types";

const icon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  "aria-hidden": true,
} as const;

export function Header({ site, current }: { site: SiteConfig; current?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href={site.base}>{site.name}</a>
        <nav className={open ? "nav open" : "nav"} id="site-nav" aria-label="Main">
          {site.nav.map((link) => (
            <a key={link.key} href={link.href} aria-current={link.key === current ? "page" : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <button className="icon-btn" type="button" aria-label="Toggle dark mode" onClick={toggleTheme}>
          <svg className="theme-icon-light" {...icon}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          <svg className="theme-icon-dark" {...icon}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        </button>
        <button
          className="icon-btn menu-btn"
          type="button"
          aria-label="Menu"
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg {...icon}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
    </header>
  );
}
