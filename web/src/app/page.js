import Link from "next/link";
import { mockArticles } from "./data/mockArticles";

export default function Home() {
  const [leadStory, ...otherStories] = mockArticles;

  return (
    <main style={{ maxWidth: "900px", margin: "30px auto", padding: "0 20px", fontFamily: "Georgia, serif" }}>
      {/* Masthead */}
      <header style={{ borderBottom: "3px solid #111", paddingBottom: "16px", marginBottom: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "13px", color: "#555", fontFamily: "sans-serif" }}>December 2026 • Automated Edition</span>
          <Link href="/admin" style={{ padding: "8px 14px", background: "#111", color: "#fff", textDecoration: "none", borderRadius: "4px", fontSize: "13px", fontFamily: "sans-serif" }}>
            Admin Panel
          </Link>
        </div>
        <h1 style={{ fontSize: "42px", margin: "10px 0 4px", textAlign: "center", letterSpacing: "-1px" }}>MATSA NEWS</h1>
        {/* Navigation */}
        <nav style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "12px", paddingTop: "10px", borderTop: "1px solid #ddd", fontFamily: "sans-serif", fontSize: "14px", fontWeight: "600" }}>
          <Link href="/" style={{ color: "#111", textDecoration: "none" }}>Top Stories</Link>
          <Link href="/" style={{ color: "#555", textDecoration: "none" }}>AI Agents</Link>
          <Link href="/" style={{ color: "#555", textDecoration: "none" }}>Tech Policy</Link>
          <Link href="/admin" style={{ color: "#555", textDecoration: "none" }}>Newsroom Desk</Link>
        </nav>
      </header>

      {/* Lead Story */}
      {leadStory && (
        <section style={{ borderBottom: "2px solid #ddd", paddingBottom: "24px", marginBottom: "24px" }}>
          <span style={{ fontSize: "12px", color: "#b91c1c", fontWeight: "bold", textTransform: "uppercase", fontFamily: "sans-serif" }}>
            Lead Story • {leadStory.category} • {leadStory.published_at}
          </span>
          <h2 style={{ fontSize: "30px", margin: "8px 0 12px" }}>
            <Link href={`/article/${leadStory.slug}`} style={{ color: "#111", textDecoration: "none" }}>
              {leadStory.title}
            </Link>
          </h2>
          <p style={{ color: "#333", fontSize: "17px", lineHeight: "1.6", fontFamily: "sans-serif" }}>{leadStory.summary}</p>
        </section>
      )}

      {/* Other Stories */}
      <section>
        {otherStories.map((article) => (
          <article key={article.id} style={{ borderBottom: "1px solid #eee", padding: "18px 0" }}>
            <span style={{ fontSize: "12px", color: "#666", textTransform: "uppercase", fontFamily: "sans-serif" }}>
              {article.category} • {article.published_at}
            </span>
            <h3 style={{ margin: "6px 0", fontSize: "22px" }}>
              <Link href={`/article/${article.slug}`} style={{ color: "#111", textDecoration: "none" }}>
                {article.title}
              </Link>
            </h3>
            <p style={{ color: "#444", lineHeight: "1.5", fontFamily: "sans-serif" }}>{article.summary}</p>
          </article>
        ))}
      </section>
    </main>
  );
}