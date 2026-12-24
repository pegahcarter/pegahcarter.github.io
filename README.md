# pegahcarter.github.io

Personal portfolio and resume, served by GitHub Pages at https://pegahcarter.github.io.

## Layout

| Path | What it is |
|---|---|
| `src/layout.html` | Shared page shell: head, header, nav, footer |
| `src/pages/**/*.html` | Page content, each with a `title` / `description` / `nav` header comment |
| `src/pages/articles/index.html` | The articles index; `build.py` fills its list from the article sources, newest first |
| `src/pages/articles/<slug>.html` | One article each, with extra `date` and `summary` header fields and an optional `updated` |
| `build.py` | Renders `src/pages` through the layout into the repo root, and writes `llms.txt`, `llms-full.txt`, `sitemap.xml` and `robots.txt` |
| `scripts/og_card.py` | Renders `assets/img/og-card.png`, the link-preview image |
| `assets/` | CSS, JS, fonts and diagram images, served as-is |
| `*.html`, `work/*.html`, `articles/*.html` | Generated output, committed so Pages serves it without a build step |
| `llms.txt`, `llms-full.txt` | Generated page index and page text for AI assistants |
| `sitemap.xml`, `robots.txt`, `404.html` | Generated; the 404 page uses absolute links because Pages serves it at any path |

## Editing

Edit files under `src/`, then rebuild and commit the generated pages with them:

```bash
python3 build.py
```


## Articles

To add one, copy the template below to `src/pages/articles/<slug>.html`, fill it in, and run `python3 build.py`. The build adds the article to `/articles/`, `llms.txt`, `llms-full.txt` and `sitemap.xml`. Commit the source and the generated files together.

Template (the header comment is required; everything after it is the article body):

```html
<!--
title: Article title · Carter Carlson
description: One or two sentences for search results and link previews.
nav: articles
date: 2026-01-31
summary: One line shown under the title on the articles index.
-->
<p>Paragraphs, with <a href="https://example.com">links</a> and <code>inline code</code>.</p>

<h2>Section heading</h2>
<p>Use h2 and h3 for headings. The page title is rendered as the h1 for you.</p>
<ul><li>Lists</li><li>work as usual</li></ul>
<ol><li>So do</li><li>numbered lists</li></ol>
<pre><code>code blocks go here
(escape &lt; and &gt;)</code></pre>
<blockquote><p>Quotes work too.</p></blockquote>
```

`date` must be `YYYY-MM-DD`; the build fails otherwise.

After a meaningful edit to a published article, add `updated: YYYY-MM-DD` to its header. It has the same format and can't be earlier than `date`. It adds an "Updated" date under the article's title and sets its `lastmod` in `sitemap.xml` and the modified date in its metadata. Without it, the page shows only `date`, and the other two use `date`. Skip it for typo fixes. The articles index uses the newest article's `date`, and other pages have no `lastmod` because the build has no reliable date for them.

The article heading is the `title` without the ` · Carter Carlson` suffix. Link to other pages with `{{root}}`, for example `{{root}}projects.html`.
