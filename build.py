#!/usr/bin/env python3
"""Render src/pages/**/*.html through src/layout.html into the repo root.

Each page starts with a header comment of `key: value` lines (title,
description, nav). Pages under src/pages/articles/ also need `date` (YYYY-MM-DD) and
`summary`, and take an optional `updated` (YYYY-MM-DD, not before `date`) for the last
meaningful edit; they are wrapped in the article layout and listed newest first on
articles/index.html. Sitemap lastmod comes only from these two dates. Output paths
mirror src/pages, and asset links get a relative prefix so the site works from file://
and from GitHub Pages.
It also writes llms.txt (page index) and llms-full.txt (page text) for AI
assistants, sitemap.xml and robots.txt, the per-page canonical, link-preview and
schema.org tags, and the "ask your AI" links, all from the same sources.
Run: python3 build.py
"""
from datetime import date
from html import escape
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import quote
import re

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src" / "pages"
LAYOUT = (ROOT / "src" / "layout.html").read_text()
NAV_KEYS = ("home", "experience", "projects", "articles", "resume", "contact")
HEADER = re.compile(r"\A<!--(.*?)-->\s*", re.S)
SITE = "https://pegahcarter.github.io/"
ARTICLES_DIR = "articles/"
ARTICLES_INDEX = ARTICLES_DIR + "index.html"
MONTHS = ("January", "February", "March", "April", "May", "June", "July", "August",
          "September", "October", "November", "December")
# Order for llms.txt; pages missing here are appended alphabetically. Articles follow
# their index, newest first (see llms_files).
LLMS_ORDER = ("index.html", "experience.html", "work/crossecute.html", "work/frax.html",
              "work/velodrome.html", "projects.html", ARTICLES_INDEX, "resume.html",
              "contact.html")
LLMS_SKIP_TEXT = {"contact.html"}
# Served by GitHub Pages for any missing path, at any depth: absolute links, kept out of
# the sitemap and llms files, and marked noindex.
NOT_FOUND = "404.html"
OG_IMAGE = "assets/img/og-card.png"  # 1200x630, rendered by scripts/og_card.py
PERSON = {"@type": "Person", "name": "Carter Carlson", "url": SITE}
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


def is_article(page: Path) -> bool:
    rel = page.relative_to(SRC).as_posix()
    return rel.startswith(ARTICLES_DIR) and rel != ARTICLES_INDEX


def long_date(iso: str) -> str:
    d = date.fromisoformat(iso)
    return f"{MONTHS[d.month - 1]} {d.day}, {d.year}"


def articles() -> list[tuple[Path, dict]]:
    """Article sources with their headers, newest first (ties by path)."""
    found = [(p, parse(p)[0]) for p in SRC.joinpath("articles").glob("*.html")
             if is_article(p)]
    found.sort(key=lambda pm: pm[0].as_posix())
    return sorted(found, key=lambda pm: pm[1]["date"], reverse=True)


def article_cards() -> str:
    items = articles()
    if not items:
        return '<p class="muted">Nothing here yet. Articles will appear on this page.</p>'
    cards = "".join(
        f'\n    <a class="card" href="{p.name}">'
        f'<span class="meta">{time_tag(m["date"])}</span>'
        f'<h3>{escape(heading(m))}</h3><p>{escape(m["summary"])}</p>'
        '<span class="more">Read article →</span></a>'
        for p, m in items)
    return f'<div class="grid article-list">{cards}\n  </div>'


def time_tag(iso: str) -> str:
    return f'<time datetime="{iso}">{long_date(iso)}</time>'


def article_dates(meta: dict) -> str:
    published = time_tag(meta["date"])
    if modified(meta) == meta["date"]:
        return published
    return (f'{published} · <span style="white-space:nowrap">'
            f'Updated {time_tag(modified(meta))}</span>')


def heading(meta: dict) -> str:
    return meta["title"].removesuffix(" · Carter Carlson")


def page_content(page: Path) -> tuple[dict, str]:
    """Header and final content: articles get the article layout, the articles index
    gets its list."""
    meta, content = parse(page)
    if is_article(page):
        content = (
            '<div class="wrap">\n  <article class="article">\n'
            f'    <p class="eyebrow"><a href="{{{{root}}}}{ARTICLES_INDEX}">Articles</a></p>\n'
            f'    <h1>{escape(heading(meta))}</h1>\n'
            f'    <p class="article-date">{article_dates(meta)}</p>\n'
            f'{content}\n  </article>\n'
            f'  <p class="article-back"><a href="{{{{root}}}}{ARTICLES_INDEX}">← All articles</a></p>\n</div>')
    elif page.relative_to(SRC).as_posix() == ARTICLES_INDEX:
        content = content.replace("{{article_list}}", article_cards())
    return meta, content


def check_date(page: Path, meta: dict, key: str) -> None:
    try:
        # fromisoformat also takes forms like 20260131, which would break date ordering
        # and are not valid in a sitemap.
        ok = date.fromisoformat(meta[key]).isoformat() == meta[key]
    except ValueError:
        ok = False
    if not ok:
        raise SystemExit(f"{page}: {key} '{meta[key]}' is not YYYY-MM-DD")


def modified(meta: dict) -> str:
    return meta.get("updated", meta["date"])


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
    if is_article(page):
        for key in ("date", "summary"):
            if key not in meta:
                raise SystemExit(f"{page}: article header needs '{key}'")
        check_date(page, meta, "date")
        if "updated" in meta:
            check_date(page, meta, "updated")
            if meta["updated"] < meta["date"]:
                raise SystemExit(f"{page}: updated '{meta['updated']}' is before date '{meta['date']}'")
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
    if rel == "index.html":
        return SITE
    return SITE + (ARTICLES_DIR if rel == ARTICLES_INDEX else rel)


def json_ld(data: dict) -> str:
    body = json.dumps({"@context": "https://schema.org", **data}, ensure_ascii=False)
    # "<" escaped so page text can never close the script element.
    body = body.replace("<", "\\u003c")
    return f'<script type="application/ld+json">{body}</script>'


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
        '<meta property="og:image:alt" content="Carter Carlson, AI Engineer and Software Engineer">',
        '<meta name="twitter:card" content="summary_large_image">',
    ]
    if is_article(SRC / rel):
        tags.append(f'<meta property="article:published_time" content="{meta["date"]}">')
        tags.append(f'<meta property="article:modified_time" content="{modified(meta)}">')
        tags.append(json_ld({
            "@type": "BlogPosting",
            "headline": heading(meta),
            "description": meta["description"],
            "datePublished": meta["date"],
            "dateModified": modified(meta),
            "author": PERSON,
            "url": url,
            "mainEntityOfPage": url,
            "image": SITE + OG_IMAGE,
        }))
    if rel == "index.html":
        tags.append(json_ld({
            **PERSON,
            "jobTitle": "Software Engineer",
            "description": meta["description"],
            "sameAs": ["https://github.com/pegahcarter"],
        }))
    return "\n".join(tags)


def render(page: Path) -> str:
    meta, content = page_content(page)
    rel = page.relative_to(SRC).as_posix()
    depth = len(page.relative_to(SRC).parts) - 1
    # content goes in first so its own {{root}} links are filled by the later pass.
    values = {
        "content": content,
        "title": meta["title"],
        "description": meta["description"],
        "root": "/" if rel == NOT_FOUND else "../" * depth,
        "ask_links": ask_links(),
        "og_type": "article" if is_article(page) else "website",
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
    order = []
    for name in LLMS_ORDER:
        order.append(name)
        if name == ARTICLES_INDEX:
            order += [p.relative_to(SRC).as_posix() for p, _ in articles()]
    rank = {name: i for i, name in enumerate(order)}
    pages = sorted((p for p in pages if p.relative_to(SRC).as_posix() != NOT_FOUND),
                   key=lambda p: (rank.get(p.relative_to(SRC).as_posix(), len(rank)), p.as_posix()))
    home, _ = parse(SRC / "index.html")
    index = ["# Carter Carlson", "", f"> {home['description']}", "",
             f"Full text of every page: {SITE}llms-full.txt", "", "## Pages", ""]
    full = ["# Carter Carlson: portfolio and resume", "",
            f"Source: {SITE} (generated from the site's pages; the pages are canonical)."]
    for page in pages:
        rel = page.relative_to(SRC).as_posix()
        meta, content = page_content(page)
        url = page_url(rel)
        index.append(f"- [{meta['title']}]({url}): {meta['description']}")
        if rel in LLMS_SKIP_TEXT:
            continue
        ex = TextExtractor()
        ex.feed(content.replace("{{root}}", ""))
        when = [f"Published: {meta['date']}"] if "date" in meta else []
        full += ["", "---", "", f"# {meta['title']}", f"URL: {url}", *when, "", ex.text()]
    return "\n".join(index) + "\n", "\n".join(full) + "\n"


def sitemap(pages: list[Path]) -> str:
    # Pages without a known date get no lastmod: search engines ignore the field on sites
    # where it is wrong. The index last changed when its newest article was added.
    lastmod = {p.relative_to(SRC).as_posix(): modified(m) for p, m in articles()}
    if lastmod:
        lastmod[ARTICLES_INDEX] = articles()[0][1]["date"]
    urls = ""
    for rel in sorted(p.relative_to(SRC).as_posix() for p in pages):
        if rel == NOT_FOUND:
            continue
        mod = f"<lastmod>{lastmod[rel]}</lastmod>" if rel in lastmod else ""
        urls += f"  <url><loc>{page_url(rel)}</loc>{mod}</url>\n"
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
