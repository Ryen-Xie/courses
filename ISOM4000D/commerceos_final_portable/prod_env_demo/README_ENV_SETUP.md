# Local environment setup

The backend and notebook can load Azure OpenAI credentials from either:

1. `.env` in the same folder as `server.py`;
2. `env/.env` in the same folder as `server.py`;
3. `.env` in the parent folder;
4. `env/.env` in the parent folder;
5. normal shell environment variables.

The website UI should not ask for or display your API key. The FastAPI backend reads it locally.

## Recommended layout

```text
project_root/
  env/
    .env
  production_website_demo_unified/
    server.py
    index.html
    app.js
  data/
    supply_chain_data.csv
    Olist_Brazil_Ecommerce.zip
```

## .env file

Copy `.env.example` to `../env/.env` or `.env`, then edit values.

```bash
mkdir -p ../env
cp .env.example ../env/.env
```

## Run without API

```bash
pip install -r requirements.txt
python -m http.server 8000
```

Open http://localhost:8000 and use stored debug outputs.

## Run with backend and optional GPT-4o review

```bash
pip install -r requirements.txt
uvicorn server:app --reload --port 8000
```

Open http://localhost:8000 and switch to Live backend API. Enable GPT-4o review only after /api/health shows `azure_configured: true`.
