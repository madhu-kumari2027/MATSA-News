import { ArticleCard } from "@/components/ArticleCard";
import { LeadStory } from "@/components/LeadStory";
import { TrendingRow } from "@/components/TrendingRow";
import { getArticles } from "@/lib/api";
import { trendingTags } from "@/lib/trending";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const all = await getArticles();
  const articles = category ? all.filter((article) => article.category === category) : all;
  const [lead, ...rest] = articles;

  return (
    <>
      <h1 className="visually-hidden">MATSA News, the latest technology stories</h1>
      {lead ? (
        <>
          <LeadStory article={lead} />
          <TrendingRow tags={trendingTags(all)} />
          {rest.length > 0 && (
            <section aria-labelledby="latest-title">
              <h2 id="latest-title" className="label">
                Latest
              </h2>
              <div className="grid">
                {rest.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <p className="empty">No stories here yet. The newsroom has not published any.</p>
      )}
    </>
  );
}
