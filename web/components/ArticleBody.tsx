import ReactMarkdown from "react-markdown";

export function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <div className="prose">
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}
