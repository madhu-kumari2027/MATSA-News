"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";

import { ApiError, deleteArticle, getArticles, updateArticle } from "@/lib/api";

import { CATEGORIES, type Article } from "@/types";

export function ArticleManager() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [editing, setEditing] = useState<Article | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadArticles = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getArticles();
      setArticles(data);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to load articles. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadArticles();
  }, [loadArticles]);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editing || saving) return;

    const formData = new FormData(event.currentTarget);

    const updatedArticle: Article = {
      ...editing,
      title: String(formData.get("title") ?? "").trim(),
      summary: String(formData.get("summary") ?? "").trim(),
      body: String(formData.get("body") ?? "").trim(),
      category: String(formData.get("category") ?? editing.category),
      tags: String(formData.get("tags") ?? "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      author: String(formData.get("author") ?? "").trim(),
      image_url: String(formData.get("image_url") ?? "").trim(),
      reading_minutes: Number(formData.get("reading_minutes")),
    };

    if (
      !updatedArticle.title ||
      !updatedArticle.summary ||
      !updatedArticle.body ||
      !updatedArticle.author ||
      !Number.isInteger(updatedArticle.reading_minutes) ||
      updatedArticle.reading_minutes < 1
    ) {
      setError("Please fill all required fields correctly.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await updateArticle(editing.slug, updatedArticle);

      setEditing(null);
      setMessage("Article updated successfully.");

      await loadArticles();
    } catch (err) {
      setError(
        err instanceof ApiError ? `Update failed: ${err.message}` : "Unable to update article.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(article: Article) {
    if (deleting) return;

    const confirmed = window.confirm(`Are you sure you want to delete "${article.title}"?`);

    if (!confirmed) return;

    setDeleting(article.id);
    setError("");
    setMessage("");

    try {
      await deleteArticle(article.slug);
      window.dispatchEvent(new Event("articles-updated"));

      if (editing?.id === article.id) {
        setEditing(null);
      }

      setMessage("Article deleted successfully.");
      setArticles((current) => current.filter((item) => item.id !== article.id));
    } catch (err) {
      setError(
        err instanceof ApiError ? `Delete failed: ${err.message}` : "Unable to delete article.",
      );
    } finally {
      setDeleting(null);
    }
  }

  return (
    <section className="article-manager">
      <div className="article-manager__head">
        <h2 className="label">Manage Published Articles</h2>

        <button
          type="button"
          className="button button--ghost"
          onClick={() => void loadArticles()}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}

      {message && (
        <p className="article-manager__message" role="status">
          {message}
        </p>
      )}

      {editing && (
        <form className="form article-editor" onSubmit={handleSave}>
          <h3>Edit Article</h3>

          <label>
            Title
            <input name="title" required defaultValue={editing.title} />
          </label>

          <label>
            Summary
            <textarea name="summary" rows={3} required defaultValue={editing.summary} />
          </label>

          <label>
            Article Body
            <textarea name="body" rows={12} required defaultValue={editing.body} />
          </label>

          <label>
            Category
            <select name="category" defaultValue={editing.category} required>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}

              {!CATEGORIES.includes(editing.category as (typeof CATEGORIES)[number]) && (
                <option value={editing.category}>{editing.category}</option>
              )}
            </select>
          </label>

          <label>
            Tags (comma separated)
            <input name="tags" defaultValue={editing.tags.join(", ")} />
          </label>

          <label>
            Author
            <input name="author" required defaultValue={editing.author} />
          </label>

          <label>
            Image URL
            <input name="image_url" defaultValue={editing.image_url} />
          </label>

          <label>
            Reading Time (minutes)
            <input
              name="reading_minutes"
              type="number"
              min={1}
              step={1}
              required
              defaultValue={editing.reading_minutes}
            />
          </label>

          <div className="article-manager__actions">
            <button className="button" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              className="button button--ghost"
              type="button"
              disabled={saving}
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="meta">Loading articles...</p>
      ) : articles.length === 0 ? (
        <p className="empty">No published articles found.</p>
      ) : (
        <ul className="article-manager__list">
          {articles.map((article) => (
            <li key={article.id}>
              <div className="article-manager__info">
                <strong>{article.title}</strong>
                <p className="meta">
                  {article.category} · {article.author}
                </p>
              </div>

              <div className="article-manager__actions">
                <button
                  type="button"
                  className="button button--ghost"
                  disabled={saving || deleting !== null}
                  onClick={() => {
                    setEditing(article);
                    setError("");
                    setMessage("");
                  }}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="button button--danger"
                  disabled={saving || deleting !== null}
                  onClick={() => void handleDelete(article)}
                >
                  {deleting === article.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
