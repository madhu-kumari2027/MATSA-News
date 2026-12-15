export const CATEGORIES = [
  "A.I.",
  "Software",
  "Hardware",
  "Security",
  "Startups",
] as const;

export interface Source {
  title: string;
  url: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  category: string;
  tags: string[];
  author: string;
  ai_generated: boolean;
  image_url: string;
  reading_minutes: number;
  published_at: string;
  sources: Source[];
}

export type RunState = "queued" | "researching" | "drafting" | "publishing" | "done" | "failed";

export interface RunRequest {
  topic: string;
  category: string;
  angle: string;
}

export interface AgentRun {
  run_id: string;
  topic: string;
  category: string;
  angle: string;
  status: RunState;
  step: string | null;
  article_slug: string | null;
  error: string | null;
  created_at: string;
}
