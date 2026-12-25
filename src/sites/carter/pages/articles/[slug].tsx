import { Article } from "../../../../components/Articles";
import type { ArticleMeta } from "../../../../types";
import { base } from "../../site";

export default function ArticlePage({ article, html }: { article: ArticleMeta; html: string }) {
  return <Article article={article} html={html} base={base} />;
}
