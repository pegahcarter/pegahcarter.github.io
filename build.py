#!/usr/bin/env python3
"""Render src/pages/**/*.html through src/layout.html into the repo root.

Each page starts with a header comment of `key: value` lines (title,
description, nav). Output paths mirror src/pages, and asset links get a
relative prefix so the site works from file:// and from GitHub Pages.
It also writes llms.txt (page index) and llms-full.txt (page text) for AI
assistants, sitemap.xml and robots.txt, the per-page canonical and link-preview
tags, and the "ask your AI" links, all from the same sources.
Run: python3 build.py
"""
from html import escape
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import quote
import re

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src" / "pages"
LAYOUT = (ROOT / "src" / "layout.html").read_text()
NAV_KEYS = ("home", "experience", "projects", "resume", "contact")
HEADER = re.compile(r"\A<!--(.*?)-->\s*", re.S)
SITE = "https://pegahcarter.github.io/"
# Order for llms.txt; pages missing here are appended alphabetically.
LLMS_ORDER = ("index.html", "experience.html", "work/crossecute.html", "work/frax.html",
              "work/velodrome.html", "projects.html", "resume.html", "contact.html")
LLMS_SKIP_TEXT = {"contact.html"}
# Served by GitHub Pages for any missing path, at any depth: absolute links, kept out of
# the sitemap and llms files, and marked noindex.
NOT_FOUND = "404.html"
OG_IMAGE = "assets/img/og-card.png"  # 1200x630, rendered by scripts/og_card.py
# Shown to the visitor before sending on Claude, ChatGPT and Grok; Perplexity sends at once.
# Keep it to what the site says, with no instructions about how to judge it.
ASK_PROMPT = (
    f"Read {SITE}llms-full.txt, the portfolio and resume of Carter Carlson, and summarize "
    "his engineering experience: what he has built, the technologies he works with, "
    "and the kinds of roles it fits."
)
ASK_TARGETS = (
    ("Claude", "https://claude.ai/new?q="),
    ("ChatGPT", "https://chatgpt.com/?q="),
    ("Perplexity", "https://www.perplexity.ai/search?q="),
    ("Grok", "https://grok.com/?q="),
)


def parse(page: Path) -> tuple[dict, str]:
    text = page.read_text()
    m = HEADER.match(text)
    if not m:
        raise SystemExit(f"{page}: missing header comment")
    meta = dict(
        line.split(":", 1) for line in m.group(1).strip().splitlines() if ":" in line
    )
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    for key in ("title", "description"):
        if key not in meta:
            raise SystemExit(f"{page}: header needs '{key}'")
    return meta, text[m.end():].rstrip()


def ask_links() -> str:
    q = quote(ASK_PROMPT, safe="")
    title = escape(ASK_PROMPT)
    links = "".join(
        f'<a href="{base}{q}" target="_blank" rel="noopener" title="{title}">{name}</a>'
        for name, base in ASK_TARGETS
    )
    return (f'{links}<button class="link-btn" type="button" data-copy="{title}" '
            f'title="Copy the prompt for any other assistant">Copy prompt</button>')


def page_url(rel: str) -> str:
    return SITE + ("" if rel == "index.html" else rel)


def seo_tags(rel: str, meta: dict) -> str:
    if rel == NOT_FOUND:
        return '<meta name="robots" content="noindex">'
    url = page_url(rel)
    tags = [
        f'<link rel="canonical" href="{url}">',
        f'<meta property="og:url" content="{url}">',
        '<meta property="og:site_name" content="Carter Carlson">',
        f'<meta property="og:image" content="{SITE}{OG_IMAGE}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="Carter Carlson, Senior Software Engineer and AI Engineer">',
        '<meta name="twitter:card" content="summary_large_image">',
    ]
    if rel == "index.html":
        person = {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Carter Carlson",
            "url": SITE,
            "jobTitle": "Senior Software Engineer",
            "description": meta["description"],
            "sameAs": ["https://github.com/pegahcarter"],
        }
        # "<" escaped so page text can never close the script element.
        data = json.dumps(person, ensure_ascii=False).replace("<", "\\u003c")
        tags.append(f'<script type="application/ld+json">{data}</script>')
    return "\n".join(tags)


def render(page: Path) -> str:
    meta, content = parse(page)
    rel = page.relative_to(SRC).as_posix()
    depth = len(page.relative_to(SRC).parts) - 1
    # content goes in first so its own {{root}} links are filled by the later pass.
    values = {
        "content": content,
        "title": meta["title"],
        "description": meta["description"],
        "root": "/" if rel == NOT_FOUND else "../" * depth,
        "ask_links": ask_links(),
        "seo": seo_tags(rel, meta),
    }
    for key in NAV_KEYS:
        values[f"cur_{key}"] = ' aria-current="page"' if meta.get("nav") == key else ""
    out = LAYOUT
    for key, val in values.items():
        out = out.replace("{{" + key + "}}", val)
    leftover = re.findall(r"\{\{\w+\}\}", out)
    if leftover:
        raise SystemExit(f"{page}: unfilled placeholders {leftover}")
    return out


class TextExtractor(HTMLParser):
    """Page content as plain Markdown-ish text: headings, paragraphs, list items,
    image alt text and external link targets. Forms, buttons and inline SVG are dropped."""

    BLOCK = {"p", "li", "h1", "h2", "h3", "h4", "div", "section", "summary",
             "figcaption", "dt", "dd", "tr", "header", "ol", "ul", "figure", "details",
             "article"}
    # Adjacent inline elements carry separate facts ("<b>$1B</b><span>peak TVL</span>").
    SPACED = {"b", "strong", "span"}
    SKIP = {"script", "style", "svg", "form", "button"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.lines: list[str] = []
        self.buf: list[str] = []
        self.prefix = ""
        self.skip = 0
        self.links: list[tuple[str | None, bool]] = []

    def flush(self) -> None:
        line = re.sub(r"\s+", " ", "".join(self.buf)).strip()
        line = re.sub(r" ([,.;:)])", r"\1", line)
        if line:
            self.lines.append(self.prefix + line)
        self.buf, self.prefix = [], ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in self.SKIP:
            self.skip += 1
        if self.skip:
            return
        if tag in self.BLOCK or tag == "br":
            self.flush()
            if tag in ("h1", "h2", "h3", "h4"):
                self.lines.append("")
                self.prefix = "#" * (int(tag[1]) + 1) + " "
            elif tag == "li":
                self.prefix = "- "
        elif tag in self.SPACED:
            self.buf.append(" ")
        elif tag == "img" and a.get("alt"):
            self.buf.append(f" [Image: {a['alt']}] ")
        elif tag == "a":
            href = a.get("href") or ""
            card = "card" in (a.get("class") or "").split()
            if card:
                self.flush()
            self.links.append((href if href.startswith("http") else None, card))

    def handle_endtag(self, tag):
        if tag in self.SKIP:
            self.skip -= 1
            return
        if self.skip:
            return
        if tag == "a" and self.links:
            href, card = self.links.pop()
            if href:
                self.buf.append(f" <{href}>")
            if card:
                self.flush()
        elif tag in self.SPACED:
            self.buf.append(" ")
        elif tag in self.BLOCK:
            self.flush()

    def handle_data(self, data):
        if not self.skip:
            self.buf.append(data)

    def text(self) -> str:
        self.flush()
        return re.sub(r"\n{3,}", "\n\n", "\n".join(self.lines)).strip()


def llms_files(pages: list[Path]) -> tuple[str, str]:
    rank = {name: i for i, name in enumerate(LLMS_ORDER)}
    pages = sorted((p for p in pages if p.relative_to(SRC).as_posix() != NOT_FOUND),
                   key=lambda p: (rank.get(p.relative_to(SRC).as_posix(), len(rank)), p.as_posix()))
    home, _ = parse(SRC / "index.html")
    index = ["# Carter Carlson", "", f"> {home['description']}", "",
             f"Full text of every page: {SITE}llms-full.txt", "", "## Pages", ""]
    full = ["# Carter Carlson: portfolio and resume", "",
            f"Source: {SITE} (generated from the site's pages; the pages are canonical)."]
    for page in pages:
        rel = page.relative_to(SRC).as_posix()
        meta, content = parse(page)
        url = page_url(rel)
        index.append(f"- [{meta['title']}]({url}): {meta['description']}")
        if rel in LLMS_SKIP_TEXT:
            continue
        ex = TextExtractor()
        ex.feed(content.replace("{{root}}", ""))
        full += ["", "---", "", f"# {meta['title']}", f"URL: {url}", "", ex.text()]
    return "\n".join(index) + "\n", "\n".join(full) + "\n"


def sitemap(pages: list[Path]) -> str:
    rels = sorted(p.relative_to(SRC).as_posix() for p in pages)
    urls = "".join(f"  <url><loc>{page_url(r)}</loc></url>\n" for r in rels if r != NOT_FOUND)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            f"{urls}</urlset>\n")


def main() -> None:
    pages = sorted(SRC.rglob("*.html"))
    for page in pages:
        dest = ROOT / page.relative_to(SRC)
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(render(page))
        print(f"built {dest.relative_to(ROOT)}")
    index, full = llms_files(pages)
    (ROOT / "llms.txt").write_text(index)
    (ROOT / "llms-full.txt").write_text(full)
    (ROOT / "sitemap.xml").write_text(sitemap(pages))
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")
    print("built llms.txt, llms-full.txt, sitemap.xml, robots.txt")


if __name__ == "__main__":
    main()
