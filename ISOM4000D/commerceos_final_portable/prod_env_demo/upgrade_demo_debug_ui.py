"""Rebuild demo_data.js from complete notebook output folders.

Run this from the website folder if stored debug mode is missing Agent 1/2/3
outputs for scheduled/platform use cases.

    python upgrade_demo_debug_ui.py

The script searches upward for the ISOM4000D Project folder and scans common
ChatGPT output folders. It embeds full CSV/JSON/markdown outputs for manual,
scheduled, and platform use cases into demo_data.js.
"""
from __future__ import annotations
from pathlib import Path
import csv, json, re, shutil
from datetime import datetime

ROOT = Path(__file__).resolve().parent
MAX_TS_ROWS = 2500
MAX_TABLE_ROWS = 200

def read_csv_records(path: Path, max_rows: int | None = MAX_TABLE_ROWS):
    if not path.exists(): return []
    rows=[]
    with path.open('r', encoding='utf-8-sig', newline='') as f:
        reader=csv.DictReader(f)
        for i,row in enumerate(reader):
            if max_rows is not None and i>=max_rows: break
            clean={}
            for k,v in row.items():
                if v is None or str(v).strip()=="": clean[k]=None; continue
                s=str(v)
                try:
                    if re.fullmatch(r'-?\d+', s.strip()): clean[k]=int(s)
                    elif re.fullmatch(r'-?\d+\.\d+(e-?\d+)?', s.strip(), flags=re.I): clean[k]=float(s)
                    else: clean[k]=s
                except Exception: clean[k]=s
            rows.append(clean)
    return rows

def read_json(path: Path, default=None):
    if default is None: default={}
    if not path.exists(): return default
    try: return json.loads(path.read_text(encoding='utf-8'))
    except Exception: return default

def read_text(path: Path):
    return path.read_text(encoding='utf-8', errors='replace') if path.exists() else ''

def find_project_root(start: Path):
    """Find nearest portable project root.

    Supports both:
    - root/supply_chain_data.csv + root/Olist_Brazil_Ecommerce.zip
    - root/data/supply_chain_data.csv + root/data/Olist_Brazil_Ecommerce.zip
    """
    for p in [start, *start.parents]:
        if (p / 'supply_chain_data.csv').exists() and ((p / 'Olist_Brazil_Ecommerce.zip').exists() or (p / 'Olist_Brazil_Ecommerce').exists()):
            return p
        if (p / 'data' / 'supply_chain_data.csv').exists() and ((p / 'data' / 'Olist_Brazil_Ecommerce.zip').exists() or (p / 'data' / 'Olist_Brazil_Ecommerce').exists()):
            return p
    return start.parents[min(4, len(start.parents)-1)]

def score_path(path: Path):
    s=str(path).lower(); score=0
    for token,val in [('expected_outputs',120),('final_complete_agentic_workflow_package',100),('complete_outputs',90),('checked_agentic_workflow_outputs_bundle',50),('final_agentic_checked_outputs',40),('final_notebook_outputs',20),('stored_runs',5),('live_outputs',10)]:
        if token in s: score+=val
    return score

def locate_output_dirs(project_root: Path):
    search_roots=[project_root/'chatgpt', project_root]
    run_dirs=[]
    for base in search_roots:
        if not base.exists(): continue
        for p in base.rglob('*'):
            if p.is_dir() and (p/'04_agent4_final_decisions.csv').exists(): run_dirs.append(p)
    if not run_dirs: raise RuntimeError('No folders with 04_agent4_final_decisions.csv found.')
    manual=sorted([p for p in run_dirs if 'manual' in str(p).lower()] or run_dirs, key=score_path, reverse=True)[0]
    sched=[p for p in run_dirs if 'scheduled' in str(p).lower() or p.name.lower().startswith('cycle_')]
    sched_groups={}
    for p in sched: sched_groups.setdefault(p.parent,[]).append(p)
    sched_dirs=[]
    if sched_groups:
        sched_dirs=sorted(sorted(sched_groups.items(), key=lambda x:(score_path(x[0]),len(x[1])), reverse=True)[0][1], key=lambda p:p.name)
    plat=[p for p in run_dirs if 'platform' in str(p).lower() or 'seller_' in p.name.lower()]
    plat_groups={}
    for p in plat: plat_groups.setdefault(p.parent,[]).append(p)
    plat_dirs=[]; plat_parent=None
    if plat_groups:
        plat_parent,plat_dirs=sorted(plat_groups.items(), key=lambda x:(score_path(x[0]),len(x[1])), reverse=True)[0]
        plat_dirs=sorted(plat_dirs, key=lambda p:p.name)
    return manual,sched_dirs,plat_dirs,plat_parent

def build_function_calls(run):
    trace=run.get('trace',{}) or {}; roi=(run.get('roi') or [{}])[0] if isinstance(run.get('roi'),list) else {}
    return [
        {"step":0,"agent":"Setup","function":"load_system_config / normalize_user_input_payload","input":"User config and environment settings","output":"Validated runtime config","status":"completed"},
        {"step":0,"agent":"Setup","function":"load_supply_chain_data","input":"supply_chain_data.csv","output":f"{trace.get('num_skus_screened',len(run.get('supply',[])) or 'all')} SKUs loaded","status":"completed"},
        {"step":0,"agent":"Setup","function":"load_olist_platform_data / build_olist_benchmarks","input":"Olist_Brazil_Ecommerce.zip","output":"Platform benchmark tables built","status":"completed"},
        {"step":0,"agent":"Setup","function":"generate_synthetic_sales_timeseries / retrieve_past_decision_context","input":"Static supply data and report lookback window","output":"Synthetic sales history and report memory context","status":"completed"},
        {"step":1,"agent":"Agent 1","function":"compute_stock_health → detect_replenishment_risk → detect_profit_opportunity → identify_candidates","input":"Inventory, sales, lead-time, quality and opportunity thresholds","output":f"{trace.get('num_candidates',len(run.get('candidates',[])))} candidates routed","status":"completed"},
        {"step":2,"agent":"Agent 2","function":"forecast_expected_sales → compute_eoq_rop_safety_stock → internal_economic_analysis","input":"Candidates, time series, costs, past reports","output":f"{trace.get('num_internal_viable',len(run.get('internal',[])))} internal recommendations","status":"completed"},
        {"step":3,"agent":"Agent 3","function":"map_sku_to_platform_category → retrieve_external_risk_context → score_external_feasibility","input":"Olist benchmarks and external risk corpus","output":f"{trace.get('num_external_audited',len(run.get('external',[])))} feasibility audits","status":"completed"},
        {"step":4,"agent":"Agent 4","function":"score_purchase_candidates → allocate_budget_by_rank → apply_approval_policy","input":"Internal economics, external risk, budget policy","output":f"{len(run.get('final',[]))} final decisions; budget used {roi.get('Budget_Used',roi.get('Total_Cost','—'))}","status":"completed"},
        {"step":5,"agent":"Reports","function":"compute_roi_summary → evaluate_baselines → generate_decision_reports → archive_and_index_reports","input":"Final decisions and all agent logs","output":"ROI, baseline evaluation, executive/detailed reports","status":"completed"},
    ]

def load_run_dir(path: Path, name=None):
    run={
        'name': name or path.name,
        'source_dir': str(path),
        'config': read_json(path/'run_context.json',{}),
        'trace': read_json(path/'workflow_trace.json',{}),
        'supply': read_csv_records(path/'00_supply_data_loaded.csv'),
        'supply_with_benchmarks': read_csv_records(path/'00_supply_with_olist_benchmarks.csv'),
        'olist_benchmarks': read_csv_records(path/'00_olist_benchmarks.csv',80),
        'historical_reports': read_csv_records(path/'00_historical_decision_reports_retrieved_window.csv',80),
        'time_series': read_csv_records(path/'00_synthetic_sales_timeseries.csv',MAX_TS_ROWS),
        'candidates': read_csv_records(path/'01_agent1_candidates.csv'),
        'internal': read_csv_records(path/'02_agent2_internal_analysis.csv'),
        'external': read_csv_records(path/'03_agent3_external_feasibility.csv'),
        'final': read_csv_records(path/'04_agent4_final_decisions.csv'),
        'roi': read_csv_records(path/'05_roi_summary.csv',10),
        'evaluation': read_csv_records(path/'06_evaluation_baselines.csv',20),
        'dynamic_policy': read_csv_records(path/'07_dynamic_budget_policy_proposal.csv',20),
        'agent_json': {'agent1':read_json(path/'agent1_output.json',{}),'agent2':read_json(path/'agent2_output.json',{}),'agent3':read_json(path/'agent3_output.json',{}),'agent4':read_json(path/'agent4_output.json',{})},
        'reports': {'executive':read_text(path/'executive_summary_report.md'),'detailed':read_text(path/'detailed_decision_report.md')},
        'llm_audit': read_json(path/'production_llm_audit.json',{}),
    }
    run['function_calls']=build_function_calls(run)
    return run

def main():
    project_root=find_project_root(ROOT)
    manual_dir,scheduled_dirs,platform_dirs,platform_parent=locate_output_dirs(project_root)
    print('Project root:',project_root)
    print('Manual:',manual_dir)
    print('Scheduled:',scheduled_dirs)
    print('Platform:',platform_dirs)
    demo={'generated_at':datetime.now().strftime('%Y-%m-%d %H:%M:%S'),'manual':load_run_dir(manual_dir,'manual'),
          'scheduled':{'summary':[], 'cycles':[load_run_dir(d,f'cycle_{i+1}') for i,d in enumerate(scheduled_dirs)]},
          'platform':{'summary':[], 'dashboard':{}, 'sellers':[dict(load_run_dir(d,d.name), retailer_id=d.name) for d in platform_dirs]}}
    if scheduled_dirs:
        parent=scheduled_dirs[0].parent
        for f in ['scheduled_loop_summary.csv','scheduled_production_summary.csv']:
            if (parent/f).exists(): demo['scheduled']['summary']=read_csv_records(parent/f,50); break
    if platform_parent:
        for f in ['platform_multi_retailer_summary.csv','platform_service_dashboard.csv']:
            if (platform_parent/f).exists(): demo['platform']['summary']=read_csv_records(platform_parent/f,50); break
        demo['platform']['dashboard']=read_json(platform_parent/'platform_dashboard_summary.json',{})
    out=ROOT/'demo_data.js'
    if out.exists(): shutil.copy2(out, ROOT/f"demo_data.backup_{datetime.now().strftime('%Y%m%d_%H%M%S')}.js")
    out.write_text('window.DEMO_DATA = '+json.dumps(demo,indent=2,ensure_ascii=False)+';\n', encoding='utf-8')
    print('Wrote',out)

if __name__=='__main__': main()
