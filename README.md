# pegahcarter.github.io

Personal sites built from shared React components, served by GitHub Pages. Carter's portfolio and resume is at https://pegahcarter.github.io/carter/. The domain root redirects there until a shared landing page replaces it. Nothing is served at `/pegah`.

## Layout

| Path | What it is |
|---|---|
| `src/components/`, `src/hooks/` | Shared components and their behavior. They hold no personal content; it comes in through props and the site config |
| `src/sites/<person>/site.ts` | One person's config: base path, name, nav, footer links, link-preview image, "ask your AI" prompt |
| `src/sites/<person>/pages/**/*.tsx` | Pages. Each exports `meta` (title, description, nav key) and a default component |
| `src/sites/<person>/articles/<slug>.html` | One article each: a header comment, then the body |
| `src/render/` | Renders pages to HTML, with SEO tags, `llms.txt`, `llms-full.txt`, `sitemap.xml`, `robots.txt` and redirects |
| `src/client.tsx` | Hydrates the page in the browser |
| `build.ts` | Bundles the browser code and writes every generated file |
| `scripts/og_card.py` | Renders `assets/img/og-card.png`, the link-preview image |
| `assets/css`, `assets/fonts`, `assets/img` | Served as-is and shared by every site |
| `assets/build/`, `carter/` | Generated output, committed so Pages serves it without a build step. Each build replaces both directories |
| `*.html`, `work/*.html`, `articles/*.html` | Generated redirects from the old addresses in `oldPaths` to the pages under `/carter/`. The build doesn't delete these, so when you remove a path from the list, delete its file too |
| `sitemap.xml`, `robots.txt` | Generated; crawlers read them only at the domain root |

## Editing

```bash
pnpm install --frozen-lockfile
```

`pnpm dev` serves the pages at http://localhost:5173/carter/ and reloads on edits. Before committing, rebuild and commit the generated files with the source:

```bash
pnpm build
```

`pnpm preview` serves the built files.

Each page is written as a folder's `index.html`, so `/carter/projects` and `/carter/projects/` both load it. Don't put a `projects.html` beside the folder: Pages would serve that file at `/carter/projects`. Links between pages start with the site's `base` and end in a slash, for example `` `${base}projects/` ``. The build fails on a link that isn't a page's address.

## Adding a site

Create `src/sites/<person>/site.ts` exporting `site: SiteConfig`, and `src/sites/<person>/pages/index.tsx`. The build picks up the directory and writes the pages under the config's `base`. For articles, add `pages/articles/index.tsx` and `pages/articles/[slug].tsx` as in `src/sites/carter`. `ContactForm` needs that person's own Web3Forms access key, because the key decides which inbox gets the message.

## Articles

To add one, copy the template below to `src/sites/carter/articles/<slug>.html`, fill it in, and run `pnpm build`. The build adds the article to `/carter/articles/`, `llms.txt`, `llms-full.txt` and `sitemap.xml`, and the home page links to the newest one by `date`. Commit the source and the generated files together.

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

The article heading is the `title` without the ` · Carter Carlson` suffix. Link to other pages with `{{root}}`, for example `{{root}}projects/`.
