import type { SiteConfig } from "../types";

export function Footer({ site }: { site: SiteConfig }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© 2026 {site.name}</span>
        <nav aria-label="Elsewhere">
          {site.footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
