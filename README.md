# Comment Prioritizer — Feature 1: Intelligent Comment Prioritization

A full-stack web application demonstrating AI-powered comment prioritization for YouTube creators.

---

## Project Structure

```
comment-prioritizer/
├── backend/
│   ├── main.py                 # FastAPI app
│   ├── generate_mock_data.py   # Mock data generator
│   ├── profiler.py             # Loyalty tier engine
│   ├── nlp_scorer.py           # Intent classification + depth scoring
│   ├── priority_engine.py      # Priority score calculator + feedback loop
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   ├── context/ModeContext.jsx
│   │   ├── components/
│   │   │   ├── CommentCard.jsx
│   │   │   ├── SmartToggle.jsx
│   │   │   ├── IntentTag.jsx
│   │   │   └── LoyaltyBadge.jsx
│   │   └── pages/
│   │       ├── Dashboard.jsx       # Author view
│   │       └── CommentSection.jsx  # User view
│   └── package.json
└── data/
    └── mock_comments.json
```

---

## Prerequisites

- Python 3.9+
- Node.js 18+
- npm 9+

---

## Execution Steps

### Step 1: Clone / Extract the project
```bash
unzip comment-prioritizer.zip
cd comment-prioritizer
```

### Step 2: Generate mock data
```bash
cd backend
python generate_mock_data.py
cd ..
```

### Step 3: Install backend dependencies
```bash
cd backend
pip install -r requirements.txt
```

### Step 4: Start the backend server
```bash
# Inside backend/
uvicorn main:app --reload --port 8000
```
Backend runs at: http://localhost:8000

### Step 5: Install frontend dependencies (new terminal)
```bash
cd frontend
npm install
```

### Step 6: Start the frontend
```bash
# Inside frontend/
npm start
```
Frontend runs at: http://localhost:3000

---

## Using the Application

### Author Dashboard → http://localhost:3000/
- Toggle between **Classic Mode** and **Smart Mode** (top right)
- **Classic Mode**: Raw comments in chronological order
- **Smart Mode**:
  - Comments ranked by Priority Score (0–10)
  - Loyalty badges (Super Fan, Loyal Viewer, etc.)
  - Intent tags (Question, Criticism, Suggestion, etc.)
  - Filter by intent and loyalty tier
  - Feedback buttons (Too High / Too Low) — adjusts weights in real time

### User Comment Section → http://localhost:3000/comments
- Toggle between **Classic Mode** and **Smart Mode**
- **Smart Mode**: Shows intent tags only (no scores, no loyalty data)

---

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/comments/classic` | GET | Raw comments (both views) |
| `/comments/smart/author` | GET | Full scored comments for author |
| `/comments/smart/user` | GET | Intent-tagged comments for users |
| `/feedback` | POST | Submit priority feedback |
| `/weights` | GET | View current priority weights |
| `/video` | GET | Video metadata |

---

## Priority Score Formula

```
Priority Score =
  (loyalty_score  × 0.40) +
  (depth_score    × 0.30) +
  (intent_score   × 0.20) +
  (engagement     × 0.10)
```

Score is scaled to 0–10. Creator feedback incrementally adjusts weights (simulated RLHF).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | FastAPI + Python |
| NLP | Rule-based (Tier 1) — upgradeable to DistilBERT |
| Frontend | React + React Router |
| Styling | Inline CSS with Space Grotesk + JetBrains Mono |
| Data | Synthetic JSON (40 mock comments) |
| Storage | In-memory (prototype) |
