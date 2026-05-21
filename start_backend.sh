#!/bin/bash
echo "=== Comment Prioritizer — Backend Setup ==="

cd "$(dirname "$0")/backend"

echo "[1/3] Generating mock data..."
python generate_mock_data.py

echo "[2/3] Installing dependencies..."
pip install -r requirements.txt

echo "[3/3] Starting FastAPI server on http://localhost:8000"
uvicorn main:app --reload --port 8000
