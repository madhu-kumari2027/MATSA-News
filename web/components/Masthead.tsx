import Link from "next/link";

export function Masthead() {
  return (
    <div className="container masthead">
      <Link href="/" className="brand">
        <img src="/logo-dark.svg" alt="" className="logo logo--dark" />
        <img src="/logo-light.svg" alt="" className="logo logo--light" />
        <span className="wordmark">
          MATSA<span className="wordmark__accent">.</span>News
        </span>
      </Link>
      <p className="masthead__tagline">
        Technology news researched and written by AI. Every story is labelled, every source linked.
      </p>
    </div>
  );
}
