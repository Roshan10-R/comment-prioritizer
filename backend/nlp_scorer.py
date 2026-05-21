import re

# Intent scoring map — how reply-worthy each intent is
INTENT_SCORES = {
    "question": 1.0,
    "criticism": 0.85,
    "suggestion": 0.70,
    "appreciation": 0.45,
    "irrelevant": 0.10,
}

INTENT_COLORS = {
    "question": "#2196F3",
    "criticism": "#F44336",
    "suggestion": "#FF9800",
    "appreciation": "#4CAF50",
    "irrelevant": "#9E9E9E",
}

INTENT_EMOJIS = {
    "question": "❓",
    "criticism": "⚠️",
    "suggestion": "💡",
    "appreciation": "❤️",
    "irrelevant": "💬",
}

# Keyword patterns for rule-based classification (Tier 1 — free)
QUESTION_PATTERNS = [
    r'\?',
    r'\bhow\b', r'\bwhat\b', r'\bwhy\b', r'\bwhen\b', r'\bwhere\b', r'\bwhich\b', r'\bcan you\b',
    r'\bcould you\b', r'\bdo you\b', r'\bdoes it\b', r'\bis it\b', r'\bwill it\b',
]

CRITICISM_PATTERNS = [
    r'\bbug\b', r'\berror\b', r'\bwrong\b', r'\bmissed\b', r'\bskipped\b', r'\bbad\b',
    r'\bmisleading\b', r'\bbiased\b', r'\bincorrect\b', r'\bdoesn\'t work\b', r'\bnot work\b',
    r'\bproblem\b', r'\bissue\b', r'\bfail\b', r'\bhard to follow\b', r'\bconfusing\b',
]

SUGGESTION_PATTERNS = [
    r'\bshould\b', r'\bcould add\b', r'\bwould be great\b', r'\bplease add\b',
    r'\bconsider\b', r'\bsuggest\b', r'\bit would help\b', r'\bnext video\b',
    r'\bpart 2\b', r'\bfollow up\b',
]

APPRECIATION_PATTERNS = [
    r'\bthank\b', r'\bgreat\b', r'\bamazing\b', r'\bawesome\b', r'\bincredible\b',
    r'\bexcellent\b', r'\bperfect\b', r'\blove\b', r'\bbest\b', r'\bunderrated\b',
    r'\bsubscribed\b', r'\bhelpful\b', r'\bclear\b', r'\beasy to understand\b',
]


def classify_intent(text: str) -> str:
    """Rule-based intent classification (Tier 1 — no ML cost)."""
    text_lower = text.lower().strip()

    # Too short = irrelevant
    if len(text_lower) < 10:
        return "irrelevant"

    # Only emojis or punctuation
    if re.fullmatch(r'[\W\s]+', text_lower):
        return "irrelevant"

    # Score each intent by pattern matches
    scores = {"question": 0, "criticism": 0, "suggestion": 0, "appreciation": 0}

    for pattern in QUESTION_PATTERNS:
        if re.search(pattern, text_lower):
            scores["question"] += 1

    for pattern in CRITICISM_PATTERNS:
        if re.search(pattern, text_lower):
            scores["criticism"] += 1

    for pattern in SUGGESTION_PATTERNS:
        if re.search(pattern, text_lower):
            scores["suggestion"] += 1

    for pattern in APPRECIATION_PATTERNS:
        if re.search(pattern, text_lower):
            scores["appreciation"] += 1

    best_intent = max(scores, key=scores.get)
    if scores[best_intent] == 0:
        return "irrelevant"

    return best_intent


def compute_depth_score(text: str) -> float:
    """
    Score how substantive/deep a comment is.
    Based on length, word diversity, and sentence structure.
    Returns 0.0 - 1.0
    """
    words = text.split()
    word_count = len(words)
    unique_words = len(set(w.lower() for w in words))
    sentence_count = max(len(re.findall(r'[.!?]', text)), 1)

    # Normalize scores
    length_score = min(word_count / 50, 1.0)           # ideal = 50+ words
    diversity_score = min(unique_words / 30, 1.0)       # ideal = 30+ unique
    structure_score = min(sentence_count / 3, 1.0)      # ideal = 3+ sentences

    depth = round((length_score * 0.5) + (diversity_score * 0.3) + (structure_score * 0.2), 3)
    return depth


def score_comments(comments: list) -> list:
    """Add intent classification and depth score to each comment."""
    for comment in comments:
        text = comment.get("comment_text", "")
        intent = classify_intent(text)
        depth = compute_depth_score(text)

        comment["intent"] = intent
        comment["intent_score"] = INTENT_SCORES[intent]
        comment["intent_color"] = INTENT_COLORS[intent]
        comment["intent_emoji"] = INTENT_EMOJIS[intent]
        comment["depth_score"] = depth

    return comments
