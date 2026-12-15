import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiBadge } from "@/components/AiBadge";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleImage } from "@/components/ArticleImage";
import { ArticleMeta } from "@/components/ArticleMeta";
import { Sources } from "@/components/Sources";
import { TagList } from "@/components/TagList";
import { getArticle } from "@/lib/api";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug).catch(() => null);
  return article ? { title: article.title, description: article.summary } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);

  console.log("ARTICLE PAGE DEBUG:", {
    slug,
    found: Boolean(article),
  });

  if (!article) notFound();

  return (
    <article className="article">
      <p className="kicker">
        {article.category}
        {article.ai_generated && <AiBadge />}
      </p>
      <h1 className="article__headline">{article.title}</h1>
      <p className="article__summary">{article.summary}</p>
      <ArticleMeta article={article} />
      <TagList tags={article.tags} />
      <ArticleImage src={article.image_url} alt={article.title} label={article.category} />
      {article.ai_generated && (
        <p className="disclosure">
          This article was researched and written by an AI agent using only the sources listed
          below. No human edited it.
        </p>
      )}
      <ArticleBody markdown={article.body} />
      <Sources sources={article.sources} />
    </article>
  );
}
