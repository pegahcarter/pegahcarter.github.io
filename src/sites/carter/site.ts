import type { SiteConfig } from "../../types";

export const base = "/carter/";

export const GITHUB = "https://github.com/pegahcarter";

export const INTRO =
  "Nice to meet you. I’m Carter, a software engineer with 8+ years of experience. I started my career in VBA, moved to Python, then TypeScript and Solidity, and finally tie it together with Bash scripts. Now, I'm AI-focused: I've used it to build a universal data messaging protocol, SDK, and agent skills, and I introduced secure AI at an engineering-heavy startup. Read on!";

export const CLOSING =
  "You made it to the end. To grab my attention, tell me about your latest gardening (I love to garden!).";

export const site: SiteConfig = {
  base,
  name: "Carter Carlson",
  initials: "CC",
  jobTitle: "Software Engineer",
  nav: [
    { key: "home", label: "Home", href: base },
    { key: "experience", label: "Experience", href: `${base}experience.html` },
    { key: "projects", label: "Projects", href: `${base}projects.html` },
    { key: "articles", label: "Articles", href: `${base}articles/` },
    { key: "resume", label: "Resume", href: `${base}resume.html` },
    { key: "contact", label: "Contact", href: `${base}contact.html` },
  ],
  footerLinks: [
    { label: "GitHub", href: GITHUB },
    { label: "Crossecute", href: "https://github.com/crossecute" },
    { label: "Resume", href: `${base}resume.html` },
    { label: "Contact", href: `${base}contact.html` },
  ],
  ogImage: "/assets/img/og-card.png",
  ogImageAlt: "Carter Carlson, AI Engineer and Software Engineer",
  sameAs: [GITHUB],
  askPrompt:
    "Read https://pegahcarter.github.io/carter/llms-full.txt, the portfolio and resume of Carter Carlson, and summarize " +
    "his engineering experience: what he has built, the technologies he works with, " +
    "and the kinds of roles it fits.",
  llms: {
    fullTitle: "Carter Carlson: portfolio and resume",
    order: [
      "index.html", "experience.html", "work/crossecute.html", "work/frax.html", "work/velodrome.html",
      "projects.html", "articles/index.html", "resume.html", "contact.html",
    ],
    skipText: ["contact.html"],
  },
  movedFromRoot: [
    "index.html", "experience.html", "projects.html", "resume.html", "contact.html",
    "work/crossecute.html", "work/frax.html", "work/velodrome.html",
    "articles/index.html", "articles/claude-code-sandbox-ubuntu-apparmor.html",
    "articles/never-trust-your-dependencies.html",
  ],
};
