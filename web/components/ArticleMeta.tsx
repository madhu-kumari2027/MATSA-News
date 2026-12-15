import { formatDate } from "@/lib/format";
import type { Article } from "@/types";

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <p className="meta">
      By {article.author} ·{" "}
      <time dateTime={article.published_at}>{formatDate(article.published_at)}</time> ·{" "}
      {article.reading_minutes} min read
    </p>
  );
}
