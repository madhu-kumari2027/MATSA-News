import Link from "next/link";
import { mockArticles } from "./data/mockArticles";

export default function Home() {
  return (
    <main style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px", fontFamily: "sans-serif" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #000", paddingBottom: "15px", marginBottom: "30px" }}>
        <h1 style={{ margin: 0 }}>AI Newsroom</h1>
        <Link href="/admin" style={{ padding: "8px 16px", background: "#000", color: "#fff", textDecoration: "none", borderRadius: "5px" }}>
          Admin Panel
        </Link>
      </header>

      <div>
        {mockArticles.map((article) => (
          <article key={article.id} style={{ borderBottom: "1px solid #ddd", padding: "20px 0" }}>
            <span style={{ fontSize: "12px", color: "#666", textTransform: "uppercase" }}>
              {article.category} • {article.published_at}
            </span>
            <h2 style={{ margin: "8px 0" }}>
              <Link href={`/article/${article.slug}`} style={{ color: "#111", textDecoration: "none" }}>
                {article.title}
              </Link>
            </h2>
            <p style={{ color: "#444", lineHeight: "1.5" }}>{article.summary}</p>
          </article>
        ))}
      </div>
    </main>
  );
}