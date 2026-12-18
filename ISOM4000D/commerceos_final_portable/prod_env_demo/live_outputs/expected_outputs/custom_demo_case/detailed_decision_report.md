# Detailed Decision Report (2026-05-06T06:04:44)
Retailer: custom_demo_retailer

## Configuration
```json
{
  "retailer_id": "custom_demo_retailer",
  "run_mode": "manual",
  "planning_period_days": 21,
  "run_frequency": "manual",
  "report_lookback_days": 60,
  "budget_amount": 6500.0,
  "cash_reserve_ratio": 0.3,
  "max_spend_per_sku": 1200.0,
  "min_roi_threshold": 0.15,
  "max_delay_probability": 0.45,
  "risk_tolerance": "medium",
  "auto_approval_enabled": true,
  "auto_approval_limit": 400.0,
  "max_auto_delay_probability": 0.25,
  "max_auto_external_risk": "Medium",
  "health_ratio_threshold": 0.25,
  "quality_defect_block_threshold": 5.0,
  "quality_defect_warning_threshold": 3.5,
  "holding_cost_rate": 0.25,
  "ordering_cost": 50.0,
  "service_fee_ratio": 0.05,
  "service_cost_ratio": 0.02,
  "allow_partial_purchase": true,
  "random_seed": 42
}
```

## SKU Decisions
### SKU14 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 7
- Purchase time: Delay 11 days
- Allocated budget: 54.82
- Expected profit: 639.38
- External risk: Medium (feasibility=0.68)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=35, EOQ=49.5, max useful qty=9, unit profit=91.34, expected ROI=11.66.
- External analysis: Risk=0.32: lead=0.76, carrier=0.30, mode=0.10, olist_delay=0.04, event=0.14. Retrieved context: logistics providers report stable operations for Air shipments through Route B | logistics providers report stable operations for Air shipments through Route A

### SKU47 – Reduce due to budget
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 41
- Purchase time: Delay 6 days
- Allocated budget: 1176.36
- Expected profit: 2747.84
- External risk: Medium (feasibility=0.73)
- HITL required: True
- Reason: Budget allowed 41/47 units
- Internal analysis: Expected sales=54, EOQ=62.6, max useful qty=73, unit profit=67.02, expected ROI=2.00.
- External analysis: Risk=0.27: lead=0.53, carrier=0.30, mode=0.20, olist_delay=0.04, event=0.11. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route C | clear weather and normal road conditions reported around Kolkata on Route B

### SKU34 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 48
- Purchase time: Delay 10 days
- Allocated budget: 565.14
- Expected profit: 1233.30
- External risk: Medium (feasibility=0.71)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=38, EOQ=84.0, max useful qty=64, unit profit=25.69, expected ROI=1.28.
- External analysis: Risk=0.29: lead=0.73, carrier=0.10, mode=0.35, olist_delay=0.04, event=0.06. Retrieved context: clear weather and normal road conditions reported around Chennai on Route A | clear weather and normal road conditions reported around Chennai on Route C

### SKU11 – Reduce due to budget
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 37
- Purchase time: Within 3 days
- Allocated budget: 1188.30
- Expected profit: 2165.21
- External risk: Low (feasibility=0.77)
- HITL required: True
- Reason: Budget allowed 37/45 units
- Internal analysis: Expected sales=63, EOQ=69.5, max useful qty=45, unit profit=58.52, expected ROI=1.82.
- External analysis: Risk=0.23: lead=0.53, carrier=0.10, mode=0.10, olist_delay=0.04, event=0.14. Retrieved context: logistics providers report stable operations for Air shipments through Route B | logistics providers report stable operations for Air shipments through Route A

### SKU32 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 10
- Purchase time: Delay 5 days
- Allocated budget: 362.92
- Expected profit: 429.18
- External risk: Medium (feasibility=0.72)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=51, EOQ=66.9, max useful qty=13, unit profit=42.92, expected ROI=1.18.
- External analysis: Risk=0.28: lead=0.38, carrier=0.60, mode=0.35, olist_delay=0.04, event=0.08. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route C | clear weather and normal road conditions reported around Kolkata on Route B

### SKU82 – Purchase
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 5
- Purchase time: Within 3 days
- Allocated budget: 45.87
- Expected profit: 39.31
- External risk: Low (feasibility=0.78)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=21, EOQ=92.6, max useful qty=5, unit profit=7.86, expected ROI=0.86.
- External analysis: Risk=0.22: lead=0.44, carrier=0.10, mode=0.35, olist_delay=0.04, event=0.08. Retrieved context: clear weather and normal road conditions reported around Mumbai on Route C | clear weather and normal road conditions reported around Kolkata on Route B

### SKU75 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 2
- Purchase time: Delay 10 days
- Allocated budget: 101.08
- Expected profit: 84.92
- External risk: Medium (feasibility=0.66)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=7, EOQ=22.9, max useful qty=2, unit profit=42.46, expected ROI=0.84.
- External analysis: Risk=0.34: lead=0.67, carrier=0.60, mode=0.10, olist_delay=0.04, event=0.13. Retrieved context: clear weather and normal road conditions reported around Chennai on Route A | clear weather and normal road conditions reported around Chennai on Route C

### SKU0 – Purchase
- Product type: haircare
- Candidate type: Profit Opportunity
- Purchase quantity: 2
- Purchase time: Within 3 days
- Allocated budget: 98.47
- Expected profit: 41.14
- External risk: Low (feasibility=0.80)
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=51, EOQ=71.3, max useful qty=2, unit profit=20.57, expected ROI=0.42.
- External analysis: Risk=0.20: lead=0.24, carrier=0.30, mode=0.35, olist_delay=0.04, event=0.08. Retrieved context: clear weather and normal road conditions reported around Mumbai on Route C | clear weather and normal road conditions reported around Kolkata on Route B

### SKU56 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 2
- Purchase time: Delay 10 days
- Allocated budget: 29.22
- Expected profit: 12.75
- External risk: Medium (feasibility=0.63)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=6, EOQ=44.6, max useful qty=2, unit profit=6.38, expected ROI=0.44.
- External analysis: Risk=0.37: lead=0.62, carrier=0.60, mode=0.10, olist_delay=0.04, event=0.33. Retrieved context: heavy rain and flooding may slow Air deliveries around Mumbai on Route A | logistics providers report stable operations for Air shipments through Route B

### SKU95 – Reduce due to budget
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 13
- Purchase time: Delay 7 days
- Allocated budget: 877.77
- Expected profit: 134.98
- External risk: Medium (feasibility=0.70)
- HITL required: True
- Reason: Budget allowed 13/29 units
- Internal analysis: Expected sales=41, EOQ=60.5, max useful qty=39, unit profit=10.38, expected ROI=0.15.
- External analysis: Risk=0.30: lead=0.51, carrier=0.30, mode=0.10, olist_delay=0.04, event=0.33. Retrieved context: heavy rain and flooding may slow Air deliveries around Mumbai on Route A | logistics providers report stable operations for Air shipments through Route B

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
- Internal analysis: Expected sales=11, EOQ=40.8, max useful qty=15, unit profit=-45.97, expected ROI=-0.68.
- External analysis: nan

### SKU18 – Hold
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 0
- Purchase time: No purchase
- Allocated budget: 0.00
- Expected profit: 0.00
- External risk: N/A
- HITL required: False
- Reason: Rejected by Agent 2 internal economic analysis
- Internal analysis: Expected sales=33, EOQ=82.5, max useful qty=40, unit profit=5.00, expected ROI=0.13.
- External analysis: nan

### SKU9 – Hold
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 0
- Purchase time: No purchase
- Allocated budget: 0.00
- Expected profit: 0.00
- External risk: N/A
- HITL required: False
- Reason: Rejected by Agent 2 internal economic analysis
- Internal analysis: Expected sales=55, EOQ=78.3, max useful qty=75, unit profit=8.89, expected ROI=0.11.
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
- Internal analysis: Expected sales=56, EOQ=69.9, max useful qty=60, unit profit=-73.29, expected ROI=-0.86.
- External analysis: nan
