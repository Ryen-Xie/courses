"""Generate deterministic expected outputs and local PDF reports for all demo use cases.

Run from prod_env_demo:
    python generate_expected_outputs_and_pdfs.py

This script does not call Azure/OpenAI. It creates:
- live_outputs/expected_outputs/manual/
- live_outputs/expected_outputs/scheduled/cycle_*/
- live_outputs/expected_outputs/platform/seller_*/
- live_outputs/expected_outputs/custom/
- live_outputs/commerceos_run_database.json
- live_outputs/report_pdfs/*.pdf
"""
from __future__ import annotations

import os
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PACKAGE_ROOT = ROOT.parent
DATA_DIR = PACKAGE_ROOT / "data"
SUPPLY_PATH = Path(os.getenv("SUPPLY_CHAIN_DATA_PATH", DATA_DIR / "supply_chain_data.csv"))
OLIST_PATH = Path(os.getenv("OLIST_ZIP_PATH", DATA_DIR / "Olist_Brazil_Ecommerce.zip"))
OUTPUT_ROOT = ROOT / "live_outputs"
EXPECTED_ROOT = OUTPUT_ROOT / "expected_outputs"

# Import after paths are known. server.py owns the local DB/PDF storage helpers.
from production_agentic_workflow_core import (  # noqa: E402
    run_production_workflow,
    run_scheduled_retailer_production,
    run_platform_service_production,
    compact_result_for_api,
    normalize_user_input_payload,
)
from server import _normalize_payload_for_storage, _attach_function_calls, _save_run_record  # noqa: E402


def store_result(use_case: str, result: dict, name: str, config: dict | None = None) -> dict:
    payload = compact_result_for_api(result)
    payload = _attach_function_calls(_normalize_payload_for_storage(payload))
    return _save_run_record(use_case, payload, config=config or {}, name=name, source="expected_precomputed")


def main() -> None:
    if not SUPPLY_PATH.exists():
        raise FileNotFoundError(f"Supply data not found: {SUPPLY_PATH}")
    if not OLIST_PATH.exists():
        raise FileNotFoundError(f"Olist zip not found: {OLIST_PATH}")

    EXPECTED_ROOT.mkdir(parents=True, exist_ok=True)
    print("Using supply data:", SUPPLY_PATH)
    print("Using Olist zip:", OLIST_PATH)

    # Use case 1: manual individual retailer
    manual_config = normalize_user_input_payload({
        "retailer_settings": {"retailerId": "demo_manual_retailer", "seller_segment": "individual"},
        "budget_settings": {"budgetAmount": 12000, "cashReserveRatio": 0.20, "maxSpendPerSku": 2500, "minRoi": 0.10},
        "schedule_settings": {"runMode": "manual", "runFrequency": "manual", "planningDays": 30, "reportLookbackDays": 180},
        "approval_settings": {"autoApprovalEnabled": False, "autoApprovalLimit": 500, "allowPartialPurchase": True},
        "report_retrieval": {"use_past_reports": True, "custom_timeframe_days": 180},
    })
    manual_dir = EXPECTED_ROOT / "use_case_1_manual_retailer"
    if manual_dir.exists():
        shutil.rmtree(manual_dir)
    print("Running use case 1 - manual retailer...")
    manual_result = run_production_workflow(SUPPLY_PATH, OLIST_PATH, manual_dir, config=manual_config, use_llm=False, run_id="expected_manual_retailer")
    print("  status:", manual_result.get("status"))
    print("  stored:", store_result("manual", manual_result, "Use Case 1 - Manual individual retailer", manual_config)["run_id"])

    # Use case 2: scheduled automatic retailer loop
    scheduled_config = normalize_user_input_payload({
        "retailer_settings": {"retailerId": "demo_scheduled_retailer", "seller_segment": "individual"},
        "budget_settings": {"budgetAmount": 9000, "cashReserveRatio": 0.25, "maxSpendPerSku": 2200, "minRoi": 0.10},
        "schedule_settings": {"runMode": "scheduled", "runFrequency": "weekly", "planningDays": 30, "reportLookbackDays": 90, "cycles": 2},
        "approval_settings": {"autoApprovalEnabled": True, "autoApprovalLimit": 700, "allowPartialPurchase": True, "maxAutoDelayProbability": 0.35},
        "report_retrieval": {"use_past_reports": True, "custom_timeframe_days": 90},
    })
    scheduled_dir = EXPECTED_ROOT / "use_case_2_scheduled_auto_retailer"
    if scheduled_dir.exists():
        shutil.rmtree(scheduled_dir)
    print("Running use case 2 - scheduled automatic retailer loop...")
    scheduled_result = run_scheduled_retailer_production(SUPPLY_PATH, OLIST_PATH, scheduled_dir, cycles=2, use_llm=False, base_config=scheduled_config)
    print("  status:", scheduled_result.get("status"))
    for i, cycle in enumerate(scheduled_result.get("cycles", []), start=1):
        print("  stored:", store_result("scheduled", cycle, f"Use Case 2 - Scheduled retailer cycle {i}", scheduled_config)["run_id"])

    # Use case 3: platform service for multiple retailers
    platform_config = normalize_user_input_payload({
        "platform_settings": {"nRetailers": 2, "use_olist_benchmarks": True, "sku_mapping_mode": "category_proxy"},
        "budget_settings": {"budgetAmount": 18000, "cashReserveRatio": 0.15, "maxSpendPerSku": 3500, "minRoi": 0.08},
        "schedule_settings": {"runMode": "platform", "runFrequency": "daily", "planningDays": 30, "reportLookbackDays": 120},
        "approval_settings": {"autoApprovalEnabled": True, "autoApprovalLimit": 900, "allowPartialPurchase": True},
        "report_retrieval": {"use_past_reports": True, "custom_timeframe_days": 120},
    })
    platform_dir = EXPECTED_ROOT / "use_case_3_platform_service"
    if platform_dir.exists():
        shutil.rmtree(platform_dir)
    print("Running use case 3 - platform service...")
    platform_result = run_platform_service_production(SUPPLY_PATH, OLIST_PATH, platform_dir, n_retailers=2, use_llm=False, base_config=platform_config)
    print("  status:", platform_result.get("status"))
    for i, seller in enumerate(platform_result.get("sellers", []), start=1):
        print("  stored:", store_result("platform", seller, f"Use Case 3 - Platform seller {i}", platform_config)["run_id"])

    # Extra demo: custom user input case
    custom_config = normalize_user_input_payload({
        "retailer_settings": {"retailerId": "custom_demo_retailer", "seller_segment": "cosmetics"},
        "budget_settings": {"budgetAmount": 6500, "cashReserveRatio": 0.30, "maxSpendPerSku": 1200, "minRoi": 0.15, "maxDelayProbability": 0.45},
        "schedule_settings": {"runMode": "custom", "runFrequency": "manual", "planningDays": 21, "reportLookbackDays": 60},
        "approval_settings": {"autoApprovalEnabled": True, "autoApprovalLimit": 400, "allowPartialPurchase": True, "maxAutoDelayProbability": 0.25},
        "threshold_settings": {"healthRatioThreshold": 0.25, "defectWarningThreshold": 3.5, "defectBlockThreshold": 5.0},
        "report_retrieval": {"use_past_reports": True, "custom_timeframe_days": 60},
    })
    custom_dir = EXPECTED_ROOT / "custom_demo_case"
    if custom_dir.exists():
        shutil.rmtree(custom_dir)
    print("Running extra custom demo case...")
    custom_result = run_production_workflow(SUPPLY_PATH, OLIST_PATH, custom_dir, config=custom_config, use_llm=False, run_id="expected_custom_demo")
    print("  status:", custom_result.get("status"))
    print("  stored:", store_result("custom", custom_result, "Custom input demo case", custom_config)["run_id"])

    print("\nDone. Expected outputs:", EXPECTED_ROOT)
    print("Local run database:", OUTPUT_ROOT / "commerceos_run_database.json")
    print("PDF reports:", OUTPUT_ROOT / "report_pdfs")


if __name__ == "__main__":
    main()
