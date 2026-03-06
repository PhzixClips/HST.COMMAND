import React, { useState } from "react";

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function askGemini() {
    if (!query.trim()) return;
    setLoading(true);
    setResponse("");
    try {
      const key = import.meta.env.VITE_GEMINI_KEY;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: query }] }],
          }),
        }
      );
      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response received.";
      setResponse(text);
    } catch (err) {
      setResponse("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <div className="card">
        <h3 style={{ marginBottom: "0.75rem", color: "#fff" }}>Ask Gemini</h3>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a question..."
          rows={3}
          style={{
            width: "100%",
            background: "#0a0a0a",
            border: "1px solid #333",
            borderRadius: 6,
            color: "#e0e0e0",
            padding: "0.75rem",
            fontSize: "0.875rem",
            resize: "vertical",
            marginBottom: "0.75rem",
          }}
        />
        <button className="btn" onClick={askGemini} disabled={loading}>
          {loading ? "Thinking..." : "Send"}
        </button>
        {response && (
          <pre
            style={{
              marginTop: "1rem",
              whiteSpace: "pre-wrap",
              color: "#ccc",
              lineHeight: 1.6,
              fontSize: "0.875rem",
            }}
          >
            {response}
          </pre>
        )}
      </div>
    </div>
  );
}
