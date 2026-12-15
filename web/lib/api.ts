import type { AgentRun, Article, RunRequest } from "@/types";
import { getIdToken } from "./auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const TIMEOUT_MS = 65_000;

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init: RequestInit = {}, admin = false): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");
  if (admin) headers.set("Authorization", `Bearer ${await getIdToken()}`);

  const response = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    const message = typeof detail?.detail === "string" ? detail.detail : response.statusText;
    throw new ApiError(response.status, message);
  }

  return response.json() as Promise<T>;
}

export function getArticles(): Promise<Article[]> {
  return request<Article[]>("/articles");
}

export async function getArticle(slug: string): Promise<Article | null> {
  try {
    return await request<Article>(`/articles/${encodeURIComponent(slug)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export function updateArticle(slug: string, article: Article): Promise<Article> {
  return request<Article>(
    `/articles/${encodeURIComponent(slug)}`,
    { method: "PUT", body: JSON.stringify(article) },
    true,
  );
}

export function deleteArticle(slug: string): Promise<{ message: string }> {
  return request<{ message: string }>(
    `/articles/${encodeURIComponent(slug)}`,
    { method: "DELETE" },
    true,
  );
}

export function startRun(body: RunRequest): Promise<{ run_id: string }> {
  return request("/agent/runs", { method: "POST", body: JSON.stringify(body) }, true);
}

export function listRuns(): Promise<AgentRun[]> {
  return request<AgentRun[]>("/agent/runs", {}, true);
}

export function getRun(runId: string): Promise<AgentRun> {
  return request<AgentRun>(`/agent/runs/${encodeURIComponent(runId)}`, {}, true);
}
