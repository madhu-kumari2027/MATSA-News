"use client";

import { useState } from "react";

export function ArticleImage({ src, alt, label }: { src: string; alt: string; label: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="image image--empty" role="img" aria-label={alt}>
        <span>{label}</span>
      </div>
    );
  }
  return (
    <div className="image">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
