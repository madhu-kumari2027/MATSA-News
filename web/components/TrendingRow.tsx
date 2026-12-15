export function TrendingRow({ tags }: { tags: { tag: string; count: number }[] }) {
  if (tags.length === 0) return null;
  return (
    <section className="trending" aria-labelledby="trending-title">
      <h2 id="trending-title" className="label">
        Trending
      </h2>
      <ul>
        {tags.map(({ tag, count }) => (
          <li key={tag}>
            {tag} <span className="trending__count">{count}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
