import Link from "next/link";

export default function NotFound() {
  return (
    <div className="state">
      <h1 className="state__title">Story not found</h1>
      <p>
        <Link href="/">Back to the front page</Link>
      </p>
    </div>
  );
}
