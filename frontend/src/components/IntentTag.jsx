import React from "react";

export default function IntentTag({ intent, color, emoji }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "4px",
      background: color + "22",
      border: `1px solid ${color}55`,
      color: color,
      borderRadius: "6px",
      padding: "2px 10px",
      fontSize: "11px",
      fontWeight: 700,
      fontFamily: "'JetBrains Mono', monospace",
      textTransform: "uppercase",
      letterSpacing: "0.8px",
    }}>
      {emoji} {intent}
    </span>
  );
}
