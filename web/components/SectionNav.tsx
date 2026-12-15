"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/types";

export function SectionNav() {
  const pathname = usePathname();
  const active = useSearchParams().get("category");

  if (pathname === "/login" || pathname === "/admin") {
    return null;
  }
  return (
    <nav className="container section-nav" aria-label="Sections">
      <ul>
        {CATEGORIES.map((category) => (
          <li key={category}>
            <Link
              href={`/?category=${encodeURIComponent(category)}`}
              aria-current={active === category ? "page" : undefined}
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
