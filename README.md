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

## Contact form

The form posts to [Web3Forms](https://web3forms.com), which emails each submission to
the inbox tied to the access key in `src/pages/contact.html`. To change the inbox,
create a new key on Web3Forms, replace the `access_key` value and rebuild. Web3Forms
access keys are meant to be public.

Spam protection is Web3Forms' hCaptcha (free plan, set as the form's captcha in the
Web3Forms dashboard) plus the `botcheck` honeypot. The widget and its script live in
`src/pages/contact.html`.

Every notification's subject starts with `Portfolio contact:` (set in `assets/js/site.js`),
so a Gmail filter on `subject:"Portfolio contact"` with "Never send it to Spam" keeps them
out of spam even though the sending address changes.

## Search and link previews

Every page gets a canonical URL, Open Graph and Twitter card tags pointing at
`assets/img/og-card.png`, and an entry in `sitemap.xml`; the home page also carries
schema.org `Person` data. All of it comes from `build.py` (`SITE`, `seo_tags`), so a new
page under `src/pages` is covered on the next build. After changing the card's text, run
`python3 scripts/og_card.py`. To get indexed, add the site in Google Search Console and
submit `https://pegahcarter.github.io/sitemap.xml`.

## Ask an AI

A floating button at the bottom right of every page opens a panel that links to Claude, ChatGPT, Perplexity and Grok with a prompt that asks the
assistant to read `llms-full.txt` and summarize the work, plus a "Copy prompt" button for
any other assistant (Gemini has no reliable prefill link). The prompt, its targets and the
site URL are `ASK_PROMPT`, `ASK_TARGETS` and `SITE` in `build.py`. These prefill links are
undocumented by the vendors: Claude, ChatGPT and Grok show the prompt before sending,
Perplexity sends it at once. `llms-full.txt` is extracted from the page sources on every
build, so it never needs editing by hand; the contact page is left out of it.

## Commit history

The home page commit timeline counts default-branch commits authored by Carter across
his own repositories and team repositories (meTokens, Velodrome, Frax, Aut Labs,
Crossecute), counted on 2026-12-07. Each year lists its top public repositories;
private ones are counted but not linked. Year headings link to anchors on
`experience.html` and `projects.html`, so keep those `id`s when editing. Update the
numbers in `src/pages/index.html` by hand.
