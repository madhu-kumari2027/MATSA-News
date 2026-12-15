import Link from "next/link";
import type { Article } from "@/types";
import { AiBadge } from "./AiBadge";
import { ArticleImage } from "./ArticleImage";
import { ArticleMeta } from "./ArticleMeta";
import { TagList } from "./TagList";

export function LeadStory({ article }: { article: Article }) {
  return (
    <article className="lead">
      <div className="lead__text">
        <p className="kicker">
          {article.category}
          {article.ai_generated && <AiBadge />}
        </p>
        <h2 className="lead__headline">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h2>
        <p className="lead__summary">{article.summary}</p>
        <ArticleMeta article={article} />
        <TagList tags={article.tags} />
      </div>
      <ArticleImage src={article.image_url} alt={article.title} label={article.category} />
    </article>
  );
}
