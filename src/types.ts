export interface NavLink {
  key: string;
  label: string;
  href: string;
}

/** Everything the shared components need to know about one person's site. */
export interface SiteConfig {
  /** Path the site is served under, with leading and trailing slashes. */
  base: string;
  name: string;
  initials: string;
  jobTitle: string;
  nav: NavLink[];
  footerLinks: Omit<NavLink, "key">[];
  /** Root-relative path of the 1200x630 link-preview image. */
  ogImage: string;
  ogImageAlt: string;
  /** Profiles that belong to the same person, for schema.org. */
  sameAs: string[];
  /** Shown to the visitor before sending on Claude, ChatGPT and Grok; Perplexity sends at
      once. Keep it to what the site says, with no instructions about how to judge it. */
  askPrompt: string;
  llms: {
    fullTitle: string;
    /** Page order in llms.txt, as paths under `base` ("" is the home page). Pages missing
        here follow alphabetically. */
    order: string[];
    /** Pages listed in llms.txt whose text is left out of llms-full.txt. */
    skipText: string[];
  };
  /** `.html` files that pages were once served from, at the domain root and later under
      `base`. Both addresses redirect to the page's current one. */
  oldPaths?: string[];
}

export interface PageMeta {
  title: string;
  description: string;
  /** Key of the nav link to mark as current. */
  nav?: string;
}

export interface ArticleMeta {
  slug: string;
  heading: string;
  summary: string;
  /** YYYY-MM-DD */
  date: string;
  /** YYYY-MM-DD, never before `date`; equals it when the article has no `updated`. */
  modified: string;
}
