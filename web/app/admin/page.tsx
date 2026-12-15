"use client";

import { ArticleManager } from "@/components/ArticleManager";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AdminForm } from "@/components/AdminForm";
import { RunList } from "@/components/RunList";
import { RunStatus } from "@/components/RunStatus";
import { LoadingState } from "@/components/StatusMessage";
import { listRuns } from "@/lib/api";
import { onAuthChange, signOut } from "@/lib/auth";
import type { AgentRun } from "@/types";

export default function AdminPage() {
  const router = useRouter();
  const [signedIn, setSignedIn] = useState(false);
  const [activeRun, setActiveRun] = useState<string | null>(null);
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [runsError, setRunsError] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(
    () =>
      onAuthChange((user) => {
        if (user) setSignedIn(true);
        else router.replace("/login");
      }),
    [router],
  );

  const refreshRuns = useCallback(async () => {
    try {
      setRuns(await listRuns());
      setRunsError("");
    } catch {
      setRunsError("Could not load recent runs. You may not be the editor, or the backend sleeps.");
    }
  }, []);

  useEffect(() => {
    if (signedIn) refreshRuns();
  }, [signedIn, refreshRuns]);

  const handleFinish = useCallback(() => {
    setFinished(true);
    refreshRuns();
  }, [refreshRuns]);

  function handleStarted(runId: string) {
    setFinished(false);
    setActiveRun(runId);
    refreshRuns();
  }

  if (!signedIn) return <LoadingState message="Checking your sign in…" />;

  return (
    <section className="admin">
      <div className="admin__head">
        <h1 className="page-title">Newsroom</h1>
        <button type="button" className="button button--ghost" onClick={() => signOut()}>
          Sign out
        </button>
      </div>
      <AdminForm disabled={Boolean(activeRun) && !finished} onStarted={handleStarted} />
      {activeRun && <RunStatus key={activeRun} runId={activeRun} onFinish={handleFinish} />}
      <h2 className="label">Recent runs</h2>
      {runsError && <p className="form-error">{runsError}</p>}
      <RunList runs={runs} />
      <ArticleManager />
    </section>
  );
}
