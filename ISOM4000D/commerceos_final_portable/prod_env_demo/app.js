const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const state = {
  case: 'manual', view: 'home', tab: 'agent4', cycleIndex: 0, approvals: {},
  livePayload: null, loading: false, history: [], reports: [], selectedReportUrl: '', selectedReportLabel: ''
};

function money(v){ if(v===null||v===undefined||Number.isNaN(Number(v))) return '—'; return '$'+Number(v).toLocaleString(undefined,{maximumFractionDigits:0}); }
function pct(v){ if(v===null||v===undefined||Number.isNaN(Number(v))) return '—'; return (Number(v)*100).toFixed(1)+'%'; }
function fmt(v){ if(v===null||v===undefined) return '—'; if(typeof v==='number') return Number.isInteger(v)?v.toLocaleString():v.toLocaleString(undefined,{maximumFractionDigits:3}); if(typeof v==='boolean') return v?'<span class="badge orange">true</span>':'<span class="badge green">false</span>'; const s=String(v); return s.length>180?s.slice(0,180)+'…':s; }
function execMode(){ return document.querySelector('input[name="execMode"]:checked')?.value || 'debug'; }
function stateLabel(){ return state.case==='manual'?'Manual individual retailer':state.case==='scheduled'?'Scheduled automatic retailer':state.case==='platform'?'E-commerce platform service':'Custom setup'; }

function selectedUseCasePreset(){
  const base = {
    retailer_settings:{ retailerId: state.case==='platform'?'platform_service_demo':'demo_retailer', seller_segment: state.case },
    budget_settings:{ budgetAmount: state.case==='platform'?18000:12000, cashReserveRatio: state.case==='scheduled'?0.25:0.20, maxSpendPerSku: state.case==='platform'?3500:2500, minRoi:0.10, maxDelayProbability:0.60 },
    schedule_settings:{ runMode: state.case, runFrequency: state.case==='manual'?'manual':state.case==='scheduled'?'weekly':'daily', planningDays:30, reportLookbackDays: state.case==='scheduled'?90:180, reportWindowCount:Number($('#reportWindowCount')?.value||5) },
    approval_settings:{ autoApprovalEnabled: state.case!=='manual', autoApprovalLimit: state.case==='platform'?900:500, maxAutoDelayProbability:0.35, maxAutoExternalRisk:'Medium', allowPartialPurchase:true },
    threshold_settings:{ healthRatioThreshold:0.30, defectWarningThreshold:3.5, defectBlockThreshold:5.0, holdingCostRate:0.25, orderingCost:50, serviceFeeRatio:0.05, serviceCostRatio:0.02 },
    evaluation_metrics:{ objective:'risk_adjusted_expected_profit', track:['total_profit','seller_roi','platform_roi','budget_used','hitl_rate','stockout_risk_reduction'] },
    dynamic_budget_policy:{ enabled:false, requires_human_validation:true, method:'history_based_recommendation' },
    report_retrieval:{ use_past_reports:true, custom_timeframe_days: state.case==='scheduled'?90:180, max_reports:Number($('#reportWindowCount')?.value||5) },
    debug:{ autofilled:true, note:'Website demo payload; backend normalizes all aliases and nested groups.' }
  };
  if(state.case==='scheduled') base.schedule_settings.cycles = Number($('#cycles')?.value||3);
  if(state.case==='platform') base.platform_settings = { nRetailers:Number($('#nRetailers')?.value||3), use_olist_benchmarks:true, sku_mapping_mode:'category_proxy' };
  return base;
}
function mergeDeep(target, source){ for(const [k,v] of Object.entries(source||{})){ if(v && typeof v==='object' && !Array.isArray(v) && target[k] && typeof target[k]==='object' && !Array.isArray(target[k])) mergeDeep(target[k],v); else target[k]=v; } return target; }
function parseAdvancedConfig(){ const txt=$('#advancedConfigJson')?.value?.trim(); if(!txt) return {}; try{return JSON.parse(txt);}catch(e){throw new Error('Advanced JSON is invalid: '+e.message);} }
function fillAdvancedPreset(){ if($('#advancedConfigJson')) $('#advancedConfigJson').value=JSON.stringify(selectedUseCasePreset(),null,2); }

function normalizePayload(p){
  if(!p) return {final:[], roi:[{}], candidates:[], internal:[], external:[], evaluation:[], reports:{}, trace:{}, llm_audit:{}, function_calls:[], time_series:[]};
  const q = {...p};
  if(q.agent4 || q.agent1){
    q.final = q.agent4 || q.final || [];
    q.candidates = q.agent1 || q.candidates || [];
    q.internal = q.agent2 || q.internal || [];
    q.external = q.agent3 || q.external || [];
    q.roi = Array.isArray(q.roi) ? q.roi : [q.roi || {}];
  }
  q.final = q.final || [];
  q.candidates = q.candidates || [];
  q.internal = q.internal || [];
  q.external = q.external || [];
  q.evaluation = q.evaluation || [];
  q.roi = Array.isArray(q.roi) ? q.roi : [q.roi || {}];
  q.reports = q.reports || {};
  q.trace = q.trace || {};
  q.llm_audit = q.llm_audit || {};
  q.function_calls = q.function_calls || [];
  q.time_series = q.time_series || q.synthetic_timeseries || q.synthetic_sales_timeseries || [];
  q.supply = q.supply || [];
  q.historical_reports = q.historical_reports || [];
  return q;
}
function debugData(){
  if(!window.DEMO_DATA) return normalizePayload({});
  if(state.case==='manual') return normalizePayload(DEMO_DATA.manual);
  if(state.case==='scheduled') return normalizePayload((DEMO_DATA.scheduled?.cycles||[])[state.cycleIndex] || (DEMO_DATA.scheduled?.cycles||[])[0] || {});
  if(state.case==='platform') return normalizePayload((DEMO_DATA.platform?.sellers||[])[state.cycleIndex] || (DEMO_DATA.platform?.sellers||[])[0] || {});
  return normalizePayload(DEMO_DATA.manual || {});
}
function activeData(){
  if(state.livePayload){
    if(state.case==='scheduled' && state.livePayload.all_cycles){ return normalizePayload(state.livePayload.all_cycles[state.cycleIndex] || state.livePayload.all_cycles[0]); }
    if(state.case==='platform' && state.livePayload.all_sellers){ return normalizePayload(state.livePayload.all_sellers[state.cycleIndex] || state.livePayload.all_sellers[0]); }
    return normalizePayload(state.livePayload);
  }
  return debugData();
}
function setView(view){ state.view=view; $$('.view').forEach(v=>v.classList.toggle('active',v.id===view)); $$('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===view)); render(); }
function setCase(c){ state.case=c; state.cycleIndex=0; state.livePayload=null; state.approvals={}; if($('#advancedConfigJson')) $('#advancedConfigJson').value=''; fillConfig(); render(); }

function fillConfig(){
  const cfg=selectedUseCasePreset();
  $('#configUsecasePill').textContent=stateLabel();
  $('#retailerId').value=cfg.retailer_settings.retailerId;
  $('#runMode').value=state.case==='custom'?'manual':state.case;
  $('#runFrequency').value=cfg.schedule_settings.runFrequency;
  $('#planningDays').value=cfg.schedule_settings.planningDays;
  $('#lookbackDays').value=cfg.schedule_settings.reportLookbackDays;
  $('#budgetAmount').value=cfg.budget_settings.budgetAmount;
  $('#cashReserve').value=cfg.budget_settings.cashReserveRatio;
  $('#maxSpendSku').value=cfg.budget_settings.maxSpendPerSku;
  $('#minRoi').value=cfg.budget_settings.minRoi;
  $('#riskTolerance').value=state.case==='platform'?'medium':'medium';
  $('#autoApproval').value=String(cfg.approval_settings.autoApprovalEnabled);
  $('#autoApprovalLimit').value=cfg.approval_settings.autoApprovalLimit;
  $('#cycles').value=cfg.schedule_settings.cycles||3;
  $('#nRetailers').value=cfg.platform_settings?.nRetailers||3;
  if($('#reportWindowCount')) $('#reportWindowCount').value=cfg.report_retrieval.max_reports || 5;
}
function readConfig(){
  const base={
    retailer_settings:{retailerId:$('#retailerId').value},
    schedule_settings:{runMode:$('#runMode').value,runFrequency:$('#runFrequency').value,planningDays:Number($('#planningDays').value||30),reportLookbackDays:Number($('#lookbackDays').value||180), reportWindowCount:Number($('#reportWindowCount')?.value||5)},
    budget_settings:{budgetAmount:Number($('#budgetAmount').value||12000), cashReserveRatio:Number($('#cashReserve').value||0.2), maxSpendPerSku:Number($('#maxSpendSku').value||2500), minRoi:Number($('#minRoi').value||0.1)},
    approval_settings:{autoApprovalEnabled:$('#autoApproval').value==='true', autoApprovalLimit:Number($('#autoApprovalLimit').value||500)},
    threshold_settings:{healthRatioThreshold:0.30, defectWarningThreshold:3.5, defectBlockThreshold:5.0},
    report_retrieval:{use_past_reports:true, custom_timeframe_days:Number($('#lookbackDays').value||180), max_reports:Number($('#reportWindowCount')?.value||5)}
  };
  return mergeDeep(base, parseAdvancedConfig());
}

function renderStateSummary(){ const d=activeData(); const roi=(d.roi&&d.roi[0])||{}; const final=d.final||[]; $('#stateSummary').innerHTML=`<dt>Selected use case</dt><dd>${stateLabel()}</dd><dt>Execution mode</dt><dd>${execMode()==='live'?'Live backend API':'Stored debug output'}</dd><dt>Decision rows</dt><dd>${final.length}</dd><dt>Total profit</dt><dd>${money(roi.Total_Profit)}</dd><dt>Budget used</dt><dd>${money(roi.Budget_Used||roi.Total_Cost)}</dd><dt>HITL cases</dt><dd>${roi.Num_HITL ?? final.filter(r=>['YES','True',true,1].includes(r.HITL_Required)).length}</dd>`; }
function inventoryKpis(d){ const roi=(d.roi&&d.roi[0])||{}; return [
  ['SKUs screened', d.trace?.num_skus_screened ?? ((d.supply||[]).length || '—')],
  ['Candidates', d.trace?.num_candidates ?? (d.candidates||[]).length],
  ['Internal viable', d.trace?.num_internal_viable ?? (d.internal||[]).filter(r=>r.internal_viable!==false).length],
  ['External audited', d.trace?.num_external_audited ?? (d.external||[]).length],
  ['Budget used', money(roi.Budget_Used||roi.Total_Cost)],
  ['Expected profit', money(roi.Total_Profit)]
]; }
function simpleBars(items){ const max=Math.max(1,...items.map(x=>Number(x[1])||0)); return '<div class="bar-list">'+items.map(([k,v])=>`<div class="bar-row"><span>${k}</span><div><i style="width:${Math.max(5,(Number(v)||0)/max*100)}%"></i></div><b>${fmt(v)}</b></div>`).join('')+'</div>'; }
function candidateBreakdown(d){ const counts={}; (d.candidates||[]).forEach(r=>{ const k=r.candidate_type||r.Candidate_Type||r.Product_type||r['Product type']||'Candidate'; counts[k]=(counts[k]||0)+1; }); return Object.entries(counts).length?Object.entries(counts):[['No candidates',0]]; }
function seriesChart(d){
  let ts=d.time_series||[]; if(!ts.length) return '<p class="muted">Synthetic time-series data not embedded for this run. Rebuild debug data or run live mode.</p>';
  const byDate={}; ts.forEach(r=>{ const key=(r.date||r.Date||'').slice(0,10); if(!key) return; byDate[key]=(byDate[key]||0)+Number(r.units_sold||r.Units_Sold||0); });
  const points=Object.entries(byDate).sort((a,b)=>a[0].localeCompare(b[0])).slice(-16);
  const max=Math.max(1,...points.map(p=>p[1]));
  return '<div class="series-bars">'+points.map(([date,val])=>`<div class="series-col" title="${date}: ${val} units"><i style="height:${Math.max(6,val/max*100)}%"></i><span>${date.slice(5)}</span></div>`).join('')+'</div><p class="muted">Accelerated walk-forward preview: latest synthetic weekly sales points by date.</p>';
}
function pendingTable(d){ const pending=(d.final||[]).filter(r=>['YES','True',true,1].includes(r.HITL_Required)).slice(0,6); return pending.length?table(pending,['SKU','Final_Decision','Purchase_Quantity','Expected_Cost','Allocated_Budget','Budget_Remaining_After_SKU','Risk_Level','Decision_Reason'],6):'<p>No pending HITL decisions for the current run.</p>'; }
function renderDashboard(){
  const d=activeData();
  $('#dashboardKpis').innerHTML=inventoryKpis(d).map(([k,v])=>`<div class="kpi"><span>${k}</span><strong>${v}</strong></div>`).join('');
  $('#inventoryBars').innerHTML=simpleBars(candidateBreakdown(d));
  $('#timeSeriesPanel').innerHTML=seriesChart(d);
  $('#pendingPanel').innerHTML=pendingTable(d);
  const hist=state.history||[];
  $('#historyPanel').innerHTML=hist.length?table(hist.map(r=>({created_at:r.created_at,use_case:r.use_case,name:r.name,total_profit:r.summary?.total_profit,budget_used:r.summary?.budget_used,num_hitl:r.summary?.num_hitl})),['created_at','use_case','name','total_profit','budget_used','num_hitl'],8):'<p>No saved live/custom runs yet. Run live mode or save a debug run to create local database records.</p>';
}
function workflowSteps(){ const d=activeData(); const trace=d.trace||{}; const roi=(d.roi&&d.roi[0])||{}; return [ {n:1,t:'Inventory screening',p:`Screened ${trace.num_skus_screened ?? ((d.supply||[]).length || 'all')} SKUs for replenishment risk, opportunity, and quality warnings.`,cls:'done'}, {n:2,t:'Candidate routing',p:`${trace.num_candidates ?? (d.candidates||[]).length} candidates routed to deeper internal analysis.`,cls:(trace.num_candidates||(d.candidates||[]).length||0)>0?'done':'reject'}, {n:3,t:'Internal forecasting',p:`${trace.num_internal_viable ?? (d.internal||[]).length} viable SKUs after expected sales, EOQ/ROP, profit and ROI checks.`,cls:'done'}, {n:4,t:'External feasibility',p:`${trace.num_external_audited ?? (d.external||[]).length} SKUs audited with Olist benchmarks and external context.`,cls:'done'}, {n:5,t:'Budget allocation',p:`Budget used ${money(roi.Budget_Used||roi.Total_Cost)}. Final actions allocate budget by risk-adjusted ROI.`,cls:'done'}, {n:6,t:'Approval & reports',p:`${roi.Num_HITL ?? 0} HITL cases. Reports archived for future retrieval.`,cls:(roi.Num_HITL||0)>0?'warn':'done'} ]; }
function deriveFunctionCalls(d){
  if(d.function_calls && d.function_calls.length) return d.function_calls;
  const trace=d.trace||{}, roi=(d.roi&&d.roi[0])||{};
  return [
    {step:0,agent:'Setup',function:'load_system_config / normalize_user_input_payload',input:'User config',output:'Runtime settings normalized'},
    {step:0,agent:'Setup',function:'load_supply_chain_data',input:'supply_chain_data.csv',output:`${trace.num_skus_screened ?? 'all'} SKUs loaded`},
    {step:0,agent:'Setup',function:'load_olist_platform_data / build_olist_benchmarks',input:'Olist_Brazil_Ecommerce.zip',output:'Platform benchmark tables built'},
    {step:0,agent:'Setup',function:'generate_synthetic_sales_timeseries / retrieve_past_decision_context',input:'Static dataset + report window',output:'Synthetic time series + report memory context'},
    {step:1,agent:'Agent 1',function:'compute_stock_health → detect_replenishment_risk → detect_profit_opportunity → identify_candidates',input:'SKU inventory, sales, quality thresholds',output:`${trace.num_candidates ?? (d.candidates||[]).length} candidates routed`},
    {step:2,agent:'Agent 2',function:'forecast_expected_sales → compute_eoq_rop_safety_stock → internal_economic_analysis',input:'Candidates, synthetic time series, past reports',output:`${trace.num_internal_viable ?? (d.internal||[]).length} internally viable rows`},
    {step:3,agent:'Agent 3',function:'retrieve_external_risk_context → score_external_feasibility',input:'Olist benchmarks, risk corpus, internal recommendations',output:`${trace.num_external_audited ?? (d.external||[]).length} external audits`},
    {step:4,agent:'Agent 4',function:'score_purchase_candidates → allocate_budget_by_rank → apply_approval_policy',input:'Budget, risk and purchase candidates',output:`Budget used ${money(roi.Budget_Used||roi.Total_Cost)}; HITL ${roi.Num_HITL ?? 0}`},
    {step:5,agent:'Reports',function:'compute_roi_summary → evaluate_baselines → generate_decision_reports → archive_and_index_reports',input:'Final decisions and agent logs',output:'Executive report, detailed report, archive metadata'}
  ];
}
function renderFunctionCalls(d){ const calls=deriveFunctionCalls(d); return `<div class="table-wrap"><table><thead><tr><th>#</th><th>Agent</th><th>Function</th><th>Input</th><th>Output</th><th>Status</th></tr></thead><tbody>${calls.map((c,i)=>`<tr><td>${i+1}</td><td>${fmt(c.agent)}</td><td><code>${fmt(c.function)}</code></td><td>${fmt(c.input)}</td><td>${fmt(c.output)}</td><td>${fmt(c.status||'completed')}</td></tr>`).join('')}</tbody></table></div>`; }
function renderWorkflow(animated=false){ const steps=workflowSteps(); $('#flowSteps').innerHTML=steps.map((s,i)=>`<div class="step ${animated?'waiting':s.cls}" data-i="${i}"><div class="num">${s.n}</div><h3>${s.t}</h3><p>${s.p}</p></div>`).join(''); if(animated){ $$('.step').forEach((el,i)=>setTimeout(()=>{el.classList.remove('waiting');el.classList.add(steps[i].cls);},250*i)); } const d=activeData(); $('#functionTrace').innerHTML=renderFunctionCalls(d); $('#workflowTrace').textContent=JSON.stringify(d.trace||{},null,2); $('#llmAudit').textContent=JSON.stringify(d.llm_audit||{},null,2); }
function setupCycleSelect(){ const sel=$('#resultsCycleSelect'); let opts='<option value="0">Current run</option>'; const live=state.livePayload; if(live && state.case==='scheduled' && live.all_cycles){ opts=live.all_cycles.map((c,i)=>`<option value="${i}">${c.name||'cycle '+(i+1)}</option>`).join(''); } else if(live && state.case==='platform' && live.all_sellers){ opts=live.all_sellers.map((s,i)=>`<option value="${i}">${s.retailer_id||s.name||'seller '+(i+1)}</option>`).join(''); } else if(!live && state.case==='scheduled'){ opts=(DEMO_DATA.scheduled?.cycles||[]).map((c,i)=>`<option value="${i}">${c.name||'cycle '+(i+1)}</option>`).join(''); } else if(!live && state.case==='platform'){ opts=(DEMO_DATA.platform?.sellers||[]).map((s,i)=>`<option value="${i}">${s.retailer_id||s.name||'seller '+(i+1)}</option>`).join(''); } sel.innerHTML=opts; sel.value=Math.min(state.cycleIndex, sel.options.length-1); }
function table(records,cols=null,max=80){ if(!records||records.length===0) return '<p class="note">No records found for this tab. For stored debug mode, run <code>python upgrade_demo_debug_ui.py</code> from this folder to rebuild full debug data from notebook output folders. For live/custom mode, run the workflow first.</p>'; cols=cols||Object.keys(records[0]).slice(0,10); return `<div class="table-wrap"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${records.slice(0,max).map(r=>'<tr>'+cols.map(c=>`<td>${fmt(r[c])}</td>`).join('')+'</tr>').join('')}</tbody></table></div>`; }
function renderResults(){ setupCycleSelect(); const d=activeData(); let html=''; if(state.tab==='agent1') html=table(d.candidates,['SKU','Product type','candidate_type','candidate_severity','send_to_agent2','health_ratio','candidate_reason']); if(state.tab==='agent2') html=table(d.internal,['SKU','expected_sales_units','Recommended_Qty_PreBudget','expected_profit','expected_roi','internal_viable','internal_priority','HITL_Internal','internal_reason']); if(state.tab==='agent3') html=table(d.external,['SKU','mapped_olist_category','Feasibility_Score','Risk_Level','Delay_Probability','Recommended_Delay_Days','HITL_External','External_Reason']); if(state.tab==='agent4') html=table(d.final,['SKU','Final_Decision','Purchase_Quantity','Purchase_Time','Expected_Cost','Allocated_Budget','Budget_Remaining_After_SKU','Expected_Profit','Seller_ROI','Risk_Level','HITL_Required','Auto_Execute','Decision_Reason','explanation']); if(state.tab==='roi'){ const roi=(d.roi&&d.roi[0])||{}; html=`<div class="kpis"><div class="kpi"><span>Total profit</span><strong>${money(roi.Total_Profit)}</strong></div><div class="kpi"><span>Budget used</span><strong>${money(roi.Budget_Used||roi.Total_Cost)}</strong></div><div class="kpi"><span>Budget remaining</span><strong>${money(roi.Budget_Remaining)}</strong></div><div class="kpi"><span>Seller ROI</span><strong>${pct(roi.Seller_ROI)}</strong></div></div>`; html+='<h3>Evaluation baselines</h3>'+table(d.evaluation,['strategy','expected_profit','expected_cost','roi','budget_used']); if(d.scheduled_summary?.length) html+='<h3>Scheduled summary</h3>'+table(d.scheduled_summary); if(d.platform_dashboard?.length) html+='<h3>Platform dashboard</h3>'+table(d.platform_dashboard); } $('#resultContent').innerHTML=html; }
function renderApproval(){ const d=activeData(); const final=d.final||[]; const roi=(d.roi&&d.roi[0])||{}; const budget=roi.Budget_Used||roi.Total_Cost; const remaining=roi.Budget_Remaining; const needs=final.filter(r=>['YES','True',true,1].includes(r.HITL_Required)); if(!needs.length){ $('#approvalList').innerHTML='<div class="panel"><p>No HITL cases in this run.</p></div>'; return; } $('#approvalList').innerHTML=needs.map(r=>{ const key=`${state.case}-${state.cycleIndex}-${r.SKU}`; const status=state.approvals[key]||'pending'; return `<div class="approval-card"><h3>${r.SKU} <span class="badge ${status==='approved'?'green':status==='rejected'?'red':'orange'}">${status}</span></h3><div class="approval-metrics"><span>Decision <b>${fmt(r.Final_Decision)}</b></span><span>Qty <b>${fmt(r.Purchase_Quantity||r.Purchase_Size)}</b></span><span>Purchase cost <b>${money(r.Expected_Cost||r.Allocated_Budget)}</b></span><span>Allocated budget <b>${money(r.Allocated_Budget)}</b></span><span>Run budget used <b>${money(budget)}</b></span><span>Budget remaining <b>${money(r.Budget_Remaining_After_SKU||remaining)}</b></span></div><p><strong>Reason:</strong> ${fmt(r.Decision_Reason||r.Final_Reason||'—')}</p><div class="approval-actions"><button class="approve" data-approve="${key}" data-sku="${r.SKU}">Approve</button><button class="reject" data-reject="${key}" data-sku="${r.SKU}">Reject</button></div></div>`; }).join(''); }
function renderReports(){ const r=activeData().reports||{}; $('#executiveReport').textContent=r.executive||r.executive_summary_markdown||r.executive_summary||'No executive report found.'; $('#detailedReport').textContent=r.detailed||r.detailed_report_markdown||r.detailed_decision_report||'No detailed report found.'; const sel=$('#reportPdfSelect'); const opts=(state.reports||[]).map((x,i)=>`<option value="${x.url}">${x.label||x.filename}</option>`).join(''); sel.innerHTML=opts || '<option value="">No saved PDF reports yet</option>'; if(!state.selectedReportUrl && state.reports[0]) state.selectedReportUrl=state.reports[0].url; if(state.selectedReportUrl){ sel.value=state.selectedReportUrl; $('#pdfViewer').src=state.selectedReportUrl; $('#selectedReportLabel').textContent=state.selectedReportLabel||sel.options[sel.selectedIndex]?.textContent||''; } else { $('#pdfViewer').removeAttribute('src'); $('#selectedReportLabel').textContent='Run live mode or save current debug run to generate local PDF reports.'; } }
function render(){ renderStateSummary(); fillConfig(); renderDashboard(); renderWorkflow(false); renderResults(); renderApproval(); renderReports(); }

async function refreshHistory(){ try{ const res=await fetch('/api/history'); const data=await res.json(); state.history=data.runs||[]; }catch(e){ state.history=[]; } }
async function refreshReports(){ try{ const res=await fetch('/api/reports'); const data=await res.json(); state.reports=data.reports||[]; if(state.reports[0]&&!state.selectedReportUrl){state.selectedReportUrl=state.reports[0].url; state.selectedReportLabel=state.reports[0].label;} }catch(e){ state.reports=[]; } renderReports(); renderDashboard(); }
async function validateConfig(){ let body; try{ body={mode:'live',use_case:state.case,use_llm:$('#useLlm').checked,config:readConfig(),cycles:Number($('#cycles').value||3),n_retailers:Number($('#nRetailers').value||3)}; } catch(e){ $('#configValidation').textContent=e.message; return; } try{ const res=await fetch('/api/validate_config',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}); const data=await res.json(); $('#configValidation').textContent=JSON.stringify(data,null,2); }catch(e){ $('#configValidation').textContent='Validation backend not reachable: '+e.message; } }
async function checkBackend(){ try{ const res=await fetch('/api/health'); const data=await res.json(); $('#backendStatus').textContent=JSON.stringify(data,null,2); await refreshHistory(); await refreshReports(); render(); }catch(e){ $('#backendStatus').textContent='Backend not reachable. Use stored debug outputs or run uvicorn server:app --port 8000.'; } }
async function runWorkflow(){ if(execMode()==='debug'){ state.livePayload=null; setView('workflow'); renderWorkflow(true); return; } state.loading=true; $('#backendStatus').textContent='Running live backend workflow...'; const body={ mode:'live', use_case:state.case, use_llm:$('#useLlm').checked, config:readConfig(), cycles:Number($('#cycles').value||3), n_retailers:Number($('#nRetailers').value||3) }; try{ const res=await fetch('/api/run',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}); const data=await res.json(); if(!res.ok) throw new Error(data.detail||'Backend error'); state.livePayload=data; $('#backendStatus').textContent='Live run completed and stored in local database.'; await refreshHistory(); await refreshReports(); setView('workflow'); renderWorkflow(true); }catch(e){ $('#backendStatus').textContent='Live run failed: '+e.message; alert('Live run failed: '+e.message); } finally{ state.loading=false; } }
async function saveCurrentRun(){ try{ const body={use_case:state.case,name:`${stateLabel()} saved from website`,config:readConfig(),payload:activeData()}; const res=await fetch('/api/store_debug',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}); const data=await res.json(); if(!res.ok) throw new Error(data.detail||'store failed'); $('#saveRunStatus').textContent='Saved current run and exported PDF reports: '+data.record.run_id; await refreshHistory(); await refreshReports(); render(); }catch(e){ $('#saveRunStatus').textContent='Could not save current run. Start FastAPI backend first. '+e.message; } }
async function sendApproval(sku, decision){ try{ const runId=activeData().saved_record?.run_id || state.history[0]?.run_id || 'unsaved_current_run'; await fetch('/api/approval',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({run_id:runId, sku, decision})}); await refreshHistory(); }catch(e){} }

$$('.nav-btn').forEach(btn=>btn.addEventListener('click',()=>setView(btn.dataset.view)));
$$('.usecase').forEach(card=>card.addEventListener('click',()=>{setCase(card.dataset.case);setView('config');}));
$('#debugManual').addEventListener('click',()=>{document.querySelector('input[value="debug"]').checked=true;setCase('manual');setView('results');});
$('#debugScheduled').addEventListener('click',()=>{document.querySelector('input[value="debug"]').checked=true;setCase('scheduled');setView('results');});
$('#debugPlatform').addEventListener('click',()=>{document.querySelector('input[value="debug"]').checked=true;setCase('platform');setView('results');});
$('#checkBackend').addEventListener('click',checkBackend);
$('#fillAdvancedPreset')?.addEventListener('click',()=>{fillAdvancedPreset();});
$('#validateConfig')?.addEventListener('click',validateConfig);
$('#runWorkflow').addEventListener('click',runWorkflow);
$('#replayWorkflow').addEventListener('click',()=>renderWorkflow(true));
$('#resultsCycleSelect').addEventListener('change',e=>{state.cycleIndex=Number(e.target.value);render();});
$$('.tab').forEach(t=>t.addEventListener('click',()=>{state.tab=t.dataset.tab; $$('.tab').forEach(x=>x.classList.toggle('active',x===t)); renderResults();}));
document.addEventListener('click',e=>{ if(e.target.dataset.approve){state.approvals[e.target.dataset.approve]='approved';sendApproval(e.target.dataset.sku,'approved');renderApproval();} if(e.target.dataset.reject){state.approvals[e.target.dataset.reject]='rejected';sendApproval(e.target.dataset.sku,'rejected');renderApproval();} });
$('#autoApproveEligible').addEventListener('click',()=>{ (activeData().final||[]).forEach(r=>{ const key=`${state.case}-${state.cycleIndex}-${r.SKU}`; if(r.Auto_Execute===true||r.Auto_Execute==='True') state.approvals[key]='approved'; }); renderApproval(); });
$$('input[name="execMode"]').forEach(r=>r.addEventListener('change',()=>{state.livePayload=null;render();}));
$('#refreshReports')?.addEventListener('click',refreshReports);
$('#saveCurrentRun')?.addEventListener('click',saveCurrentRun);
$('#reportPdfSelect')?.addEventListener('change',e=>{state.selectedReportUrl=e.target.value; state.selectedReportLabel=e.target.options[e.target.selectedIndex]?.textContent||''; renderReports();});

(async function init(){ fillConfig(); await refreshHistory(); await refreshReports(); render(); })();
