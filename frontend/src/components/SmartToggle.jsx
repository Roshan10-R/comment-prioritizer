import React from "react";
import { useMode } from "../context/ModeContext";

export default function SmartToggle() {
  const { mode, toggleMode } = useMode();
  const isSmart = mode === "smart";

  return (
    <button onClick={toggleMode} style={{
      display: "flex", alignItems: "center", gap: "8px",
      background: isSmart ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "#2a2a2a",
      border: isSmart ? "1px solid #6366f1" : "1px solid #444",
      borderRadius: "50px",
      padding: "8px 16px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      color: "#fff",
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: "13px",
      fontWeight: 600,
      letterSpacing: "0.5px",
    }}>
      <span style={{
        width: "8px", height: "8px", borderRadius: "50%",
        background: isSmart ? "#a5f3fc" : "#666",
        boxShadow: isSmart ? "0 0 8px #a5f3fc" : "none",
        transition: "all 0.3s ease",
      }} />
      {isSmart ? "SMART MODE" : "CLASSIC MODE"}
    </button>
  );
}
