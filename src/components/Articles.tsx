import type { ArticleMeta } from "../types";
import { Card } from "./Card";

const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function Time({ iso }: { iso: string }) {
  return <time dateTime={iso}>{longDate.format(new Date(iso))}</time>;
}

export function ArticleList({ articles, base }: { articles: ArticleMeta[]; base: string }) {
  if (!articles.length) return <p className="muted">Nothing here yet. Articles will appear on this page.</p>;
  return (
    <div className="grid article-list">
      {articles.map((article) => (
        <Card
          key={article.slug}
          href={`${base}articles/${article.slug}/`}
          meta={<Time iso={article.date} />}
          title={article.heading}
          more="Read article"
        >
          {article.summary}
        </Card>
      ))}
    </div>
  );
}

/** Link to the newest article, for the top of a home page. Renders nothing without one. */
export function LatestArticle({ article, base }: { article?: ArticleMeta; base: string }) {
  if (!article) return null;
  return (
    <p className="latest-article">
      <a href={`${base}articles/${article.slug}/`}>
        <span className="label">Latest article:</span> <span className="title">{article.heading} →</span>
      </a>
    </p>
  );
}

/** `html` is the article body. The build renders it from the repo's own files, so it is trusted. */
export function Article({ article, html, base }: { article: ArticleMeta; html: string; base: string }) {
  const index = `${base}articles/`;
  return (
    <>
      <article className="article">
        <p className="eyebrow"><a href={index}>Articles</a></p>
        <h1>{article.heading}</h1>
        <p className="article-date">
          <Time iso={article.date} />
          {article.modified !== article.date && (
            <> · <span style={{ whiteSpace: "nowrap" }}>Updated <Time iso={article.modified} /></span></>
          )}
        </p>
        <div data-article-body="" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      <p className="article-back"><a href={index}>← All articles</a></p>
    </>
  );
}
