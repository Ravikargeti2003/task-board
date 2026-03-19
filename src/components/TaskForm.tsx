

//c1
"use client";

import { useState } from "react";
import { Task } from "@/types";

interface TaskFormProps {
  onTaskCreated: (task: Task) => void;
}

export default function TaskForm({ onTaskCreated }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("TODO");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), status }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed to create task"); return; }
      onTaskCreated(data.task);
      setTitle("");
      setStatus("TODO");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: "white",
      borderRadius: "16px",
      padding: "24px",
      marginBottom: "28px",
      border: "1px solid rgba(99,102,241,0.15)",
      boxShadow: "0 4px 24px rgba(99,102,241,0.08)"
    }}>
      <h2 style={{ fontSize: "14px", fontWeight: 700, color: "#6366f1", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>
        + New Task
      </h2>
      {error && (
        <div style={{ marginBottom: "12px", padding: "10px 14px", background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", fontSize: "13px", borderRadius: "8px" }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          style={{
            flex: 1, minWidth: "200px",
            padding: "10px 16px",
            border: "2px solid #e0e7ff",
            borderRadius: "10px",
            fontSize: "14px",
            outline: "none",
            transition: "border 0.2s",
            fontFamily: "inherit"
          }}
          onFocus={e => (e.target.style.borderColor = "#6366f1")}
          onBlur={e => (e.target.style.borderColor = "#e0e7ff")}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{
            padding: "10px 16px",
            border: "2px solid #e0e7ff",
            borderRadius: "10px",
            fontSize: "14px",
            background: "white",
            cursor: "pointer",
            outline: "none",
            fontFamily: "inherit",
            color: "#374151"
          }}
        >
          <option value="TODO">📋 Todo</option>
          <option value="IN_PROGRESS">🔄 In Progress</option>
          <option value="DONE">✅ Done</option>
        </select>
        <button
          type="submit"
          disabled={loading || !title.trim()}
          style={{
            padding: "10px 24px",
            background: loading ? "#a5b4fc" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            boxShadow: "0 4px 12px rgba(99,102,241,0.3)",
            fontFamily: "inherit"
          }}
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </form>
    </div>
  );
}