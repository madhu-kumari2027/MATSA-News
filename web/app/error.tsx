"use client";

import { ErrorState } from "@/components/StatusMessage";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <ErrorState
      message="We could not reach the news server. It may be waking up, so try again shortly."
      onRetry={reset}
    />
  );
}
