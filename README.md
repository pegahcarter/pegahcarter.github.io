# pegahcarter.github.io

Personal portfolio and resume, served by GitHub Pages at https://pegahcarter.github.io.

## Layout

| Path | What it is |
|---|---|
| `src/layout.html` | Shared page shell: head, header, nav, footer |
| `src/pages/**/*.html` | Page content, each with a `title` / `description` / `nav` header comment |
| `build.py` | Renders `src/pages` through the layout into the repo root, and writes `llms.txt`, `llms-full.txt`, `sitemap.xml` and `robots.txt` |
| `scripts/og_card.py` | Renders `assets/img/og-card.png`, the link-preview image |
| `assets/` | CSS, JS and diagram images, served as-is |
| `*.html`, `work/*.html` | Generated output, committed so Pages serves it without a build step |
| `llms.txt`, `llms-full.txt` | Generated page index and page text for AI assistants |
| `sitemap.xml`, `robots.txt`, `404.html` | Generated; the 404 page uses absolute links because Pages serves it at any path |

## Editing

Edit files under `src/`, then rebuild and commit the generated pages with them:

```bash
python3 build.py
```

