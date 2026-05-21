import json
import random
from datetime import datetime, timedelta

AUTHOR_ID = "author_001"

comments_pool = [
    # Questions
    ("Can you explain how the sensor calibration works in step 3? I tried it but got different results.", "question"),
    ("What software did you use to visualize the data? Is it open source?", "question"),
    ("How do you handle noise in the sensor readings? Any filtering technique?", "question"),
    ("Can this work with Raspberry Pi Zero W or only Pi 4?", "question"),
    ("What is the accuracy of the MQ-135 sensor compared to professional equipment?", "question"),
    ("Is there a GitHub link for the full source code?", "question"),
    ("How long does the model take to train on a normal laptop?", "question"),
    ("What dataset did you use for training the fire detection model?", "question"),
    ("Can I use this for indoor air quality monitoring too?", "question"),
    ("How do I deploy this to a cloud server? Which one do you recommend?", "question"),
    # Appreciation
    ("This is the best explanation I have seen on this topic. Thank you!", "appreciation"),
    ("Incredible work! You made it so easy to understand.", "appreciation"),
    ("Great video as always. Keep it up!", "appreciation"),
    ("This helped me complete my final year project. Highly grateful!", "appreciation"),
    ("Loved the way you explained the architecture. Very clear.", "appreciation"),
    ("Amazing content. Subscribed instantly!", "appreciation"),
    ("You are underrated. This deserves millions of views.", "appreciation"),
    # Criticism
    ("The audio quality in the second half was really bad. Hard to follow.", "criticism"),
    ("I think the model accuracy you claimed is misleading. You did not test on unseen data.", "criticism"),
    ("Step 4 was skipped entirely. That is the most important part.", "criticism"),
    ("The code has a bug at line 47. The loop condition is wrong.", "criticism"),
    ("You overcomplicated this. There is a much simpler approach using sklearn.", "criticism"),
    ("The dataset you used is biased. It only has indoor fire samples.", "criticism"),
    # Suggestion
    ("You should add a comparison between different CNN architectures for this task.", "suggestion"),
    ("It would be great if you made a part 2 covering cloud deployment.", "suggestion"),
    ("Please add timestamps to your videos. It is hard to navigate.", "suggestion"),
    ("Consider using transfer learning in the next video. It would be faster.", "suggestion"),
    ("A live demo would make this so much more convincing.", "suggestion"),
    # Irrelevant
    ("First!", "irrelevant"),
    ("👍👍👍", "irrelevant"),
    ("Nice", "irrelevant"),
    ("🔥🔥🔥🔥", "irrelevant"),
    ("lol", "irrelevant"),
]

user_profiles = [
    {"author_id": "u001", "author_name": "Arjun Mehta", "previous_comments": 14, "account_age_days": 1200},
    {"author_id": "u002", "author_name": "Priya Sharma", "previous_comments": 9, "account_age_days": 800},
    {"author_id": "u003", "author_name": "Rahul Nair", "previous_comments": 6, "account_age_days": 600},
    {"author_id": "u004", "author_name": "Sneha Iyer", "previous_comments": 4, "account_age_days": 400},
    {"author_id": "u005", "author_name": "Vikram Das", "previous_comments": 2, "account_age_days": 200},
    {"author_id": "u006", "author_name": "Ananya Roy", "previous_comments": 1, "account_age_days": 90},
    {"author_id": "u007", "author_name": "Karan Patel", "previous_comments": 0, "account_age_days": 10},
    {"author_id": "u008", "author_name": "Divya Krishnan", "previous_comments": 11, "account_age_days": 950},
    {"author_id": "u009", "author_name": "Roshan Kumar", "previous_comments": 7, "account_age_days": 700},
    {"author_id": "u010", "author_name": "Meera Joshi", "previous_comments": 3, "account_age_days": 300},
    {"author_id": "u011", "author_name": "Aditya Rao", "previous_comments": 0, "account_age_days": 5},
    {"author_id": "u012", "author_name": "Pooja Verma", "previous_comments": 5, "account_age_days": 500},
    {"author_id": "u013", "author_name": "Nikhil Gupta", "previous_comments": 13, "account_age_days": 1100},
    {"author_id": "u014", "author_name": "Kavya Reddy", "previous_comments": 1, "account_age_days": 60},
    {"author_id": "u015", "author_name": "Suresh Bhat", "previous_comments": 8, "account_age_days": 750},
]

def generate_comments(n=40):
    comments = []
    base_time = datetime.utcnow() - timedelta(hours=n)
    used = []

    for i in range(n):
        user = random.choice(user_profiles)
        while len(used) < len(comments_pool) and i < len(comments_pool):
            idx = random.randint(0, len(comments_pool) - 1)
            if idx not in used:
                used.append(idx)
                break
        else:
            idx = random.randint(0, len(comments_pool) - 1)

        text, intent_hint = comments_pool[idx]
        published = base_time + timedelta(hours=i, minutes=random.randint(0, 59))

        comment = {
            "comment_id": f"c{str(i+1).zfill(3)}",
            "author_id": user["author_id"],
            "author_name": user["author_name"],
            "comment_text": text,
            "intent_hint": intent_hint,
            "like_count": random.randint(0, 50),
            "reply_count": random.randint(0, 5),
            "published_at": published.isoformat() + "Z",
            "is_reply": False,
            "previous_comments_on_channel": user["previous_comments"],
            "account_age_days": user["account_age_days"],
        }
        comments.append(comment)

    return comments

if __name__ == "__main__":
    data = {"video_id": "vid_demo_001", "video_title": "Intelligent Air Quality Detection using Deep Learning & IoT", "comments": generate_comments(40)}
    with open("../data/mock_comments.json", "w") as f:
        json.dump(data, f, indent=2)
    print(f"Generated {len(data['comments'])} mock comments → data/mock_comments.json")
