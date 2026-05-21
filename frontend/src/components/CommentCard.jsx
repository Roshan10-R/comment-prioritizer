import React, { useState } from "react";
import IntentTag from "./IntentTag";
import LoyaltyBadge from "./LoyaltyBadge";

const API = "http://localhost:8000";

export default function CommentCard({ comment, isAuthor, isSmart }) {
  const [feedback, setFeedback] = useState(null);

  const handleFeedback = async (signal) => {
    await fetch(`${API}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment_id: comment.comment_id, signal }),
    });
    setFeedback(signal);
  };

  const timeAgo = (iso) => {
    const diff = Date.now() - new Date(iso).getTime();
    const h = Math.floor(diff / 3600000);
    if (h < 1) return "just now";
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  };

  return (
    <div style={{
      background: "#141414",
      border: "1px solid #2a2a2a",
      borderRadius: "12px",
      padding: "16px 20px",
      marginBottom: "10px",
      transition: "border-color 0.2s ease",
      position: "relative",
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = "#3a3a3a"}
    onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {/* Avatar */}
          <div style={{
            width: "34px", height: "34px", borderRadius: "50%",
            background: `hsl(${comment.author_name.charCodeAt(0) * 7 % 360}, 60%, 40%)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 700, fontSize: "13px",
            fontFamily: "'Space Grotesk', sans-serif", flexShrink: 0,
          }}>
            {comment.author_name[0]}
          </div>
          <div>
            <div style={{ color: "#e0e0e0", fontWeight: 600, fontSize: "14px", fontFamily: "'Space Grotesk', sans-serif" }}>
              {comment.author_name}
            </div>
            <div style={{ color: "#555", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>
              {timeAgo(comment.published_at)}
            </div>
          </div>
          {/* Badges */}
          {isSmart && (
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              <IntentTag intent={comment.intent} color={comment.intent_color} emoji={comment.intent_emoji} />
              {isAuthor && comment.loyalty_tier && (
                <LoyaltyBadge tier={comment.loyalty_tier} color={comment.loyalty_badge_color} emoji={comment.loyalty_badge_emoji} />
              )}
            </div>
          )}
        </div>

        {/* Priority score — author smart mode only */}
        {isSmart && isAuthor && (
          <div style={{
            background: "#1e1e1e",
            border: "1px solid #333",
            borderRadius: "8px",
            padding: "4px 12px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "13px",
            color: comment.priority_score >= 7 ? "#a5f3fc" : comment.priority_score >= 5 ? "#fbbf24" : "#888",
            fontWeight: 600,
          }}>
            ★ {comment.priority_score}
          </div>
        )}
      </div>

      {/* Comment text */}
      <p style={{
        color: "#ccc",
        fontSize: "14px",
        lineHeight: "1.6",
        fontFamily: "'Space Grotesk', sans-serif",
        margin: "0 0 12px 0",
      }}>
        {comment.comment_text}
      </p>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", gap: "14px", color: "#555", fontSize: "12px", fontFamily: "'Space Grotesk', sans-serif" }}>
          <span>👍 {comment.like_count}</span>
          <span>💬 {comment.reply_count}</span>
        </div>

        {/* Feedback buttons — author smart mode only */}
        {isSmart && isAuthor && (
          <div style={{ display: "flex", gap: "6px" }}>
            {feedback ? (
              <span style={{ color: "#555", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>
                {feedback === "too_high" ? "↓ adjusted" : "↑ adjusted"}
              </span>
            ) : (
              <>
                <button onClick={() => handleFeedback("too_high")} style={feedbackBtnStyle("#F44336")}>Too High</button>
                <button onClick={() => handleFeedback("too_low")} style={feedbackBtnStyle("#4CAF50")}>Too Low</button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const feedbackBtnStyle = (color) => ({
  background: "transparent",
  border: `1px solid ${color}44`,
  color: color,
  borderRadius: "6px",
  padding: "3px 10px",
  fontSize: "11px",
  fontFamily: "'JetBrains Mono', monospace",
  cursor: "pointer",
  transition: "background 0.2s",
});
