import { Suspense } from "react";
import { Masthead } from "./Masthead";
import { SectionNav } from "./SectionNav";
import { UtilityBar } from "./UtilityBar";

export function SiteHeader() {
  return (
    <header>
      <UtilityBar />
      <Masthead />
      <Suspense fallback={<div className="section-nav" />}>
        <SectionNav />
      </Suspense>
    </header>
  );
}
