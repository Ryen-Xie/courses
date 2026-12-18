# CommerceOS Inventory Agent Production Demo

This website has two execution modes:

1. **Stored debug outputs**: loads embedded `demo_data.js` and does not run Python or Azure OpenAI.
2. **Live API mode**: calls the FastAPI backend, which runs the full Python workflow. If `Use GPT-4o review layer` is enabled and Azure OpenAI credentials are configured, the backend calls LangChain + Azure OpenAI GPT-4o for each agent review/report layer.

## Run static/debug only

Open `index.html` directly, or serve the directory:

```bash
python -m http.server 8000
```

## Run live API backend

```bash
cd production_website_demo
pip install -r requirements.txt
export AZURE_OPENAI_API_KEY="..."
export AZURE_OPENAI_ENDPOINT="https://<your-resource>.openai.azure.com/"
export AZURE_OPENAI_CHAT_DEPLOYMENT="<your-gpt-4o-deployment-name>"
export AZURE_OPENAI_API_VERSION="2024-02-15-preview"
# Optional data locations:
export AGENTIC_DATA_DIR="/mnt/data"
uvicorn server:app --reload --port 8000
```

Open `http://localhost:8000`.

## Demo flow

- Home: choose stored debug or live API, then choose one of three UML use cases.
- Config: edit retailer budget, frequency, risk tolerance, HITL and auto-approval settings.
- Workflow: run the workflow and watch agent steps populate.
- Results: inspect Agent 1-4 outputs, ROI, baselines, and platform/scheduled summaries.
- Approval: approve or reject HITL items.
- Reports: view executive and detailed reports.

The browser never receives Azure API keys. API calls are made only from the backend.


## Final consistency note

This package uses `production_agentic_workflow_core.py`, copied from `production_agentic_workflow_core_final.py`. It contains all functions from the full complete core plus the LangChain/Azure production wrapper functions. The backend supports both stored debug output and live execution with custom user config.
