import json
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from profiler import profile_comments
from nlp_scorer import score_comments
from priority_engine import apply_priority_scores, adjust_weights, get_current_weights

app = FastAPI(title="Comment Prioritizer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Load mock data ──────────────────────────────────────────────────────────
DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "mock_comments.json")

def load_comments():
    with open(DATA_PATH, "r") as f:
        data = json.load(f)
    return data["comments"], data.get("video_title", "Demo Video")

def build_smart_comments():
    comments, _ = load_comments()
    comments = profile_comments(comments)
    comments = score_comments(comments)
    comments = apply_priority_scores(comments)
    return comments

# ── Models ──────────────────────────────────────────────────────────────────
class FeedbackPayload(BaseModel):
    comment_id: str
    signal: str  # "too_high" or "too_low"

# ── Routes ──────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "Comment Prioritizer API running"}


@app.get("/video")
def get_video_info():
    _, title = load_comments()
    return {"video_title": title}


# Classic mode — raw comments for both author and user
@app.get("/comments/classic")
def classic_comments():
    comments, _ = load_comments()
    # Sort by published_at (chronological, newest first)
    comments.sort(key=lambda c: c["published_at"], reverse=True)
    return {"mode": "classic", "comments": comments}


# Smart mode — full intelligence for author
@app.get("/comments/smart/author")
def smart_author_comments(intent: str = None, loyalty: str = None):
    comments = build_smart_comments()

    # Optional filters
    if intent and intent != "all":
        comments = [c for c in comments if c["intent"] == intent]
    if loyalty and loyalty != "all":
        comments = [c for c in comments if c["loyalty_tier"] == loyalty]

    return {
        "mode": "smart_author",
        "total": len(comments),
        "weights": get_current_weights(),
        "comments": comments,
    }


# Smart mode — limited view for users (intent tags only, no scores)
@app.get("/comments/smart/user")
def smart_user_comments():
    comments = build_smart_comments()

    # Strip sensitive fields from user view
    user_fields = [
        "comment_id", "author_id", "author_name", "comment_text",
        "like_count", "reply_count", "published_at",
        "intent", "intent_color", "intent_emoji",  # labels visible to user
    ]
    stripped = [{k: c[k] for k in user_fields if k in c} for c in comments]

    return {"mode": "smart_user", "total": len(stripped), "comments": stripped}


# Feedback endpoint — creator adjusts priority weights
@app.post("/feedback")
def submit_feedback(payload: FeedbackPayload):
    if payload.signal not in ("too_high", "too_low"):
        raise HTTPException(status_code=400, detail="signal must be 'too_high' or 'too_low'")
    updated_weights = adjust_weights({"signal": payload.signal, "comment_id": payload.comment_id})
    return {"message": "Feedback recorded", "updated_weights": updated_weights}


# Current weights — for dashboard display
@app.get("/weights")
def get_weights():
    return get_current_weights()
