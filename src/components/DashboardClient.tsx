
// above fine check1

"use client";

import { useState } from "react";
import { Task, TaskStatus } from "@/types";
import Navbar from "@/components/Navbar";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";

interface DashboardClientProps {
  initialTasks: Task[];
  userName: string;
}

export default function DashboardClient({ initialTasks, userName }: DashboardClientProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleTaskCreated = (newTask: Task) => setTasks((prev) => [newTask, ...prev]);
  const handleStatusUpdate = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)));
  };

  const todoTasks = tasks.filter((t) => t.status === "TODO");
  const inProgressTasks = tasks.filter((t) => t.status === "IN_PROGRESS");
  const doneTasks = tasks.filter((t) => t.status === "DONE");
  const completionRate = tasks.length > 0 ? Math.round((doneTasks.length / tasks.length) * 100) : 0;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 50%, #ede9fe 100%)" }}>
      <Navbar />
      <main style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#1e1b4b", margin: 0, letterSpacing: "-1px" }}>
            Hello, {userName} 👋
          </h2>
          <p style={{ color: "#6366f1", marginTop: "6px", fontSize: "15px", fontWeight: 500 }}>
            {tasks.length === 0 ? "No tasks yet — add your first one below!" : `${tasks.length} tasks · ${doneTasks.length} completed · ${completionRate}% done`}
          </p>

          {/* Progress bar */}
          {tasks.length > 0 && (
            <div style={{ marginTop: "12px" }}>
              <div style={{ height: "6px", background: "#e0e7ff", borderRadius: "10px", overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  width: `${completionRate}%`,
                  background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                  borderRadius: "10px",
                  transition: "width 0.5s ease"
                }} />
              </div>
            </div>
          )}
        </div>

        {/* Stats Row */}
        {tasks.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
            {[
              { label: "Todo", count: todoTasks.length, color: "#6366f1", bg: "white", emoji: "📋" },
              { label: "In Progress", count: inProgressTasks.length, color: "#d97706", bg: "white", emoji: "🔄" },
              { label: "Completed", count: doneTasks.length, color: "#16a34a", bg: "white", emoji: "✅" },
            ].map((stat) => (
              <div key={stat.label} style={{
                background: stat.bg,
                borderRadius: "14px",
                padding: "16px 20px",
                border: "1px solid rgba(99,102,241,0.12)",
                boxShadow: "0 2px 12px rgba(99,102,241,0.06)",
                display: "flex", alignItems: "center", gap: "12px"
              }}>
                <span style={{ fontSize: "24px" }}>{stat.emoji}</span>
                <div>
                  <p style={{ fontSize: "22px", fontWeight: 800, color: stat.color, margin: 0, lineHeight: 1 }}>{stat.count}</p>
                  <p style={{ fontSize: "12px", color: "#9ca3af", margin: "2px 0 0", fontWeight: 600 }}>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <TaskForm onTaskCreated={handleTaskCreated} />

        {tasks.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#a5b4fc" }}>
            <p style={{ fontSize: "48px", marginBottom: "12px" }}>✨</p>
            <p style={{ fontSize: "16px", fontWeight: 600, color: "#6366f1" }}>Your task board is empty</p>
            <p style={{ fontSize: "14px", color: "#a5b4fc", marginTop: "4px" }}>Add your first task above to get started!</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {inProgressTasks.length > 0 && (
              <section>
                <h3 style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.5px", color: "#d97706", marginBottom: "12px", textTransform: "uppercase" }}>
                  🔄 In Progress ({inProgressTasks.length})
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {inProgressTasks.map((task) => <TaskCard key={task.id} task={task} onStatusUpdate={handleStatusUpdate} />)}
                </div>
              </section>
            )}
            {todoTasks.length > 0 && (
              <section>
                <h3 style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.5px", color: "#6366f1", marginBottom: "12px", textTransform: "uppercase" }}>
                  📋 Todo ({todoTasks.length})
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {todoTasks.map((task) => <TaskCard key={task.id} task={task} onStatusUpdate={handleStatusUpdate} />)}
                </div>
              </section>
            )}
            {doneTasks.length > 0 && (
              <section>
                <h3 style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.5px", color: "#16a34a", marginBottom: "12px", textTransform: "uppercase" }}>
                  ✅ Done ({doneTasks.length})
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {doneTasks.map((task) => <TaskCard key={task.id} task={task} onStatusUpdate={handleStatusUpdate} />)}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}