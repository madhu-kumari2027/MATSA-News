import { Suspense } from "react";
import Link from "next/link";
import { mockArticles } from "../../data/mockArticles";

async function ArticleContent({ paramsPromise }) {
  const { slug } = await paramsPromise;
  const article = mockArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
        Article not found. <Link href="/">Go back</Link>
      </div>
    );
  }

  return (
    <main style={{ maxWidth: "700px", margin: "40px auto", padding: "0 20px", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ color: "#555", textDecoration: "none" }}>← Back to News</Link>
      <p style={{ color: "#666", fontSize: "14px", marginTop: "20px" }}>
        {article.category} • {article.published_at}
      </p>
      <h1 style={{ fontSize: "32px", margin: "10px 0 20px" }}>{article.title}</h1>
      <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#222" }}>{article.content}</p>
    </main>
  );
}

export default function ArticlePage({ params }) {
  return (
    <Suspense fallback={<div style={{ padding: "40px", fontFamily: "sans-serif" }}>Loading article...</div>}>
      <ArticleContent paramsPromise={params} />
    </Suspense>
  );
}