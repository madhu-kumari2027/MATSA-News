"use client";
import { useState, useEffect } from "react";
import Link from "next/link"
import { auth, googleProvider } from "../../lib/firebase";
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    setAuthError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setAuthError("Invalid email or password.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic) return;
    setStatus(`Mock Request Sent: AI Agent will now research and publish "${topic}".`);
    setTopic("");
  };

  if (loading) {
    return <p style={{ padding: "40px", fontFamily: "sans-serif" }}>Checking authentication...</p>;
  }

  if (!user) {
    return (
      <main style={{ maxWidth: "420px", margin: "60px auto", padding: "24px", fontFamily: "sans-serif", border: "1px solid #ddd", borderRadius: "8px" }}>
        <Link href="/" style={{ color: "#555", textDecoration: "none", fontSize: "14px" }}>← Back to Newsroom</Link>
        <h1 style={{ marginTop: "16px", fontSize: "24px" }}>Editor Login</h1>
        <p style={{ color: "#666", fontSize: "14px" }}>Sign in to access the MATSA News Admin Panel.</p>

        <button
          onClick={handleGoogleLogin}
          style={{ width: "100%", padding: "12px", marginTop: "16px", background: "#000", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "15px" }}
        >
          Sign in with Google
        </button>

        <div style={{ textAlign: "center", margin: "16px 0", color: "#888", fontSize: "13px" }}>OR</div>

        <form onSubmit={handleEmailLogin} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="email"
            placeholder="Editor Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "6px" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "6px" }}
          />
          <button
            type="submit"
            style={{ padding: "10px", background: "#333", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Login with Email
          </button>
        </form>

        {authError && (
          <p style={{ color: "red", marginTop: "12px", fontSize: "14px" }}>{authError}</p>
        )}
      </main>
    );
  }

  return (
    <main style={{ maxWidth: "600px", margin: "40px auto", padding: "0 20px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ color: "#555", textDecoration: "none" }}>← View Public Site</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "13px", color: "#555" }}>{user.email}</span>
          <button
            onClick={handleLogout}
            style={{ padding: "6px 12px", background: "#eee", border: "1px solid #ccc", borderRadius: "4px", cursor: "pointer", fontSize: "13px" }}
          >
            Logout
          </button>
        </div>
      </div>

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