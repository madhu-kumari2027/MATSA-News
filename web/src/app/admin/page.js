"use client";
import { useState } from "react";
import Link from "next/link";

export default function AdminPage() {
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic) return;
    setStatus(`Mock Request Sent: AI Agent will now research and publish "${topic}".`);
    setTopic("");
  };

  return (
    <main style={{ maxWidth: "600px", margin: "40px auto", padding: "0 20px", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ color: "#555", textDecoration: "none" }}>← View Public Site</Link>
      <h1 style={{ marginTop: "20px" }}>Editor Admin Panel</h1>
      <p style={{ color: "#666" }}>Enter a topic below for the AI Agent to research and publish.</p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
        <input
          type="text"
          placeholder="e.g., Future of Autonomous AI Agents in 2027"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          style={{ padding: "12px", fontSize: "16px", border: "1px solid #ccc", borderRadius: "6px" }}
        />
        <button type="submit" style={{ padding: "12px", fontSize: "16px", background: "#000", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
          Generate & Publish Article
        </button>
      </form>

      {status && (
        <div style={{ marginTop: "20px", padding: "15px", background: "#e6f4ea", color: "#137333", borderRadius: "6px" }}>
          {status}
        </div>
      )}
    </main>
  );
}