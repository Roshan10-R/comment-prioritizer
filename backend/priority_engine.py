"""
Priority Score Formula:
    Priority = (loyalty_score × 0.40) +
               (depth_score   × 0.30) +
               (intent_score  × 0.20) +
               (engagement    × 0.10)

Weights are adjustable via creator feedback loop.
"""

DEFAULT_WEIGHTS = {
    "loyalty": 0.40,
    "depth": 0.30,
    "intent": 0.20,
    "engagement": 0.10,
}

# In-memory weight store (simulates RLHF feedback loop)
_current_weights = DEFAULT_WEIGHTS.copy()


def compute_engagement_score(like_count: int, reply_count: int) -> float:
    """Normalize engagement signals to 0-1."""
    like_score = min(like_count / 50, 1.0)
    reply_score = min(reply_count / 10, 1.0)
    return round((like_score * 0.7) + (reply_score * 0.3), 3)


def compute_priority_score(comment: dict, weights: dict = None) -> float:
    """Compute final priority score for a comment."""
    w = weights or _current_weights

    loyalty = comment.get("loyalty_score", 0.0)
    depth = comment.get("depth_score", 0.0)
    intent = comment.get("intent_score", 0.0)
    engagement = compute_engagement_score(
        comment.get("like_count", 0),
        comment.get("reply_count", 0),
    )

    score = (
        (loyalty   * w["loyalty"])   +
        (depth     * w["depth"])     +
        (intent    * w["intent"])    +
        (engagement * w["engagement"])
    )
    return round(score * 10, 2)  # scale to 0-10


def apply_priority_scores(comments: list) -> list:
    """Add priority score to each comment and sort descending."""
    for comment in comments:
        comment["priority_score"] = compute_priority_score(comment)
    comments.sort(key=lambda c: c["priority_score"], reverse=True)
    return comments


def adjust_weights(feedback: dict) -> dict:
    """
    Adjust weights based on creator feedback.
    feedback = {"signal": "too_high" | "too_low", "comment_id": "c001"}
    Simulates incremental RLHF without full retraining.
    """
    global _current_weights
    delta = 0.02

    if feedback["signal"] == "too_high":
        # Reduce loyalty weight slightly, increase depth
        _current_weights["loyalty"] = max(0.10, _current_weights["loyalty"] - delta)
        _current_weights["depth"] = min(0.60, _current_weights["depth"] + delta)
    elif feedback["signal"] == "too_low":
        # Increase loyalty weight
        _current_weights["loyalty"] = min(0.70, _current_weights["loyalty"] + delta)
        _current_weights["depth"] = max(0.10, _current_weights["depth"] - delta)

    return _current_weights


def get_current_weights() -> dict:
    return _current_weights.copy()
