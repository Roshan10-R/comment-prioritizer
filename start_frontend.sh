#!/bin/bash
echo "=== Comment Prioritizer — Frontend Setup ==="

cd "$(dirname "$0")/frontend"

echo "[1/2] Installing npm packages..."
npm install

echo "[2/2] Starting React app on http://localhost:3000"
npm start
