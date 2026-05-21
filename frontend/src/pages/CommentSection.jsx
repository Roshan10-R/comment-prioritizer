import React, { useEffect, useState } from "react";
import { useMode } from "../context/ModeContext";
import SmartToggle from "../components/SmartToggle";
import CommentCard from "../components/CommentCard";

const API = "http://localhost:8000";

export default function CommentSection() {
  const { mode } = useMode();
  const isSmart = mode === "smart";

  const [comments, setComments] = useState([]);
  const [videoTitle, setVideoTitle] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/video`).then(r => r.json()).then(d => setVideoTitle(d.video_title));
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = isSmart ? `${API}/comments/smart/user` : `${API}/comments/classic`;
    fetch(url).then(r => r.json()).then(d => {
      setComments(d.comments || []);
      setLoading(false);
    });
  }, [mode]);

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
            background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px",
          }}>💬</div>
          <div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "15px" }}>
              Comments
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#555" }}>
              VIEWER VIEW
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <a href="/" style={{ color: "#555", fontSize: "12px", fontFamily: "'Space Grotesk', sans-serif", textDecoration: "none" }}>
            → Author Dashboard
          </a>
          <SmartToggle />
        </div>
      </div>

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "28px 20px" }}>
        {/* Video context */}
        <div style={{
          background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px",
          padding: "16px 20px", marginBottom: "20px",
        }}>
          <div style={{ color: "#555", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", marginBottom: "4px" }}>VIDEO</div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "15px", color: "#e0e0e0" }}>
            {videoTitle}
          </div>
        </div>

        {/* Smart mode explanation banner */}
        {isSmart && (
          <div style={{
            background: "#0d1f2d",
            border: "1px solid #1e3a5f",
            borderRadius: "10px",
            padding: "12px 16px",
            marginBottom: "20px",
            display: "flex", alignItems: "center", gap: "10px",
          }}>
            <span style={{ fontSize: "18px" }}>✨</span>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", color: "#7dd3fc" }}>
              Smart Mode — comments are tagged with intent labels to help you navigate discussions faster.
            </div>
          </div>
        )}

        {/* Comment count */}
        <div style={{ color: "#444", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", marginBottom: "14px" }}>
          {loading ? "Loading..." : `${comments.length} comments · ${isSmart ? "labeled" : "default order"}`}
        </div>

        {/* Comments */}
        {loading ? (
          <div style={{ textAlign: "center", color: "#333", padding: "60px", fontFamily: "'Space Grotesk', sans-serif" }}>
            Loading comments...
          </div>
        ) : (
          comments.map((c, i) => (
            <CommentCard key={c.comment_id || i} comment={c} isAuthor={false} isSmart={isSmart} />
          ))
        )}
      </div>
    </div>
  );
}
