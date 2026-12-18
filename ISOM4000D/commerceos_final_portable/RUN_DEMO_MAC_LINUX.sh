#!/usr/bin/env bash
set -e
cd "$(dirname "$0")/prod_env_demo"
if [ ! -f ".env" ]; then
  cp ".env.example" ".env"
  echo "Created prod_env_demo/.env from .env.example. Edit it only if you want GPT review mode."
fi
python3 -m ensurepip --upgrade || true
python3 -m pip install --upgrade pip
python3 -m pip install -r requirements.txt
echo "Starting CommerceOS Inventory Agent at http://localhost:8000/"
echo "Keep this terminal open. Press Ctrl+C to stop."
python3 -m uvicorn server:app --reload --port 8000
