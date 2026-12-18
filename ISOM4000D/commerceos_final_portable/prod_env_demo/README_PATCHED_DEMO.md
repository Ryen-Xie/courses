# CommerceOS Inventory Agent – Patched Demo

This patched version improves the website/backend demo:

- stored debug data now includes full Agent 1–4 outputs for all three use cases;
- Workflow page shows function-level execution trace for debugging and presentation;
- Home page is a retailer dashboard with inventory KPIs, candidate breakdown, pending approvals, historical run results, and accelerated synthetic time-series preview;
- Approval page shows purchase cost, allocated budget, run budget used, and remaining budget;
- Reports page can save the current debug/live run into a local JSON database and export executive/detailed reports to PDF;
- Live backend runs automatically save local output files under `live_outputs/stored_runs/` and PDFs under `live_outputs/report_pdfs/`;
- `/api/history`, `/api/reports`, `/api/report_file/{filename}`, `/api/store_debug`, and `/api/approval` endpoints were added.

## Run

```powershell
cd "...\prod_env_demo"
python -m ensurepip --upgrade
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
uvicorn server:app --reload --port 8000
```

Open:

```text
http://localhost:8000/
```

Health check:

```text
http://localhost:8000/api/health
```

## Rebuild stored debug data from your local output folders

If you change/re-run the notebook and want the website debug mode to reflect the newest local output folders:

```powershell
python upgrade_demo_debug_ui.py
```

Then refresh the browser with Ctrl+F5.

## Save a debug run as local report PDFs

In the Reports page, click:

```text
Save current run + export PDF
```

This stores the active debug/live result in `live_outputs/commerceos_run_database.json` and exports PDFs to `live_outputs/report_pdfs/`.
