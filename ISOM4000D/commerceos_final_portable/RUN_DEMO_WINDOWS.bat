@echo off
setlocal
cd /d "%~dp0prod_env_demo"
if not exist ".env" (
  copy ".env.example" ".env" > nul
  echo Created prod_env_demo\.env from .env.example.
  echo For GPT review mode, edit prod_env_demo\.env and paste your HKUST/Azure API key.
)
echo Installing dependencies...
python -m ensurepip --upgrade
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
echo.
echo Starting CommerceOS Inventory Agent at http://localhost:8000/
echo Keep this window open. Press Ctrl+C to stop.
echo.
python -m uvicorn server:app --reload --port 8000
pause
