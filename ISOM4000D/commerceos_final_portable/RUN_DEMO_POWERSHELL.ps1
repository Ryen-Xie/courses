$ErrorActionPreference = "Stop"
Set-Location "$PSScriptRoot\prod_env_demo"
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "Created prod_env_demo\.env from .env.example. Edit it only if you want GPT review mode." -ForegroundColor Yellow
}
Write-Host "Installing dependencies..." -ForegroundColor Cyan
python -m ensurepip --upgrade
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
Write-Host "Starting CommerceOS Inventory Agent at http://localhost:8000/" -ForegroundColor Green
Write-Host "Keep this window open. Press Ctrl+C to stop." -ForegroundColor Yellow
python -m uvicorn server:app --reload --port 8000
