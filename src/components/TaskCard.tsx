
// 
"use client";

import { useState } from "react";
import { Task, TaskStatus } from "@/types";

interface TaskCardProps {
  task: Task;
  onStatusUpdate: (taskId: string, newStatus: TaskStatus) => void;
}

const statusConfig = {
  TODO: { label: "Todo", emoji: "📋", bg: "#f8faff", border: "#e0e7ff", badge: "#eef2ff", badgeText: "#4338ca" },
  IN_PROGRESS: { label: "In Progress", emoji: "🔄", bg: "#fffbeb", border: "#fde68a", badge: "#fef3c7", badgeText: "#92400e" },
  DONE: { label: "Done", emoji: "✅", bg: "#f0fdf4", border: "#bbf7d0", badge: "#dcfce7", badgeText: "#166534" },
};

export default function TaskCard({ task, onStatusUpdate }: TaskCardProps) {
  const [updating, setUpdating] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    if (newStatus === task.status) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) onStatusUpdate(task.id, newStatus as TaskStatus);
    } catch {
      console.error("Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  const config = statusConfig[task.status];

  return (
    <div style={{
      background: config.bg,
      border: `1px solid ${config.border}`,
      borderRadius: "12px",
      padding: "16px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
      transition: "all 0.2s",
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
    }}
      onMouseOver={e => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(99,102,241,0.12)")}
      onMouseOut={e => (e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)")}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
        <span style={{ fontSize: "20px" }}>{config.emoji}</span>
        <div>
          <p style={{
            fontSize: "14px", fontWeight: 600, color: task.status === "DONE" ? "#9ca3af" : "#1e1b4b",
            textDecoration: task.status === "DONE" ? "line-through" : "none",
            margin: 0, lineHeight: 1.4
          }}>
            {task.title}
          </p>
          <span style={{
            display: "inline-block", marginTop: "4px",
            fontSize: "11px", fontWeight: 700,
            padding: "2px 8px", borderRadius: "20px",
            background: config.badge, color: config.badgeText,
            letterSpacing: "0.3px"
          }}>
            {config.label}
          </span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {updating && <span style={{ fontSize: "11px", color: "#6366f1", fontWeight: 600 }}>Saving...</span>}
        <select
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          disabled={updating}
          style={{
            fontSize: "12px", padding: "6px 10px",
            border: "1.5px solid #e0e7ff",
            borderRadius: "8px", background: "white",
            cursor: "pointer", outline: "none",
            fontFamily: "inherit", fontWeight: 600,
            color: "#4338ca"
          }}
        >
          <option value="TODO">📋 Todo</option>
          <option value="IN_PROGRESS">🔄 In Progress</option>
          <option value="DONE">✅ Done</option>
        </select>
      </div>
    </div>
  );
}