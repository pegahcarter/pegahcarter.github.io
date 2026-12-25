import { Parser } from "htmlparser2";

const BLOCK = new Set([
  "p", "li", "h1", "h2", "h3", "h4", "div", "section", "summary", "figcaption", "dt", "dd", "tr",
  "header", "ol", "ul", "figure", "details", "article",
]);
// Adjacent inline elements carry separate facts ("<b>$1B</b><span>peak TVL</span>").
const SPACED = new Set(["b", "strong", "span"]);
const SKIP = new Set(["script", "style", "svg", "form", "button"]);

/** Page content as plain Markdown-like text: headings, paragraphs, list items, image alt
    text and external link targets. Forms, buttons and inline SVG are dropped. */
export function htmlToText(html: string): string {
  const lines: string[] = [];
  const links: { href?: string; card: boolean }[] = [];
  let buffer = "";
  let prefix = "";
  let skipping = 0;
  let afterLink = false;

  const flush = () => {
    const line = buffer.replace(/\s+/g, " ").trim().replace(/ ([,.;:)])/g, "$1");
    if (line) lines.push(prefix + line);
    buffer = prefix = "";
  };

  const parser = new Parser({
    onopentag(tag, attributes) {
      if (SKIP.has(tag)) skipping++;
      if (skipping) return;
      if (BLOCK.has(tag) || tag === "br") {
        flush();
        if (/^h[1-4]$/.test(tag)) {
          lines.push("");
          prefix = `${"#".repeat(Number(tag[1]) + 1)} `;
        } else if (tag === "li") {
          prefix = "- ";
        }
      } else if (SPACED.has(tag)) {
        buffer += " ";
      } else if (tag === "img" && attributes.alt) {
        buffer += ` [Image: ${attributes.alt}] `;
      } else if (tag === "a") {
        const card = (attributes.class ?? "").split(" ").includes("card");
        if (card) flush();
        // Buttons in a row have no text between them.
        if (afterLink) buffer += " ";
        links.push({ href: attributes.href?.startsWith("http") ? attributes.href : undefined, card });
      }
    },
    ontext(text) {
      if (skipping) return;
      buffer += text;
      afterLink = false;
    },
    onclosetag(tag) {
      if (SKIP.has(tag)) {
        skipping--;
        return;
      }
      if (skipping) return;
      if (tag === "a") {
        const link = links.pop();
        if (link?.href) buffer += ` <${link.href}>`;
        if (link?.card) flush();
        afterLink = true;
      } else if (SPACED.has(tag)) {
        buffer += " ";
      } else if (BLOCK.has(tag)) {
        flush();
      }
    },
  });
  parser.end(html);
  flush();
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
