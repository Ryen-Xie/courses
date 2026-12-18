# Detailed Decision Report (2026-05-06T06:04:43)
Retailer: demo_scheduled_retailer

## Configuration
```json
{
  "retailer_id": "demo_scheduled_retailer",
  "run_mode": "scheduled",
  "planning_period_days": 30,
  "run_frequency": "weekly",
  "report_lookback_days": 90,
  "budget_amount": 9000.0,
  "cash_reserve_ratio": 0.25,
  "max_spend_per_sku": 2200.0,
  "min_roi_threshold": 0.1,
  "max_delay_probability": 0.6,
  "risk_tolerance": "medium",
  "auto_approval_enabled": true,
  "auto_approval_limit": 700.0,
  "max_auto_delay_probability": 0.35,
  "max_auto_external_risk": "Medium",
  "health_ratio_threshold": 0.3,
  "quality_defect_block_threshold": 5.0,
  "quality_defect_warning_threshold": 3.5,
  "holding_cost_rate": 0.25,
  "ordering_cost": 50.0,
  "service_fee_ratio": 0.05,
  "service_cost_ratio": 0.02,
  "allow_partial_purchase": true,
  "random_seed": 101
}
```

## SKU Decisions
### SKU47 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 46
- Purchase time: Delay 7 days
- Allocated budget: 1319.82
- Expected profit: 3082.94
- External risk: Medium (feasibility=0.71)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=69, EOQ=61.7, max useful qty=90, unit profit=67.02, expected ROI=2.34.
- External analysis: Risk=0.29: lead=0.53, carrier=0.30, mode=0.20, olist_delay=0.04, event=0.24. Retrieved context: logistics providers report stable operations for Rail shipments through Route A | clear weather and normal road conditions reported around Kolkata on Route B

### SKU34 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 52
- Purchase time: Delay 10 days
- Allocated budget: 612.24
- Expected profit: 1336.08
- External risk: Medium (feasibility=0.70)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=47, EOQ=80.2, max useful qty=69, unit profit=25.69, expected ROI=1.47.
- External analysis: Risk=0.30: lead=0.73, carrier=0.10, mode=0.35, olist_delay=0.04, event=0.10. Retrieved context: clear weather and normal road conditions reported around Chennai on Route B | clear weather and normal road conditions reported around Chennai on Route C

### SKU62 – Purchase with reduced quantity
- Product type: cosmetics
- Candidate type: Profit Opportunity
- Purchase quantity: 4
- Purchase time: Delay 3 days
- Allocated budget: 113.36
- Expected profit: 177.82
- External risk: Medium (feasibility=0.73)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=23, EOQ=39.2, max useful qty=6, unit profit=44.46, expected ROI=1.57.
- External analysis: Risk=0.27: lead=0.20, carrier=0.60, mode=0.45, olist_delay=0.04, event=0.22. Retrieved context: clear weather and normal road conditions reported around Mumbai on Route C | clear weather and normal road conditions reported around Mumbai on Route B

### SKU32 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 13
- Purchase time: Delay 5 days
- Allocated budget: 471.79
- Expected profit: 557.94
- External risk: Medium (feasibility=0.72)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=69, EOQ=65.1, max useful qty=17, unit profit=42.92, expected ROI=1.18.
- External analysis: Risk=0.28: lead=0.38, carrier=0.60, mode=0.35, olist_delay=0.04, event=0.07. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route B | clear weather and normal road conditions reported around Kolkata on Route C

### SKU84 – Purchase with reduced quantity
- Product type: haircare
- Candidate type: Profit Opportunity
- Purchase quantity: 1
- Purchase time: Delay 11 days
- Allocated budget: 42.19
- Expected profit: 46.91
- External risk: Medium (feasibility=0.70)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=51, EOQ=52.8, max useful qty=1, unit profit=46.91, expected ROI=1.11.
- External analysis: Risk=0.30: lead=0.80, carrier=0.10, mode=0.10, olist_delay=0.04, event=0.14. Retrieved context: clear weather and normal road conditions reported around Chennai on Route B | clear weather and normal road conditions reported around Chennai on Route C

### SKU89 – Purchase
- Product type: cosmetics
- Candidate type: Profit Opportunity
- Purchase quantity: 3
- Purchase time: Within 3 days
- Allocated budget: 169.60
- Expected profit: 123.68
- External risk: Low (feasibility=0.80)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=12, EOQ=24.4, max useful qty=3, unit profit=41.23, expected ROI=0.73.
- External analysis: Risk=0.20: lead=0.20, carrier=0.30, mode=0.20, olist_delay=0.04, event=0.24. Retrieved context: logistics providers report stable operations for Rail shipments through Route A | clear weather and normal road conditions reported around Kolkata on Route B

### SKU75 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 2
- Purchase time: Delay 10 days
- Allocated budget: 101.08
- Expected profit: 84.92
- External risk: Medium (feasibility=0.66)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=9, EOQ=21.7, max useful qty=2, unit profit=42.46, expected ROI=0.84.
- External analysis: Risk=0.34: lead=0.67, carrier=0.60, mode=0.10, olist_delay=0.04, event=0.14. Retrieved context: clear weather and normal road conditions reported around Chennai on Route B | clear weather and normal road conditions reported around Chennai on Route C

### SKU51 – Purchase
- Product type: haircare
- Candidate type: Profit Opportunity
- Purchase quantity: 3
- Purchase time: Within 3 days
- Allocated budget: 56.92
- Expected profit: 23.18
- External risk: Low (feasibility=0.86)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=13, EOQ=48.7, max useful qty=3, unit profit=7.73, expected ROI=0.41.
- External analysis: Risk=0.14: lead=0.11, carrier=0.10, mode=0.35, olist_delay=0.04, event=0.07. Retrieved context: clear weather and normal road conditions reported around Bangalore on Route B | clear weather and normal road conditions reported around Bangalore on Route C

### SKU9 – Reduce due to budget
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 39
- Purchase time: Delay 8 days
- Allocated budget: 2149.85
- Expected profit: 346.77
- External risk: Medium (feasibility=0.71)
- HITL required: True
- Reason: Budget allowed 39/59 units
- Internal analysis: Expected sales=82, EOQ=79.0, max useful qty=111, unit profit=8.89, expected ROI=0.16.
- External analysis: Risk=0.29: lead=0.62, carrier=0.10, mode=0.20, olist_delay=0.04, event=0.25. Retrieved context: heavy rain and flooding may slow Rail deliveries around Chennai on Route B | clear weather and normal road conditions reported around Chennai on Route B

### SKU77 – Purchase with reduced quantity
- Product type: haircare
- Candidate type: Profit Opportunity
- Purchase quantity: 6
- Purchase time: Delay 10 days
- Allocated budget: 298.40
- Expected profit: 46.30
- External risk: Medium (feasibility=0.68)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=31, EOQ=51.2, max useful qty=8, unit profit=7.72, expected ROI=0.16.
- External analysis: Risk=0.32: lead=0.71, carrier=0.30, mode=0.35, olist_delay=0.04, event=0.07. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route B | clear weather and normal road conditions reported around Kolkata on Route C

### SKU95 – Reduce due to budget
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 20
- Purchase time: Delay 6 days
- Allocated budget: 1350.42
- Expected profit: 207.66
- External risk: Medium (feasibility=0.73)
- HITL required: True
- Reason: Budget allowed 20/38 units
- Internal analysis: Expected sales=48, EOQ=58.7, max useful qty=50, unit profit=10.38, expected ROI=0.15.
- External analysis: Risk=0.27: lead=0.51, carrier=0.30, mode=0.10, olist_delay=0.04, event=0.22. Retrieved context: clear weather and normal road conditions reported around Mumbai on Route C | clear weather and normal road conditions reported around Mumbai on Route B

### SKU18 – Reduce due to budget
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 2
- Purchase time: Delay 6 days
- Allocated budget: 62.89
- Expected profit: 9.99
- External risk: Medium (feasibility=0.69)
- HITL required: True
- Reason: Budget allowed 2/40 units
- Internal analysis: Expected sales=49, EOQ=82.5, max useful qty=53, unit profit=5.00, expected ROI=0.15.
- External analysis: Risk=0.31: lead=0.40, carrier=0.60, mode=0.45, olist_delay=0.04, event=0.14. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route B | clear weather and normal road conditions reported around Kolkata on Route C

### SKU16 – Hold
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 0
- Purchase time: No purchase
- Allocated budget: 0.00
- Expected profit: -0.00
- External risk: N/A
- HITL required: False
- Reason: Rejected by Agent 2 internal economic analysis
- Internal analysis: Expected sales=22, EOQ=37.1, max useful qty=22, unit profit=-73.75, expected ROI=-0.91.
- External analysis: nan

### SKU24 – Hold
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 0
- Purchase time: No purchase
- Allocated budget: 0.00
- Expected profit: -0.00
- External risk: N/A
- HITL required: False
- Reason: Rejected by Agent 2 internal economic analysis
- Internal analysis: Expected sales=15, EOQ=40.8, max useful qty=18, unit profit=-45.97, expected ROI=-0.77.
- External analysis: nan

### SKU57 – Hold
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 0
- Purchase time: No purchase
- Allocated budget: 0.00
- Expected profit: -0.00
- External risk: N/A
- HITL required: False
- Reason: Rejected by Agent 2 internal economic analysis
- Internal analysis: Expected sales=17, EOQ=34.4, max useful qty=16, unit profit=-27.68, expected ROI=-0.36.
- External analysis: nan

### SKU78 – Hold
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 0
- Purchase time: No purchase
- Allocated budget: 0.00
- Expected profit: -0.00
- External risk: N/A
- HITL required: False
- Reason: Rejected by Agent 2 internal economic analysis
- Internal analysis: Expected sales=83, EOQ=71.2, max useful qty=86, unit profit=-73.29, expected ROI=-0.92.
- External analysis: nan
