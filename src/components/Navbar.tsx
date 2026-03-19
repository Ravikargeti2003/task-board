
//above fine check1
"use client";

import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav style={{
      background: "rgba(255,255,255,0.8)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(99,102,241,0.1)",
      padding: "0 24px",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: "32px", height: "32px",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          borderRadius: "8px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "16px"
        }}>✓</div>
        <span style={{ fontWeight: 700, fontSize: "18px", color: "#1e1b4b", letterSpacing: "-0.5px" }}>
          TaskBoard
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          background: "linear-gradient(135deg, #eef2ff, #f5f3ff)",
          padding: "6px 14px", borderRadius: "20px",
          border: "1px solid rgba(99,102,241,0.2)"
        }}>
          <div style={{
            width: "24px", height: "24px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontSize: "11px", fontWeight: 700
          }}>
            {session?.user?.name?.[0]?.toUpperCase()}
          </div>
          <span style={{ fontSize: "13px", fontWeight: 600, color: "#4338ca" }}>
            {session?.user?.name}
          </span>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          style={{
            fontSize: "13px", color: "#6366f1", fontWeight: 600,
            background: "none", border: "1px solid rgba(99,102,241,0.3)",
            padding: "6px 14px", borderRadius: "8px", cursor: "pointer",
            transition: "all 0.2s"
          }}
          onMouseOver={e => {
            (e.target as HTMLElement).style.background = "#6366f1";
            (e.target as HTMLElement).style.color = "white";
          }}
          onMouseOut={e => {
            (e.target as HTMLElement).style.background = "none";
            (e.target as HTMLElement).style.color = "#6366f1";
          }}
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}