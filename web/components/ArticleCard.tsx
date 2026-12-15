import Link from "next/link";
import type { Article } from "@/types";
import { AiBadge } from "./AiBadge";
import { ArticleImage } from "./ArticleImage";
import { ArticleMeta } from "./ArticleMeta";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card">
      <ArticleImage src={article.image_url} alt={article.title} label={article.category} />
      <p className="kicker">
        {article.category}
        {article.ai_generated && <AiBadge />}
      </p>
      <h3 className="card__headline">
        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
      </h3>
      <p className="card__summary">{article.summary}</p>
      <ArticleMeta article={article} />
    </article>
  );
}
