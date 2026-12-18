# Detailed Decision Report (2026-05-06T06:04:42)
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
  "random_seed": 100
}
```

## SKU Decisions
### SKU67 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk + Profit Opportunity
- Purchase quantity: 32
- Purchase time: Delay 6 days
- Allocated budget: 518.58
- Expected profit: 2289.59
- External risk: Medium (feasibility=0.67)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=45, EOQ=50.0, max useful qty=42, unit profit=71.55, expected ROI=4.42.
- External analysis: Risk=0.33: lead=0.40, carrier=0.60, mode=0.45, olist_delay=0.04, event=0.24. Retrieved context: port and warehouse congestion creates shipment delays for Sea logistics near Mumbai | logistics providers report stable operations for Sea shipments through Route B

### SKU47 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 46
- Purchase time: Delay 8 days
- Allocated budget: 1319.82
- Expected profit: 3082.94
- External risk: Medium (feasibility=0.67)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=63, EOQ=61.7, max useful qty=82, unit profit=67.02, expected ROI=2.34.
- External analysis: Risk=0.33: lead=0.53, carrier=0.30, mode=0.20, olist_delay=0.04, event=0.42. Retrieved context: heavy rain and flooding may slow Rail deliveries around Kolkata on Route A | heavy rain and flooding may slow Rail deliveries around Kolkata on Route C

### SKU49 – Purchase with reduced quantity
- Product type: cosmetics
- Candidate type: Profit Opportunity
- Purchase quantity: 2
- Purchase time: Delay 11 days
- Allocated budget: 33.31
- Expected profit: 124.49
- External risk: Medium (feasibility=0.65)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=9, EOQ=23.6, max useful qty=2, unit profit=62.24, expected ROI=3.74.
- External analysis: Risk=0.35: lead=0.67, carrier=0.60, mode=0.20, olist_delay=0.04, event=0.18. Retrieved context: clear weather and normal road conditions reported around Delhi on Route A | clear weather and normal road conditions reported around Delhi on Route A

### SKU34 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk + Profit Opportunity
- Purchase quantity: 62
- Purchase time: Delay 10 days
- Allocated budget: 729.97
- Expected profit: 1593.02
- External risk: Medium (feasibility=0.70)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=55, EOQ=84.5, max useful qty=83, unit profit=25.69, expected ROI=1.42.
- External analysis: Risk=0.30: lead=0.73, carrier=0.10, mode=0.35, olist_delay=0.04, event=0.09. Retrieved context: clear weather and normal road conditions reported around Chennai on Route C | clear weather and normal road conditions reported around Chennai on Route A

### SKU56 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 2
- Purchase time: Delay 10 days
- Allocated budget: 29.22
- Expected profit: 12.75
- External risk: Medium (feasibility=0.64)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=8, EOQ=43.1, max useful qty=2, unit profit=6.38, expected ROI=0.44.
- External analysis: Risk=0.36: lead=0.62, carrier=0.60, mode=0.10, olist_delay=0.04, event=0.32. Retrieved context: heavy rain and flooding may slow Air deliveries around Mumbai on Route B | logistics providers report stable operations for Air shipments through Route B

### SKU29 – Purchase
- Product type: cosmetics
- Candidate type: Profit Opportunity
- Purchase quantity: 5
- Purchase time: Within 3 days
- Allocated budget: 236.97
- Expected profit: 80.27
- External risk: Low (feasibility=0.80)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=21, EOQ=40.1, max useful qty=5, unit profit=16.05, expected ROI=0.34.
- External analysis: Risk=0.20: lead=0.27, carrier=0.30, mode=0.35, olist_delay=0.04, event=0.06. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route B | clear weather and normal road conditions reported around Kolkata on Route C

### SKU9 – Reduce due to budget
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 39
- Purchase time: Delay 7 days
- Allocated budget: 2149.85
- Expected profit: 346.77
- External risk: Medium (feasibility=0.75)
- HITL required: True
- Reason: Budget allowed 39/58 units
- Internal analysis: Expected sales=73, EOQ=78.3, max useful qty=89, unit profit=8.89, expected ROI=0.15.
- External analysis: Risk=0.25: lead=0.62, carrier=0.10, mode=0.20, olist_delay=0.04, event=0.09. Retrieved context: clear weather and normal road conditions reported around Chennai on Route C | clear weather and normal road conditions reported around Chennai on Route A

### SKU95 – Reduce due to budget
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 25
- Purchase time: Delay 7 days
- Allocated budget: 1688.03
- Expected profit: 259.57
- External risk: Medium (feasibility=0.71)
- HITL required: True
- Reason: Budget allowed 25/40 units
- Internal analysis: Expected sales=53, EOQ=58.7, max useful qty=53, unit profit=10.38, expected ROI=0.15.
- External analysis: Risk=0.29: lead=0.51, carrier=0.30, mode=0.10, olist_delay=0.04, event=0.32. Retrieved context: heavy rain and flooding may slow Air deliveries around Mumbai on Route B | logistics providers report stable operations for Air shipments through Route B

### SKU18 – Reduce due to budget
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 1
- Purchase time: Delay 6 days
- Allocated budget: 31.45
- Expected profit: 5.00
- External risk: Medium (feasibility=0.66)
- HITL required: True
- Reason: Budget allowed 1/34 units
- Internal analysis: Expected sales=43, EOQ=82.5, max useful qty=45, unit profit=5.00, expected ROI=0.15.
- External analysis: Risk=0.34: lead=0.40, carrier=0.60, mode=0.45, olist_delay=0.04, event=0.31. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route B | clear weather and normal road conditions reported around Kolkata on Route C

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
- Internal analysis: Expected sales=16, EOQ=40.8, max useful qty=20, unit profit=-45.97, expected ROI=-0.74.
- External analysis: nan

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
- Internal analysis: Expected sales=24, EOQ=37.9, max useful qty=24, unit profit=-73.75, expected ROI=-0.91.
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
- Internal analysis: Expected sales=71, EOQ=69.0, max useful qty=74, unit profit=-73.29, expected ROI=-0.92.
- External analysis: nan
