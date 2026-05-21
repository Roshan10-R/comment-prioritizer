import React from "react";

export default function LoyaltyBadge({ tier, color, emoji }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "4px",
      background: color + "18",
      border: `1px solid ${color}44`,
      color: color,
      borderRadius: "6px",
      padding: "2px 10px",
      fontSize: "11px",
      fontWeight: 600,
      fontFamily: "'Space Grotesk', sans-serif",
    }}>
      {emoji} {tier}
    </span>
  );
}
