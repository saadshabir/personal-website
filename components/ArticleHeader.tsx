import RelatedProject from "@/components/RelatedProject";
import { formatWritingDate } from "@/lib/format-writing-date";
import { getArticle } from "@/lib/seo";

export default function ArticleHeader({ slug, title }: { slug: string; title?: string }) {
  const article = getArticle(slug);

  return (
    <header className="article-header">
      <h1>{title ?? article.title}</h1>
      <p className="article-dates">
        <time dateTime={article.publishedAt}>{formatWritingDate(article.publishedAt, "long")}</time>
        {article.updatedAt && (
          <span>Updated <time dateTime={article.updatedAt}>{formatWritingDate(article.updatedAt, "long")}</time></span>
        )}
      </p>
      {article.projectId && (
        <div className="article-actions">
          <RelatedProject projectId={article.projectId} />
        </div>
      )}
    </header>
  );
}
