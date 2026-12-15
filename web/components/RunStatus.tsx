"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getRun } from "@/lib/api";
import type { AgentRun, RunState } from "@/types";

const STEPS: { key: RunState; label: string }[] = [
  { key: "queued", label: "Queued" },
  { key: "researching", label: "Researching" },
  { key: "drafting", label: "Drafting" },
  { key: "publishing", label: "Publishing" },
];
const POLL_MS = 2000;

export function RunStatus({ runId, onFinish }: { runId: string; onFinish: () => void }) {
  const [run, setRun] = useState<AgentRun | null>(null);
  const [pollError, setPollError] = useState("");

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    async function poll() {
      try {
        const latest = await getRun(runId);
        if (stopped) return;
        setRun(latest);
        setPollError("");
        if (latest.status === "done" || latest.status === "failed") {
          onFinish();
          return;
        }
      } catch {
        if (stopped) return;
        setPollError("Cannot reach the backend yet. Still trying…");
      }
      timer = setTimeout(poll, POLL_MS);
    }

    poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [runId, onFinish]);

  const currentIndex = STEPS.findIndex((step) => step.key === run?.status);

  return (
    <section className="run-status" aria-live="polite" aria-labelledby="run-status-title">
      <h2 id="run-status-title" className="label">
        Current run
      </h2>
      <ol className="steps">
        {STEPS.map((step, index) => {
          const state =
            run?.status === "done" || index < currentIndex
              ? "done"
              : index === currentIndex
                ? "active"
                : "todo";
          return (
            <li key={step.key} data-state={state}>
              {step.label}
            </li>
          );
        })}
      </ol>
      {run?.step && <p className="meta">{run.step}</p>}
      {pollError && <p className="meta">{pollError}</p>}
      {run?.status === "done" && run.article_slug && (
        <p>
          Published: <Link href={`/articles/${run.article_slug}`}>Read the article →</Link>
        </p>
      )}
      {run?.status === "failed" && <p className="form-error">Run failed: {run.error}</p>}
    </section>
  );
}
