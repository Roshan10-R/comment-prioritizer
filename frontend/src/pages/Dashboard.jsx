import React, { useEffect, useState } from "react";
import { useMode } from "../context/ModeContext";
import SmartToggle from "../components/SmartToggle";
import CommentCard from "../components/CommentCard";

const API = "http://localhost:8000";

const INTENTS = ["all", "question", "criticism", "suggestion", "appreciation", "irrelevant"];
const LOYALTIES = ["all", "Super Fan", "Loyal Viewer", "Returning Viewer", "Occasional Visitor", "New Viewer"];

export default function Dashboard() {
  const { mode } = useMode();
  const isSmart = mode === "smart";

  const [comments, setComments] = useState([]);
  const [videoTitle, setVideoTitle] = useState("");
  const [weights, setWeights] = useState(null);
  const [intentFilter, setIntentFilter] = useState("all");
  const [loyaltyFilter, setLoyaltyFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/video`).then(r => r.json()).then(d => setVideoTitle(d.video_title));
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = isSmart
      ? `${API}/comments/smart/author?intent=${intentFilter}&loyalty=${encodeURIComponent(loyaltyFilter)}`
      : `${API}/comments/classic`;

    fetch(url).then(r => r.json()).then(d => {
      setComments(d.comments || []);
      if (d.weights) setWeights(d.weights);
      setLoading(false);
    });
  }, [mode, intentFilter, loyaltyFilter]);

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>
      {/* Top bar */}
      <div style={{
        background: "#111",
        borderBottom: "1px solid #1e1e1e",
        padding: "14px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px",
          }}>⚡</div>
          <div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "15px" }}>
              Comment Prioritizer
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#555" }}>
              AUTHOR DASHBOARD
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <a href="/comments" style={{ color: "#555", fontSize: "12px", fontFamily: "'Space Grotesk', sans-serif", textDecoration: "none" }}>
            → User View
          </a>
          <SmartToggle />
        </div>
      </div>

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "28px 20px" }}>
        {/* Video title */}
        <div style={{
          background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px",
          padding: "16px 20px", marginBottom: "20px",
        }}>
          <div style={{ color: "#555", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", marginBottom: "4px" }}>
            ANALYZING VIDEO
          </div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "15px", color: "#e0e0e0" }}>
            {videoTitle}
          </div>
        </div>

        {/* Weights panel — smart mode only */}
        {isSmart && weights && (
          <div style={{
            background: "#111", border: "1px solid #2a2a2a", borderRadius: "12px",
            padding: "14px 20px", marginBottom: "20px",
            display: "flex", gap: "24px", flexWrap: "wrap",
          }}>
            <div style={{ color: "#555", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", width: "100%", marginBottom: "4px" }}>
              PRIORITY WEIGHTS (adjust via feedback)
            </div>
            {Object.entries(weights).map(([k, v]) => (
              <div key={k} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px" }}>
                <span style={{ color: "#555" }}>{k}: </span>
                <span style={{ color: "#a5f3fc" }}>{(v * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        )}

        {/* Filters — smart mode only */}
        {isSmart && (
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
            <div>
              <div style={{ color: "#555", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", marginBottom: "6px" }}>INTENT</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {INTENTS.map(i => (
                  <button key={i} onClick={() => setIntentFilter(i)} style={{
                    background: intentFilter === i ? "#6366f1" : "#1a1a1a",
                    border: `1px solid ${intentFilter === i ? "#6366f1" : "#2a2a2a"}`,
                    color: intentFilter === i ? "#fff" : "#666",
                    borderRadius: "6px", padding: "4px 12px",
                    fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px",
                    cursor: "pointer", transition: "all 0.2s",
                  }}>{i}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ color: "#555", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", marginBottom: "6px" }}>LOYALTY</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {LOYALTIES.map(l => (
                  <button key={l} onClick={() => setLoyaltyFilter(l)} style={{
                    background: loyaltyFilter === l ? "#8b5cf6" : "#1a1a1a",
                    border: `1px solid ${loyaltyFilter === l ? "#8b5cf6" : "#2a2a2a"}`,
                    color: loyaltyFilter === l ? "#fff" : "#666",
                    borderRadius: "6px", padding: "4px 12px",
                    fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px",
                    cursor: "pointer", transition: "all 0.2s",
                  }}>{l}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Comment count */}
        <div style={{ color: "#444", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", marginBottom: "14px" }}>
          {loading ? "Loading..." : `${comments.length} comments · ${isSmart ? "priority ranked" : "chronological"}`}
        </div>

        {/* Comments */}
        {loading ? (
          <div style={{ textAlign: "center", color: "#333", padding: "60px", fontFamily: "'Space Grotesk', sans-serif" }}>
            Analyzing comments...
          </div>
        ) : comments.length === 0 ? (
          <div style={{ textAlign: "center", color: "#333", padding: "60px", fontFamily: "'Space Grotesk', sans-serif" }}>
            No comments match this filter.
          </div>
        ) : (
          comments.map(c => (
            <CommentCard key={c.comment_id} comment={c} isAuthor={true} isSmart={isSmart} />
          ))
        )}
      </div>
    </div>
  );
}
