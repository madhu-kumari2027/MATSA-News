"use client";

import { FormEvent, useState } from "react";
import { ApiError, startRun } from "@/lib/api";
import { CATEGORIES } from "@/types";

type AdminFormProps = { disabled: boolean; onStarted: (id: string) => void };

export function AdminForm({ disabled, onStarted }: AdminFormProps) {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setError("");
    setSubmitting(true);
    try {
      const { run_id } = await startRun({
        topic: String(data.get("topic")),
        category: String(data.get("category")),
        angle: String(data.get("angle")),
      });
      form.reset();
      onStarted(run_id);
    } catch (caught) {
      setError(
        caught instanceof ApiError && caught.status === 403
          ? "This account is not allowed to run the newsroom."
          : "Could not start the run. The backend may be waking up, try again shortly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Topic
        <input
          name="topic"
          required
          minLength={3}
          maxLength={200}
          placeholder="What should the story be about?"
        />
      </label>
      <label>
        Category
        <select name="category" required defaultValue={CATEGORIES[0]}>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label>
        Angle
        <textarea
          name="angle"
          rows={3}
          maxLength={1000}
          placeholder="Optional: what should it focus on?"
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button className="button" type="submit" disabled={disabled || submitting}>
        {submitting ? "Starting…" : "Write the article"}
      </button>
    </form>
  );
}
