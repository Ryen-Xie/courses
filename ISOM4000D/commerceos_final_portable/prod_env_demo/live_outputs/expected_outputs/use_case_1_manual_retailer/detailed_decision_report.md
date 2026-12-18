# Detailed Decision Report (2026-05-06T06:04:42)
Retailer: demo_manual_retailer

## Configuration
```json
{
  "retailer_id": "demo_manual_retailer",
  "run_mode": "manual",
  "planning_period_days": 30,
  "run_frequency": "manual",
  "report_lookback_days": 180,
  "budget_amount": 12000.0,
  "cash_reserve_ratio": 0.2,
  "max_spend_per_sku": 2500.0,
  "min_roi_threshold": 0.1,
  "max_delay_probability": 0.6,
  "risk_tolerance": "medium",
  "auto_approval_enabled": false,
  "auto_approval_limit": 500.0,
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
- HITL required: False
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=46, EOQ=47.6, max useful qty=9, unit profit=91.34, expected ROI=11.66.
- External analysis: Risk=0.32: lead=0.76, carrier=0.30, mode=0.10, olist_delay=0.04, event=0.14. Retrieved context: logistics providers report stable operations for Air shipments through Route B | logistics providers report stable operations for Air shipments through Route A

### SKU47 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 46
- Purchase time: Delay 6 days
- Allocated budget: 1319.82
- Expected profit: 3082.94
- External risk: Medium (feasibility=0.73)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=72, EOQ=61.7, max useful qty=89, unit profit=67.02, expected ROI=2.34.
- External analysis: Risk=0.27: lead=0.53, carrier=0.30, mode=0.20, olist_delay=0.04, event=0.11. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route C | clear weather and normal road conditions reported around Kolkata on Route B

### SKU34 – Purchase with reduced quantity
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 56
- Purchase time: Delay 10 days
- Allocated budget: 659.33
- Expected profit: 1438.85
- External risk: Medium (feasibility=0.71)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=50, EOQ=80.6, max useful qty=74, unit profit=25.69, expected ROI=1.45.
- External analysis: Risk=0.29: lead=0.73, carrier=0.10, mode=0.35, olist_delay=0.04, event=0.06. Retrieved context: clear weather and normal road conditions reported around Chennai on Route A | clear weather and normal road conditions reported around Chennai on Route C

### SKU11 – Purchase
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 64
- Purchase time: Within 3 days
- Allocated budget: 2055.44
- Expected profit: 3745.23
- External risk: Low (feasibility=0.77)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=84, EOQ=67.2, max useful qty=64, unit profit=58.52, expected ROI=1.82.
- External analysis: Risk=0.23: lead=0.53, carrier=0.10, mode=0.10, olist_delay=0.04, event=0.14. Retrieved context: logistics providers report stable operations for Air shipments through Route B | logistics providers report stable operations for Air shipments through Route A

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
- External analysis: Risk=0.28: lead=0.38, carrier=0.60, mode=0.35, olist_delay=0.04, event=0.08. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route C | clear weather and normal road conditions reported around Kolkata on Route B

### SKU82 – Reduce due to budget
- Product type: skincare
- Candidate type: Profit Opportunity
- Purchase quantity: 6
- Purchase time: Within 3 days
- Allocated budget: 55.04
- Expected profit: 47.17
- External risk: Low (feasibility=0.78)
- HITL required: True
- Reason: Budget allowed 6/7 units
- Internal analysis: Expected sales=29, EOQ=91.0, max useful qty=7, unit profit=7.86, expected ROI=0.86.
- External analysis: Risk=0.22: lead=0.44, carrier=0.10, mode=0.35, olist_delay=0.04, event=0.08. Retrieved context: clear weather and normal road conditions reported around Mumbai on Route C | clear weather and normal road conditions reported around Kolkata on Route B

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
- External analysis: Risk=0.34: lead=0.67, carrier=0.60, mode=0.10, olist_delay=0.04, event=0.13. Retrieved context: clear weather and normal road conditions reported around Chennai on Route A | clear weather and normal road conditions reported around Chennai on Route C

### SKU0 – Purchase
- Product type: haircare
- Candidate type: Profit Opportunity
- Purchase quantity: 18
- Purchase time: Within 3 days
- Allocated budget: 886.26
- Expected profit: 370.29
- External risk: Low (feasibility=0.80)
- HITL required: True
- Reason: Passed guardrails and budget allocation.
- Internal analysis: Expected sales=68, EOQ=68.9, max useful qty=18, unit profit=20.57, expected ROI=0.42.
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
- Internal analysis: Expected sales=8, EOQ=43.1, max useful qty=2, unit profit=6.38, expected ROI=0.44.
- External analysis: Risk=0.37: lead=0.62, carrier=0.60, mode=0.10, olist_delay=0.04, event=0.33. Retrieved context: heavy rain and flooding may slow Air deliveries around Mumbai on Route A | logistics providers report stable operations for Air shipments through Route B

### SKU95 – Reduce due to budget
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 37
- Purchase time: Delay 7 days
- Allocated budget: 2498.28
- Expected profit: 384.17
- External risk: Medium (feasibility=0.70)
- HITL required: True
- Reason: Budget allowed 37/38 units
- Internal analysis: Expected sales=54, EOQ=58.7, max useful qty=51, unit profit=10.38, expected ROI=0.15.
- External analysis: Risk=0.30: lead=0.51, carrier=0.30, mode=0.10, olist_delay=0.04, event=0.33. Retrieved context: heavy rain and flooding may slow Air deliveries around Mumbai on Route A | logistics providers report stable operations for Air shipments through Route B

### SKU9 – Reduce due to budget
- Product type: skincare
- Candidate type: Replenishment Risk
- Purchase quantity: 26
- Purchase time: Delay 9 days
- Allocated budget: 1433.23
- Expected profit: 231.18
- External risk: Medium (feasibility=0.69)
- HITL required: True
- Reason: Budget allowed 26/58 units
- Internal analysis: Expected sales=73, EOQ=78.3, max useful qty=91, unit profit=8.89, expected ROI=0.15.
- External analysis: Risk=0.31: lead=0.62, carrier=0.10, mode=0.20, olist_delay=0.04, event=0.37. Retrieved context: clear weather and normal road conditions reported around Chennai on Route A | clear weather and normal road conditions reported around Chennai on Route C

### SKU18 – Reduce due to budget
- Product type: haircare
- Candidate type: Replenishment Risk
- Purchase quantity: 1
- Purchase time: Delay 5 days
- Allocated budget: 31.45
- Expected profit: 5.00
- External risk: Medium (feasibility=0.70)
- HITL required: True
- Reason: Budget allowed 1/37 units
- Internal analysis: Expected sales=44, EOQ=82.5, max useful qty=49, unit profit=5.00, expected ROI=0.14.
- External analysis: Risk=0.30: lead=0.40, carrier=0.60, mode=0.45, olist_delay=0.04, event=0.07. Retrieved context: clear weather and normal road conditions reported around Kolkata on Route C | clear weather and normal road conditions reported around Kolkata on Route B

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
- Internal analysis: Expected sales=15, EOQ=40.8, max useful qty=19, unit profit=-45.97, expected ROI=-0.73.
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
- Internal analysis: Expected sales=22, EOQ=37.1, max useful qty=22, unit profit=-73.75, expected ROI=-0.91.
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
- Internal analysis: Expected sales=17, EOQ=34.4, max useful qty=17, unit profit=-27.68, expected ROI=-0.36.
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
- Internal analysis: Expected sales=74, EOQ=69.0, max useful qty=77, unit profit=-73.29, expected ROI=-0.92.
- External analysis: nan
