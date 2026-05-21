def get_loyalty_tier(previous_comments: int, account_age_days: int) -> dict:
    """
    Classify a commenter's loyalty based on comment history and account age.
    Returns tier label, badge color, and loyalty score (0-1).
    """
    # Loyalty score formula
    comment_score = min(previous_comments / 15, 1.0)  # caps at 15 comments
    age_score = min(account_age_days / 1200, 1.0)      # caps at 1200 days (~3.3 years)
    loyalty_score = round((comment_score * 0.7) + (age_score * 0.3), 3)

    # Tier classification
    if previous_comments >= 10:
        tier = "Super Fan"
        badge_color = "#FFD700"  # gold
        badge_emoji = "🏆"
    elif previous_comments >= 5:
        tier = "Loyal Viewer"
        badge_color = "#4FC3F7"  # blue
        badge_emoji = "💙"
    elif previous_comments >= 2:
        tier = "Returning Viewer"
        badge_color = "#81C784"  # green
        badge_emoji = "🔄"
    elif previous_comments == 1:
        tier = "Occasional Visitor"
        badge_color = "#CE93D8"  # purple
        badge_emoji = "👋"
    else:
        tier = "New Viewer"
        badge_color = "#B0BEC5"  # grey
        badge_emoji = "🆕"

    return {
        "tier": tier,
        "badge_color": badge_color,
        "badge_emoji": badge_emoji,
        "loyalty_score": loyalty_score,
    }


def profile_comments(comments: list) -> list:
    """Add loyalty profile to each comment."""
    for comment in comments:
        profile = get_loyalty_tier(
            comment.get("previous_comments_on_channel", 0),
            comment.get("account_age_days", 0),
        )
        comment["loyalty_tier"] = profile["tier"]
        comment["loyalty_badge_color"] = profile["badge_color"]
        comment["loyalty_badge_emoji"] = profile["badge_emoji"]
        comment["loyalty_score"] = profile["loyalty_score"]
    return comments
