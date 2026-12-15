"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { formatDateTime } from "@/lib/format";
import { getArticles } from "@/lib/api";
import type { AgentRun } from "@/types";

export function RunList({ runs }: { runs: AgentRun[] }) {
  const [publishedSlugs, setPublishedSlugs] = useState<Set<string>>(new Set());

  const refreshArticles = useCallback(async () => {
    try {
      const articles = await getArticles();
      setPublishedSlugs(new Set(articles.map((article) => article.slug)));
    } catch {
      setPublishedSlugs(new Set());
    }
  }, []);

  useEffect(() => {
    void refreshArticles();

    window.addEventListener("articles-updated", refreshArticles);

    return () => {
      window.removeEventListener("articles-updated", refreshArticles);
    };
  }, [refreshArticles]);

  if (runs.length === 0) {
    return <p className="meta">No runs yet.</p>;
  }

  return (
    <ul className="runs">
      {runs.map((run) => (
        <li key={run.run_id}>
          <div>
            <strong>{run.topic}</strong>
            <p className="meta">
              {run.category} · {formatDateTime(run.created_at)}
            </p>
          </div>

          <div className="runs__outcome">
            <span className="pill" data-status={run.status}>
              {run.status.charAt(0).toUpperCase() + run.status.slice(1)}
            </span>

            {run.article_slug && publishedSlugs.has(run.article_slug) && (
              <Link href={`/articles/${run.article_slug}`}>View</Link>
            )}

            {run.error && <p className="meta">{run.error}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
