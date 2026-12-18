"""FastAPI backend for CommerceOS Inventory Agent production demo.

This backend supports two presentation modes:
1) stored debug outputs served by demo_data.js in the browser;
2) live backend execution with optional LangChain/Azure OpenAI review.

It also stores every live/custom run into a lightweight local JSON database,
exports executive/detailed reports to PDF, and exposes report/history endpoints
for the website dashboard and report viewer.
"""
from __future__ import annotations

import csv
import hashlib
import json
import os
import re
import math
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional

# Load local environment variables before importing the workflow core.
try:
    from dotenv import load_dotenv
    for base in [Path(__file__).resolve().parent, *Path(__file__).resolve().parents]:
        for candidate in [base / ".env", base / "env" / ".env"]:
            if candidate.exists():
                load_dotenv(candidate, override=False)
except Exception:
    pass

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from production_agentic_workflow_core import (
    AzureOpenAILangChainConfig,
    compact_result_for_api,
    run_production_workflow,
    run_scheduled_retailer_production,
    run_platform_service_production,
    langchain_is_available,
    validate_custom_user_inputs,
    normalize_user_input_payload,
)

ROOT = Path(__file__).resolve().parent
DATA_DIR = Path(os.getenv("AGENTIC_DATA_DIR", str(ROOT.parent / "data")))
DEFAULT_SUPPLY_PATH = Path(os.getenv("SUPPLY_CHAIN_DATA_PATH", str(DATA_DIR / "supply_chain_data.csv")))
DEFAULT_OLIST_ZIP_PATH = Path(os.getenv("OLIST_ZIP_PATH", str(DATA_DIR / "Olist_Brazil_Ecommerce.zip")))
OUTPUT_ROOT = Path(os.getenv("AGENTIC_OUTPUT_ROOT", str(ROOT / "live_outputs")))
OUTPUT_ROOT.mkdir(parents=True, exist_ok=True)
DB_PATH = OUTPUT_ROOT / "commerceos_run_database.json"
RUN_STORE = OUTPUT_ROOT / "stored_runs"
PDF_STORE = OUTPUT_ROOT / "report_pdfs"
RUN_STORE.mkdir(parents=True, exist_ok=True)
PDF_STORE.mkdir(parents=True, exist_ok=True)

app = FastAPI(title="CommerceOS Inventory Agent API", version="2.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RunRequest(BaseModel):
    mode: str = Field("debug", description="debug uses stored frontend outputs; live runs Python workflow")
    use_case: str = Field("manual", description="manual, scheduled, platform, custom")
    use_llm: bool = Field(False, description="If true, call LangChain + Azure OpenAI GPT-4o review layers")
    config: Dict[str, Any] = Field(default_factory=dict)
    cycles: int = 3
    n_retailers: int = 3
    supply_path: Optional[str] = None
    olist_zip_path: Optional[str] = None

class StoreDebugRequest(BaseModel):
    use_case: str = "manual"
    name: Optional[str] = None
    config: Dict[str, Any] = Field(default_factory=dict)
    payload: Dict[str, Any] = Field(default_factory=dict)

class ApprovalRequest(BaseModel):
    run_id: str
    sku: str
    decision: str = Field("approved", description="approved or rejected")
    note: Optional[str] = None


def _jsonable(obj: Any) -> Any:
    """Recursively convert pandas/numpy/path objects into JSON-safe values."""
    try:
        import pandas as pd
        import numpy as np
        if isinstance(obj, pd.DataFrame):
            return obj.replace({np.nan: None}).to_dict(orient="records")
        if isinstance(obj, pd.Series):
            return obj.replace({np.nan: None}).to_dict()
        if isinstance(obj, (np.integer,)):
            return int(obj)
        if isinstance(obj, (np.floating,)):
            if np.isnan(obj):
                return None
            return float(obj)
        if isinstance(obj, (np.bool_,)):
            return bool(obj)
    except Exception:
        pass
    if isinstance(obj, Path):
        return str(obj)
    if isinstance(obj, dict):
        return {str(k): _jsonable(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple)):
        return [_jsonable(v) for v in obj]
    if isinstance(obj, float):
        return obj if math.isfinite(obj) else None
    return obj


def _load_db() -> Dict[str, Any]:
    if not DB_PATH.exists():
        return {"runs": [], "approvals": []}
    try:
        return json.loads(DB_PATH.read_text(encoding="utf-8"))
    except Exception:
        return {"runs": [], "approvals": []}


def _save_db(db: Dict[str, Any]) -> None:
    DB_PATH.write_text(json.dumps(_jsonable(db), indent=2, ensure_ascii=False), encoding="utf-8")


def _safe_name(text: str) -> str:
    return re.sub(r"[^A-Za-z0-9_.-]+", "_", str(text)).strip("_")[:90] or "run"


def _new_run_id(use_case: str) -> str:
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    h = hashlib.md5(f"{use_case}-{ts}-{os.urandom(4).hex()}".encode()).hexdigest()[:6]
    return f"{_safe_name(use_case)}_{ts}_{h}"


def _normalize_payload_for_storage(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Normalize both live API and embedded debug payload shapes."""
    p = dict(payload or {})
    if "agent4" in p or "agent1" in p:
        p.setdefault("final", p.get("agent4", []))
        p.setdefault("candidates", p.get("agent1", []))
        p.setdefault("internal", p.get("agent2", []))
        p.setdefault("external", p.get("agent3", []))
        if isinstance(p.get("roi"), dict):
            p["roi"] = [p["roi"]]
    p.setdefault("final", [])
    p.setdefault("candidates", [])
    p.setdefault("internal", [])
    p.setdefault("external", [])
    p.setdefault("roi", [])
    p.setdefault("evaluation", [])
    p.setdefault("reports", {})
    p.setdefault("trace", {})
    p.setdefault("llm_audit", {})
    return _jsonable(p)


def _write_csv(path: Path, records: List[Dict[str, Any]]) -> None:
    records = records or []
    path.parent.mkdir(parents=True, exist_ok=True)
    if not records:
        path.write_text("", encoding="utf-8")
        return
    cols: List[str] = []
    for row in records:
        for k in row.keys():
            if k not in cols:
                cols.append(k)
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=cols)
        writer.writeheader()
        for row in records:
            writer.writerow({c: row.get(c) for c in cols})


def _markdown_to_plain(md: str) -> str:
    text = re.sub(r"```.*?```", "", md or "", flags=re.S)
    text = re.sub(r"[#*_`>\[\]()]", "", text)
    return text.strip() or "No report content available."


def _export_pdf(text: str, output_path: Path, title: str) -> bool:
    """Create a simple PDF report. Returns False if reportlab is unavailable."""
    try:
        from reportlab.lib.pagesizes import letter
        from reportlab.lib.units import inch
        from reportlab.pdfgen import canvas
    except Exception:
        return False
    output_path.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(output_path), pagesize=letter)
    width, height = letter
    x = 0.75 * inch
    y = height - 0.75 * inch
    c.setFont("Helvetica-Bold", 14)
    c.drawString(x, y, title[:90])
    y -= 0.32 * inch
    c.setFont("Helvetica", 9)
    for para in _markdown_to_plain(text).splitlines():
        if not para.strip():
            y -= 0.12 * inch
            continue
        words = para.split()
        line = ""
        for w in words:
            test = (line + " " + w).strip()
            if c.stringWidth(test, "Helvetica", 9) > width - 1.5 * inch:
                c.drawString(x, y, line)
                y -= 0.18 * inch
                line = w
                if y < 0.7 * inch:
                    c.showPage(); y = height - 0.75 * inch; c.setFont("Helvetica", 9)
            else:
                line = test
        if line:
            c.drawString(x, y, line)
            y -= 0.18 * inch
        if y < 0.7 * inch:
            c.showPage(); y = height - 0.75 * inch; c.setFont("Helvetica", 9)
    c.save()
    return True


def _summarize_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    roi = payload.get("roi") or [{}]
    if isinstance(roi, dict):
        roi_row = roi
    elif roi:
        roi_row = roi[0] or {}
    else:
        roi_row = {}
    final = payload.get("final") or []
    return {
        "decision_rows": len(final),
        "num_agent1_candidates": len(payload.get("candidates") or []),
        "num_agent2_rows": len(payload.get("internal") or []),
        "num_agent3_rows": len(payload.get("external") or []),
        "total_profit": roi_row.get("Total_Profit"),
        "budget_used": roi_row.get("Budget_Used") or roi_row.get("Total_Cost"),
        "budget_remaining": roi_row.get("Budget_Remaining"),
        "seller_roi": roi_row.get("Seller_ROI"),
        "num_hitl": roi_row.get("Num_HITL") or sum(1 for r in final if str(r.get("HITL_Required", "")).upper() in {"YES", "TRUE", "1"}),
    }


def _save_run_record(use_case: str, payload: Dict[str, Any], config: Dict[str, Any] | None = None, name: str | None = None, source: str = "live") -> Dict[str, Any]:
    payload = _normalize_payload_for_storage(payload)
    run_id = _new_run_id(use_case)
    run_dir = RUN_STORE / run_id
    run_dir.mkdir(parents=True, exist_ok=True)

    # Save core JSON and CSV outputs.
    (run_dir / "run_payload.json").write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    (run_dir / "config.json").write_text(json.dumps(_jsonable(config or {}), indent=2, ensure_ascii=False), encoding="utf-8")
    for fname, key in [
        ("01_agent1_candidates.csv", "candidates"),
        ("02_agent2_internal_analysis.csv", "internal"),
        ("03_agent3_external_feasibility.csv", "external"),
        ("04_agent4_final_decisions.csv", "final"),
        ("05_roi_summary.csv", "roi"),
        ("06_evaluation_baselines.csv", "evaluation"),
        ("00_synthetic_sales_timeseries.csv", "time_series"),
    ]:
        _write_csv(run_dir / fname, payload.get(key) or [])
    (run_dir / "workflow_trace.json").write_text(json.dumps(payload.get("trace", {}), indent=2, ensure_ascii=False), encoding="utf-8")
    (run_dir / "production_llm_audit.json").write_text(json.dumps(payload.get("llm_audit", {}), indent=2, ensure_ascii=False), encoding="utf-8")

    reports = payload.get("reports") or {}
    executive = reports.get("executive") or reports.get("executive_summary_markdown") or reports.get("executive_summary") or ""
    detailed = reports.get("detailed") or reports.get("detailed_report_markdown") or reports.get("detailed_decision_report") or ""
    (run_dir / "executive_summary_report.md").write_text(executive, encoding="utf-8")
    (run_dir / "detailed_decision_report.md").write_text(detailed, encoding="utf-8")

    pdfs: Dict[str, str] = {}
    for report_type, text, title in [
        ("executive", executive, f"{use_case} executive summary {run_id}"),
        ("detailed", detailed, f"{use_case} detailed decision report {run_id}"),
    ]:
        pdf_name = f"{run_id}_{report_type}.pdf"
        pdf_path = PDF_STORE / pdf_name
        if _export_pdf(text, pdf_path, title):
            pdfs[report_type] = pdf_name
        else:
            # Fallback is still accessible as text; requirements includes reportlab.
            txt_name = f"{run_id}_{report_type}.txt"
            (PDF_STORE / txt_name).write_text(_markdown_to_plain(text), encoding="utf-8")
            pdfs[report_type] = txt_name

    summary = _summarize_payload(payload)
    record = {
        "run_id": run_id,
        "name": name or f"{use_case} run {datetime.now().strftime('%Y-%m-%d %H:%M')}",
        "use_case": use_case,
        "source": source,
        "created_at": datetime.now().isoformat(timespec="seconds"),
        "run_dir": str(run_dir),
        "pdfs": pdfs,
        "summary": summary,
        "config": _jsonable(config or {}),
    }
    db = _load_db()
    db.setdefault("runs", []).insert(0, record)
    db["runs"] = db["runs"][:200]
    _save_db(db)
    return record


def _attach_function_calls(payload: Dict[str, Any]) -> Dict[str, Any]:
    if payload.get("function_calls"):
        return payload
    trace = payload.get("trace") or {}
    roi = (payload.get("roi") or [{}])[0] if isinstance(payload.get("roi"), list) else (payload.get("roi") or {})
    def count(k: str) -> int:
        return len(payload.get(k) or [])
    payload["function_calls"] = [
        {"step": 0, "agent": "Setup", "function": "load_system_config / normalize_user_input_payload", "input": "Website config and environment variables", "output": "Validated runtime config", "status": "completed"},
        {"step": 0, "agent": "Setup", "function": "load_supply_chain_data", "input": "supply_chain_data.csv", "output": f"{trace.get('num_skus_screened', count('supply') or 'all')} SKU rows loaded", "status": "completed"},
        {"step": 0, "agent": "Setup", "function": "load_olist_platform_data / build_olist_benchmarks", "input": "Olist_Brazil_Ecommerce.zip", "output": "Platform category, freight, delivery and region benchmarks", "status": "completed"},
        {"step": 0, "agent": "Setup", "function": "generate_synthetic_sales_timeseries / retrieve_past_decision_context", "input": "Static supply data plus report lookback settings", "output": "Synthetic sales history and report-memory context", "status": "completed"},
        {"step": 1, "agent": "Agent 1", "function": "compute_stock_health → detect_replenishment_risk → detect_profit_opportunity → identify_candidates", "input": "Stock, demand, lead time, quality and opportunity thresholds", "output": f"{trace.get('num_candidates', count('candidates'))} candidates routed", "status": "completed"},
        {"step": 2, "agent": "Agent 2", "function": "forecast_expected_sales → compute_eoq_rop_safety_stock → compute_internal_economics", "input": "Candidate SKUs, synthetic time series, past reports and cost settings", "output": f"{trace.get('num_internal_viable', count('internal'))} viable internal recommendations", "status": "completed"},
        {"step": 3, "agent": "Agent 3", "function": "map_sku_to_platform_category → retrieve_external_risk_context → score_external_feasibility", "input": "Olist benchmarks, external risk corpus and internal recommendations", "output": f"{trace.get('num_external_audited', count('external'))} feasibility audits", "status": "completed"},
        {"step": 4, "agent": "Agent 4", "function": "score_purchase_candidates → allocate_budget_by_rank → apply_approval_policy", "input": "Internal economics, external risk, budget and approval policy", "output": f"{count('final')} final decisions; budget used {roi.get('Budget_Used', roi.get('Total_Cost', '—'))}", "status": "completed"},
        {"step": 5, "agent": "Reports", "function": "compute_roi_summary → evaluate_baselines → generate_decision_reports → archive_and_index_reports", "input": "Final decisions and all agent logs", "output": "ROI, baselines, executive/detailed PDF reports and archive metadata", "status": "completed"},
    ]
    return payload

@app.get("/api/health")
def health() -> Dict[str, Any]:
    settings = AzureOpenAILangChainConfig()
    return {
        "ok": True,
        "langchain_available": langchain_is_available(),
        "azure_configured": settings.is_configured(),
        "supply_path_exists": DEFAULT_SUPPLY_PATH.exists(),
        "olist_zip_path_exists": DEFAULT_OLIST_ZIP_PATH.exists(),
        "output_root": str(OUTPUT_ROOT),
        "database_path": str(DB_PATH),
        "num_saved_runs": len(_load_db().get("runs", [])),
    }

@app.post("/api/validate_config")
def validate_config(req: RunRequest) -> Dict[str, Any]:
    return validate_custom_user_inputs(req.config)

@app.get("/api/history")
def history(limit: int = 50) -> Dict[str, Any]:
    db = _load_db()
    return {"runs": db.get("runs", [])[:limit], "approvals": db.get("approvals", [])[-200:]}

@app.get("/api/reports")
def reports() -> Dict[str, Any]:
    db = _load_db()
    items = []
    for r in db.get("runs", []):
        for typ, fname in (r.get("pdfs") or {}).items():
            file_path = PDF_STORE / fname
            if file_path.exists():
                items.append({
                    "run_id": r.get("run_id"),
                    "use_case": r.get("use_case"),
                    "created_at": r.get("created_at"),
                    "type": typ,
                    "filename": fname,
                    "label": f"{r.get('created_at')} · {r.get('use_case')} · {typ} · {r.get('name')}",
                    "url": f"/api/report_file/{fname}",
                })
    return {"reports": items}

@app.get("/api/report_file/{filename}")
def report_file(filename: str):
    safe = Path(filename).name
    path = PDF_STORE / safe
    if not path.exists():
        raise HTTPException(status_code=404, detail="Report file not found")
    media_type = "application/pdf" if path.suffix.lower() == ".pdf" else "text/plain"
    return FileResponse(path, media_type=media_type, filename=safe)

@app.post("/api/store_debug")
def store_debug(req: StoreDebugRequest) -> Dict[str, Any]:
    payload = _attach_function_calls(_normalize_payload_for_storage(req.payload))
    record = _save_run_record(req.use_case, payload, config=req.config, name=req.name, source="debug_saved")
    return {"ok": True, "record": record, "reports": reports()["reports"][:10]}

@app.post("/api/approval")
def save_approval(req: ApprovalRequest) -> Dict[str, Any]:
    db = _load_db()
    item = {
        "timestamp": datetime.now().isoformat(timespec="seconds"),
        "run_id": req.run_id,
        "sku": req.sku,
        "decision": req.decision,
        "note": req.note,
    }
    db.setdefault("approvals", []).append(item)
    _save_db(db)
    return {"ok": True, "approval": item}

@app.post("/api/run")
def run_workflow(req: RunRequest) -> Dict[str, Any]:
    if req.mode == "debug":
        return {"status": "debug", "message": "Frontend should use locally embedded demo_data.js for debug mode."}

    supply_path = Path(req.supply_path) if req.supply_path else DEFAULT_SUPPLY_PATH
    olist_zip_path = Path(req.olist_zip_path) if req.olist_zip_path else DEFAULT_OLIST_ZIP_PATH
    if not supply_path.exists():
        raise HTTPException(status_code=400, detail=f"Supply data not found: {supply_path}")
    if not olist_zip_path.exists():
        raise HTTPException(status_code=400, detail=f"Olist zip not found: {olist_zip_path}")

    settings = AzureOpenAILangChainConfig()
    use_case = req.use_case.lower()
    out = OUTPUT_ROOT / use_case
    normalized_config = normalize_user_input_payload(req.config)
    try:
        if use_case in {"manual", "custom"}:
            result = run_production_workflow(
                supply_path=supply_path,
                olist_zip_path=olist_zip_path,
                output_dir=out,
                config=normalized_config,
                use_llm=req.use_llm,
                azure_settings=settings,
                run_id=f"website_{use_case}",
            )
            payload = _attach_function_calls(_normalize_payload_for_storage(compact_result_for_api(result)))
            record = _save_run_record(use_case, payload, config=normalized_config, name=f"{use_case} live run", source="live")
            payload["saved_record"] = record
            return payload

        if use_case == "scheduled":
            result = run_scheduled_retailer_production(
                supply_path=supply_path,
                olist_zip_path=olist_zip_path,
                output_dir=out,
                cycles=req.cycles,
                use_llm=req.use_llm,
                base_config=normalized_config,
            )
            all_cycles = []
            records = []
            for i, cycle in enumerate(result["cycles"]):
                p = _attach_function_calls(_normalize_payload_for_storage(compact_result_for_api(cycle)))
                p["name"] = f"cycle_{i+1}"
                all_cycles.append(p)
                records.append(_save_run_record("scheduled", p, config=normalized_config, name=f"scheduled cycle {i+1}", source="live"))
            payload = all_cycles[-1] if all_cycles else {"status": "completed"}
            payload["all_cycles"] = all_cycles
            payload["scheduled_summary"] = _jsonable(result["loop_summary"])
            payload["saved_records"] = records
            return payload

        if use_case == "platform":
            result = run_platform_service_production(
                supply_path=supply_path,
                olist_zip_path=olist_zip_path,
                output_dir=out,
                n_retailers=req.n_retailers,
                use_llm=req.use_llm,
                base_config=normalized_config,
            )
            all_sellers = []
            records = []
            for i, seller in enumerate(result["sellers"]):
                p = _attach_function_calls(_normalize_payload_for_storage(compact_result_for_api(seller)))
                p["name"] = f"seller_{i+1:03d}"
                p["retailer_id"] = p.get("config", {}).get("retailer_id", f"seller_{i+1:03d}")
                all_sellers.append(p)
                records.append(_save_run_record("platform", p, config=normalized_config, name=f"platform seller {i+1}", source="live"))
            payload = all_sellers[0] if all_sellers else {"status": "completed"}
            payload["all_sellers"] = all_sellers
            payload["platform_dashboard"] = _jsonable(result["platform_dashboard"])
            payload["saved_records"] = records
            return payload
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    raise HTTPException(status_code=400, detail=f"Unknown use_case: {req.use_case}")

# Serve frontend after API routes.
app.mount("/", StaticFiles(directory=ROOT, html=True), name="static")
