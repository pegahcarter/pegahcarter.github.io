import { ArticleList } from "../../../../components/Articles";
import { PageHead } from "../../../../components/PageHead";
import type { ArticleMeta, PageMeta } from "../../../../types";
import { base } from "../../site";

export const meta: PageMeta = {
  title: "Articles · Carter Carlson",
  description: "Articles by Carter Carlson on engineering problems, fixes and tooling.",
  nav: "articles",
};

export default function Articles({ articles }: { articles: ArticleMeta[] }) {
  return (
    <>
      <PageHead
        eyebrow="Articles"
        title="Notes from the work"
        lede="Write-ups of problems I ran into and how I fixed them, newest first."
      />

      <section>
        <ArticleList articles={articles} base={base} />
      </section>
    </>
  );
}
