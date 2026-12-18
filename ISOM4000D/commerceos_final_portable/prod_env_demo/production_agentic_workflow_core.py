from __future__ import annotations

import json
import math
import os

# Load local .env files for notebook/script use.
# Search order: current working directory .env, cwd/env/.env, this file's folder .env, this file's folder env/.env, and parent folders.
def _load_local_env_files() -> None:
    try:
        from dotenv import load_dotenv
        candidates = []
        for base in [Path.cwd(), Path(__file__).resolve().parent, *Path(__file__).resolve().parents]:
            candidates.extend([base / ".env", base / "env" / ".env"])
        seen = set()
        for candidate in candidates:
            if candidate in seen:
                continue
            seen.add(candidate)
            if candidate.exists():
                load_dotenv(candidate, override=False)
    except Exception:
        pass

_load_local_env_files()
import zipfile
from dataclasses import dataclass, asdict
from datetime import datetime, timedelta
from pathlib import Path
from typing import Dict, List, Optional, Tuple, Any

import numpy as np
import pandas as pd

try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    from sklearn.metrics.pairwise import cosine_similarity
    SKLEARN_AVAILABLE = True
except Exception:
    SKLEARN_AVAILABLE = False


# -----------------------------
# Configuration
# -----------------------------

@dataclass
class WorkflowConfig:
    """Configuration for one workflow cycle."""
    retailer_id: str = "demo_retailer"
    run_mode: str = "manual"  # manual, scheduled, platform
    planning_period_days: int = 30
    run_frequency: str = "manual"  # manual, daily, weekly, monthly
    report_lookback_days: int = 180
    budget_amount: float = 10000.0
    cash_reserve_ratio: float = 0.20
    max_spend_per_sku: float = 2500.0
    min_roi_threshold: float = 0.10
    max_delay_probability: float = 0.60
    risk_tolerance: str = "medium"  # low, medium, high
    auto_approval_enabled: bool = False
    auto_approval_limit: float = 500.0
    max_auto_delay_probability: float = 0.35
    max_auto_external_risk: str = "Medium"
    health_ratio_threshold: float = 0.30
    quality_defect_block_threshold: float = 5.0
    quality_defect_warning_threshold: float = 3.5
    holding_cost_rate: float = 0.25
    ordering_cost: float = 50.0
    service_fee_ratio: float = 0.05
    service_cost_ratio: float = 0.02
    allow_partial_purchase: bool = True
    random_seed: int = 42

    @property
    def available_budget(self) -> float:
        return self.budget_amount * (1 - self.cash_reserve_ratio)


# -----------------------------
# Data loading and auditing
# -----------------------------

def load_supply_chain_data(path: str | Path) -> pd.DataFrame:
    """Load and normalise the sample retailer supply chain dataset."""
    df = pd.read_csv(path)
    required = [
        "Product type", "SKU", "Price", "Availability", "Number of products sold",
        "Revenue generated", "Stock levels", "Lead times", "Order quantities",
        "Shipping times", "Shipping carriers", "Shipping costs", "Location",
        "Manufacturing costs", "Inspection results", "Defect rates",
        "Transportation modes", "Routes", "Costs"
    ]
    missing = [c for c in required if c not in df.columns]
    if missing:
        raise ValueError(f"Supply chain data missing required columns: {missing}")
    # normalise common strings
    for col in ["Product type", "Shipping carriers", "Location", "Inspection results", "Transportation modes", "Routes"]:
        df[col] = df[col].astype(str).str.strip()
    return df


def extract_olist_zip(zip_path: str | Path, extract_dir: str | Path) -> Path:
    """Extract Olist zip if not already extracted."""
    zip_path = Path(zip_path)
    extract_dir = Path(extract_dir)
    extract_dir.mkdir(parents=True, exist_ok=True)
    expected = extract_dir / "olist_orders_dataset.csv"
    if not expected.exists():
        with zipfile.ZipFile(zip_path, "r") as z:
            z.extractall(extract_dir)
    return extract_dir


def load_olist_tables(olist_dir: str | Path) -> Dict[str, pd.DataFrame]:
    """Load Olist raw tables from extracted directory."""
    olist_dir = Path(olist_dir)
    table_files = {
        "orders": "olist_orders_dataset.csv",
        "order_items": "olist_order_items_dataset.csv",
        "products": "olist_products_dataset.csv",
        "sellers": "olist_sellers_dataset.csv",
        "customers": "olist_customers_dataset.csv",
        "reviews": "olist_order_reviews_dataset.csv",
        "geolocation": "olist_geolocation_dataset.csv",
        "category_translation": "product_category_name_translation.csv",
    }
    tables = {}
    for name, fname in table_files.items():
        fpath = olist_dir / fname
        if fpath.exists():
            tables[name] = pd.read_csv(fpath)
    return tables


def audit_dataframe(df: pd.DataFrame, name: str) -> Dict[str, Any]:
    """Return a compact audit summary for any dataframe."""
    return {
        "name": name,
        "rows": int(df.shape[0]),
        "columns": int(df.shape[1]),
        "column_names": list(df.columns),
        "missing_values_total": int(df.isna().sum().sum()),
        "numeric_columns": list(df.select_dtypes(include=[np.number]).columns),
        "sample_records": df.head(3).to_dict(orient="records"),
    }


# -----------------------------
# Synthetic time series and report/event corpora
# -----------------------------

def generate_synthetic_sales_time_series(
    supply_df: pd.DataFrame,
    periods: int = 52,
    freq: str = "W",
    seed: int = 42,
) -> pd.DataFrame:
    """Generate SKU-level synthetic historical sales/cost/price series.

    The supply_chain_data.csv is a static snapshot. To test forecasting functions,
    this expands each SKU into a weekly history with trend, seasonality, and noise.
    """
    rng = np.random.default_rng(seed)
    dates = pd.date_range(end=pd.Timestamp.today().normalize(), periods=periods, freq=freq)
    records = []
    type_growth = {"haircare": 0.05, "skincare": 0.03, "cosmetics": 0.07}
    type_seasonality = {"haircare": 0.12, "skincare": 0.08, "cosmetics": 0.18}
    for _, row in supply_df.iterrows():
        sku = row["SKU"]
        ptype = row["Product type"]
        base_weekly_units = max(row["Number of products sold"] / 52.0, 1.0)
        growth = type_growth.get(ptype, 0.04) + rng.normal(0, 0.02)
        season_amp = type_seasonality.get(ptype, 0.10)
        price_base = float(row["Price"])
        mcost_base = float(row["Manufacturing costs"])
        ship_base = float(row["Shipping costs"])
        for t, date in enumerate(dates):
            trend = 1 + growth * (t / max(periods - 1, 1))
            season = 1 + season_amp * np.sin(2 * np.pi * t / 13.0)
            noise = rng.normal(1.0, 0.18)
            promo = 1.25 if (t % 17 == 0 and ptype in ["cosmetics", "skincare"]) else 1.0
            units = max(0, int(round(base_weekly_units * trend * season * noise * promo)))
            price = max(0.5, price_base * rng.normal(1.0, 0.03))
            manuf_cost = max(0.1, mcost_base * rng.normal(1.0, 0.04))
            ship_cost = max(0.05, ship_base * rng.normal(1.0, 0.08))
            records.append({
                "date": date,
                "SKU": sku,
                "Product type": ptype,
                "units_sold": units,
                "price": price,
                "manufacturing_cost": manuf_cost,
                "shipping_cost": ship_cost,
                "revenue": units * price,
                "variable_cost": units * (manuf_cost + ship_cost),
                "gross_profit": units * (price - manuf_cost - ship_cost),
            })
    return pd.DataFrame(records)


def generate_synthetic_external_event_corpus(supply_df: pd.DataFrame, seed: int = 42) -> pd.DataFrame:
    """Generate synthetic external weather/news/policy/logistics documents for RAG-style retrieval."""
    rng = np.random.default_rng(seed)
    locations = sorted(supply_df["Location"].dropna().astype(str).unique().tolist())
    routes = sorted(supply_df["Routes"].dropna().astype(str).unique().tolist())
    modes = sorted(supply_df["Transportation modes"].dropna().astype(str).unique().tolist())
    docs = []
    today = pd.Timestamp.today().normalize()
    templates = [
        ("weather", "heavy rain and flooding may slow {mode} deliveries around {location} on {route}", 0.75),
        ("weather", "clear weather and normal road conditions reported around {location} on {route}", 0.10),
        ("news", "port and warehouse congestion creates shipment delays for {mode} logistics near {location}", 0.60),
        ("news", "logistics providers report stable operations for {mode} shipments through {route}", 0.15),
        ("policy", "temporary customs inspection rules may add lead time for goods shipped through {location}", 0.55),
        ("policy", "no new regulatory disruption detected for {mode} shipments in {location}", 0.10),
        ("market", "seasonal festival demand is rising for beauty and cosmetics products in {location}", 0.20),
        ("market", "consumer demand for beauty categories is weak this period in {location}", 0.30),
    ]
    for i in range(80):
        category, template, risk = templates[i % len(templates)]
        loc = rng.choice(locations)
        route = rng.choice(routes)
        mode = rng.choice(modes)
        date = today - pd.Timedelta(days=int(rng.integers(0, 120)))
        docs.append({
            "doc_id": f"EXT{i:03d}",
            "date": date,
            "source_type": category,
            "location": loc,
            "route": route,
            "transport_mode": mode,
            "risk_score": float(np.clip(risk + rng.normal(0, 0.08), 0, 1)),
            "text": template.format(location=loc, route=route, mode=mode),
        })
    return pd.DataFrame(docs)


def generate_historical_decision_reports(supply_df: pd.DataFrame, seed: int = 42) -> pd.DataFrame:
    """Generate synthetic historical decision report snippets for report-memory retrieval."""
    rng = np.random.default_rng(seed)
    reports = []
    today = pd.Timestamp.today().normalize()
    actions = ["purchase", "delay", "hold", "reduce quantity"]
    for i in range(60):
        row = supply_df.sample(1, random_state=int(seed + i)).iloc[0]
        date = today - pd.Timedelta(days=int(rng.integers(7, 365)))
        action = rng.choice(actions)
        reason = rng.choice([
            "low stock health and strong forecast demand",
            "high external logistics risk",
            "budget constraint and low ROI",
            "quality guardrail triggered by defect rate",
            "high margin and favorable platform benchmark",
        ])
        text = (
            f"On {date.date()}, SKU {row['SKU']} ({row['Product type']}) decision was {action}. "
            f"Reason: {reason}. Location {row['Location']}, route {row['Routes']}, carrier {row['Shipping carriers']}."
        )
        reports.append({
            "report_id": f"REP{i:03d}",
            "date": date,
            "SKU": row["SKU"],
            "Product type": row["Product type"],
            "decision": action,
            "text": text,
        })
    return pd.DataFrame(reports)


def retrieve_texts(query: str, corpus_df: pd.DataFrame, text_col: str = "text", top_k: int = 3) -> pd.DataFrame:
    """Retrieve top-k relevant rows from text corpus using TF-IDF cosine similarity.

    This is a no-API RAG-like retrieval substitute for the demo. It can be swapped
    with LangChain vectorstore retrieval later.
    """
    if corpus_df.empty or text_col not in corpus_df:
        return corpus_df.head(0).copy()
    if not SKLEARN_AVAILABLE:
        # fallback: keyword overlap score
        terms = set(query.lower().split())
        scored = corpus_df.copy()
        scored["similarity"] = scored[text_col].fillna("").str.lower().apply(lambda s: len(terms.intersection(s.split())) / max(len(terms), 1))
        return scored.sort_values("similarity", ascending=False).head(top_k)
    texts = corpus_df[text_col].fillna("").astype(str).tolist()
    vectorizer = TfidfVectorizer(stop_words="english")
    matrix = vectorizer.fit_transform(texts + [query])
    sims = cosine_similarity(matrix[-1], matrix[:-1]).ravel()
    result = corpus_df.copy()
    result["similarity"] = sims
    return result.sort_values("similarity", ascending=False).head(top_k)


# -----------------------------
# Olist benchmarks
# -----------------------------

def build_olist_benchmarks(tables: Dict[str, pd.DataFrame]) -> pd.DataFrame:
    """Build category/state-level marketplace and logistics benchmarks from Olist."""
    required = ["orders", "order_items", "products", "sellers", "category_translation"]
    if not all(k in tables for k in required):
        return pd.DataFrame()
    orders = tables["orders"].copy()
    items = tables["order_items"].copy()
    products = tables["products"].copy()
    sellers = tables["sellers"].copy()
    trans = tables["category_translation"].copy()

    for col in ["order_purchase_timestamp", "order_delivered_customer_date", "order_estimated_delivery_date"]:
        if col in orders:
            orders[col] = pd.to_datetime(orders[col], errors="coerce")
    orders["delivery_days"] = (orders["order_delivered_customer_date"] - orders["order_purchase_timestamp"]).dt.days
    orders["delay_days"] = (orders["order_delivered_customer_date"] - orders["order_estimated_delivery_date"]).dt.days
    orders["is_late"] = (orders["delay_days"] > 0).astype(float)

    prod = products.merge(trans, on="product_category_name", how="left")
    merged = items.merge(orders[["order_id", "delivery_days", "delay_days", "is_late"]], on="order_id", how="left")
    merged = merged.merge(prod[["product_id", "product_category_name_english", "product_weight_g", "product_length_cm", "product_height_cm", "product_width_cm"]], on="product_id", how="left")
    merged = merged.merge(sellers[["seller_id", "seller_city", "seller_state"]], on="seller_id", how="left")
    merged["freight_price_ratio"] = merged["freight_value"] / merged["price"].replace(0, np.nan)

    benchmarks = merged.groupby(["product_category_name_english", "seller_state"], dropna=False).agg(
        olist_order_count=("order_id", "count"),
        olist_avg_price=("price", "mean"),
        olist_avg_freight=("freight_value", "mean"),
        olist_avg_freight_ratio=("freight_price_ratio", "mean"),
        olist_avg_delivery_days=("delivery_days", "mean"),
        olist_late_rate=("is_late", "mean"),
        olist_avg_product_weight_g=("product_weight_g", "mean"),
    ).reset_index()

    # demand score normalized within all categories/states
    if not benchmarks.empty:
        max_orders = benchmarks["olist_order_count"].max()
        benchmarks["olist_category_demand_score"] = benchmarks["olist_order_count"] / max(max_orders, 1)
        benchmarks["olist_delivery_reliability_score"] = 1 - benchmarks["olist_late_rate"].fillna(0.2).clip(0, 1)
    return benchmarks


def map_product_type_to_olist_category(product_type: str) -> str:
    """Map supply-chain product types to Olist product categories."""
    p = str(product_type).lower().strip()
    if p in ["haircare", "skincare"]:
        return "health_beauty"
    if p == "cosmetics":
        return "perfumery"
    return "health_beauty"


def attach_olist_benchmarks(supply_df: pd.DataFrame, benchmarks: pd.DataFrame) -> pd.DataFrame:
    """Attach category-level Olist benchmark columns to supply-chain rows."""
    df = supply_df.copy()
    df["mapped_olist_category"] = df["Product type"].apply(map_product_type_to_olist_category)
    if benchmarks.empty:
        for col in ["olist_order_count", "olist_avg_price", "olist_avg_freight", "olist_avg_freight_ratio", "olist_avg_delivery_days", "olist_late_rate", "olist_category_demand_score", "olist_delivery_reliability_score"]:
            df[col] = np.nan
        return df
    # Use category-level aggregate if state is not mappable to India locations in supply data
    cat_bench = benchmarks.groupby("product_category_name_english", dropna=False).agg(
        olist_order_count=("olist_order_count", "sum"),
        olist_avg_price=("olist_avg_price", "mean"),
        olist_avg_freight=("olist_avg_freight", "mean"),
        olist_avg_freight_ratio=("olist_avg_freight_ratio", "mean"),
        olist_avg_delivery_days=("olist_avg_delivery_days", "mean"),
        olist_late_rate=("olist_late_rate", "mean"),
        olist_category_demand_score=("olist_category_demand_score", "mean"),
        olist_delivery_reliability_score=("olist_delivery_reliability_score", "mean"),
    ).reset_index().rename(columns={"product_category_name_english": "mapped_olist_category"})
    return df.merge(cat_bench, on="mapped_olist_category", how="left")


# -----------------------------
# Agent 1
# -----------------------------

def compute_stock_health(supply_df: pd.DataFrame, sales_ts: pd.DataFrame, config: WorkflowConfig) -> pd.DataFrame:
    """Compute SKU-level stock health, trend, quality and opportunity indicators."""
    recent = sales_ts.sort_values("date").groupby("SKU").tail(8).groupby("SKU").agg(
        recent_avg_weekly_sales=("units_sold", "mean"),
        recent_std_weekly_sales=("units_sold", "std"),
    ).reset_index()
    prev = sales_ts.sort_values("date").groupby("SKU").head(max(len(sales_ts["date"].unique()) - 8, 1)).groupby("SKU").agg(
        previous_avg_weekly_sales=("units_sold", "mean")
    ).reset_index()
    df = supply_df.merge(recent, on="SKU", how="left").merge(prev, on="SKU", how="left")
    df["recent_avg_weekly_sales"] = df["recent_avg_weekly_sales"].fillna(df["Number of products sold"] / 52.0).clip(lower=1)
    df["previous_avg_weekly_sales"] = df["previous_avg_weekly_sales"].fillna(df["recent_avg_weekly_sales"])
    df["sales_trend_ratio"] = df["recent_avg_weekly_sales"] / df["previous_avg_weekly_sales"].replace(0, np.nan)
    df["sales_trend_ratio"] = df["sales_trend_ratio"].fillna(1.0)
    planning_weeks = config.planning_period_days / 7.0
    df["expected_period_demand_proxy"] = df["recent_avg_weekly_sales"] * planning_weeks
    df["lead_time_weeks"] = (df["Lead times"] + df["Shipping times"]) / 7.0
    df["lead_time_demand_proxy"] = df["recent_avg_weekly_sales"] * df["lead_time_weeks"]
    df["health_ratio"] = df["Stock levels"] / (df["lead_time_demand_proxy"] * 1.5).replace(0, np.nan)
    df["health_ratio"] = df["health_ratio"].replace([np.inf, -np.inf], np.nan).fillna(999)
    df["stock_critical"] = df["health_ratio"] < config.health_ratio_threshold
    df["quality_warning"] = df["Defect rates"] > config.quality_defect_warning_threshold
    df["quality_block"] = (df["Defect rates"] > config.quality_defect_block_threshold) | (df["Inspection results"].str.lower() == "fail")
    unit_cost = df["Manufacturing costs"] + df["Shipping costs"]
    df["unit_profit"] = df["Price"] - unit_cost
    df["gross_margin"] = df["unit_profit"] / df["Price"].replace(0, np.nan)
    df["profit_opportunity"] = (df["gross_margin"] > df["gross_margin"].median()) & (df["sales_trend_ratio"] > 1.05) & (~df["quality_block"])
    return df


def identify_candidates(health_df: pd.DataFrame, config: WorkflowConfig) -> pd.DataFrame:
    """Create candidate list from stock health, profit opportunity and quality signals."""
    records = []
    for _, row in health_df.iterrows():
        ctype = "None"
        reason_parts = []
        severity = "Low"
        send = False
        if row["quality_block"]:
            ctype = "Quality Block"
            reason_parts.append("quality guardrail triggered")
            severity = "High"
            send = False
        else:
            if row["stock_critical"] and row["profit_opportunity"]:
                ctype = "Replenishment Risk + Profit Opportunity"
                severity = "High"
                send = True
            elif row["stock_critical"]:
                ctype = "Replenishment Risk"
                severity = "High" if row["health_ratio"] < config.health_ratio_threshold / 2 else "Medium"
                send = True
            elif row["profit_opportunity"]:
                ctype = "Profit Opportunity"
                severity = "Medium"
                send = True
            if row.get("quality_warning", False):
                reason_parts.append("quality warning, needs attention")
        if row["stock_critical"]:
            reason_parts.append(f"low health ratio={row['health_ratio']:.2f}")
        if row["profit_opportunity"]:
            reason_parts.append(f"high margin/trend: margin={row['gross_margin']:.2f}, trend={row['sales_trend_ratio']:.2f}")
        if not reason_parts:
            reason_parts.append("no purchase candidate this cycle")
        records.append({
            "SKU": row["SKU"],
            "Product type": row["Product type"],
            "candidate_type": ctype,
            "candidate_reason": "; ".join(reason_parts),
            "candidate_severity": severity,
            "send_to_agent2": bool(send),
            "health_ratio": row["health_ratio"],
            "stock_critical": bool(row["stock_critical"]),
            "profit_opportunity": bool(row["profit_opportunity"]),
            "quality_warning": bool(row["quality_warning"]),
            "quality_block": bool(row["quality_block"]),
        })
    return pd.DataFrame(records)


def generate_no_action_summary(candidates_df: pd.DataFrame, config: WorkflowConfig) -> Dict[str, Any]:
    """Generate a lightweight report if no candidates move forward."""
    return {
        "report_type": "no_action_cycle_summary",
        "retailer_id": config.retailer_id,
        "timestamp": datetime.now().isoformat(timespec="seconds"),
        "message": "No SKU met replenishment-risk or profit-opportunity thresholds this cycle.",
        "num_skus_screened": int(len(candidates_df)),
        "num_candidates": int(candidates_df["send_to_agent2"].sum()) if "send_to_agent2" in candidates_df else 0,
        "next_action": "Wait until the next scheduled/user-triggered run.",
    }


# -----------------------------
# Agent 2
# -----------------------------

def forecast_sku_demand(sku: str, sales_ts: pd.DataFrame, planning_period_days: int = 30) -> Dict[str, Any]:
    """Forecast next-period demand using moving average, trend and exponential smoothing."""
    s = sales_ts[sales_ts["SKU"] == sku].sort_values("date")
    if s.empty:
        return {"expected_sales_units": 0, "forecast_method": "missing", "forecast_uncertainty": 1.0, "mape_backtest": np.nan}
    y = s["units_sold"].astype(float).values
    horizon_weeks = max(int(round(planning_period_days / 7.0)), 1)
    ma = np.mean(y[-8:]) if len(y) >= 8 else np.mean(y)
    # simple trend using last 12 points
    window = y[-12:] if len(y) >= 12 else y
    x = np.arange(len(window))
    if len(window) >= 2 and np.std(window) > 0:
        slope = np.polyfit(x, window, 1)[0]
    else:
        slope = 0.0
    trend_forecast_weekly = max(0, ma + slope * horizon_weeks / 2)
    # simple exponential smoothing
    alpha = 0.35
    level = y[0]
    for val in y[1:]:
        level = alpha * val + (1 - alpha) * level
    weekly_forecast = 0.45 * ma + 0.35 * trend_forecast_weekly + 0.20 * level
    expected_units = max(0, int(round(weekly_forecast * horizon_weeks)))
    # backtest MAPE: naive last-period predictions
    if len(y) > 10:
        actual = y[-8:]
        pred = np.array([np.mean(y[max(0, i-8):i]) for i in range(len(y)-8, len(y))])
        pred = np.where(pred <= 0, 1, pred)
        mape = float(np.mean(np.abs((actual - pred) / np.where(actual == 0, 1, actual))))
    else:
        mape = np.nan
    uncertainty = float(np.clip(np.nan_to_num(mape, nan=0.35), 0, 1))
    return {
        "expected_sales_units": expected_units,
        "weekly_forecast": float(weekly_forecast),
        "forecast_method": "weighted_MA_trend_ES",
        "forecast_uncertainty": uncertainty,
        "mape_backtest": mape,
    }


def compute_eoq_and_internal_metrics(row: pd.Series, forecast: Dict[str, Any], config: WorkflowConfig) -> Dict[str, Any]:
    """Compute EOQ, ROP, safety stock, expected cost/profit and initial quantity."""
    price = float(row["Price"])
    unit_purchase_cost = float(row["Manufacturing costs"] + row["Shipping costs"])
    unit_profit = price - unit_purchase_cost
    expected_sales = int(forecast["expected_sales_units"])
    annual_demand = max(float(row["Number of products sold"]), expected_sales * (365 / config.planning_period_days), 1.0)
    holding_cost = max(config.holding_cost_rate * max(price, unit_purchase_cost), 0.01)
    eoq = math.sqrt((2 * annual_demand * config.ordering_cost) / holding_cost)
    daily_demand = expected_sales / max(config.planning_period_days, 1)
    lead_days = float(row["Lead times"] + row["Shipping times"])
    demand_during_lead = daily_demand * lead_days
    safety_stock = max(0.0, demand_during_lead * (0.20 + forecast["forecast_uncertainty"]))
    reorder_point = demand_during_lead + safety_stock
    current_stock = float(row["Stock levels"])
    max_useful_qty = max(0, int(round(expected_sales + safety_stock - current_stock)))
    # For profit opportunities, allow forward buying up to 25% of expected sales if stock not low
    if max_useful_qty == 0 and row.get("profit_opportunity", False):
        max_useful_qty = max(1, int(round(0.25 * expected_sales)))
    recommended_qty = int(max(0, min(round(eoq), max_useful_qty)))
    expected_units_sold_from_order = min(recommended_qty, expected_sales)
    expected_revenue = expected_units_sold_from_order * price
    expected_cost = recommended_qty * unit_purchase_cost
    holding_penalty = max(0, recommended_qty - expected_units_sold_from_order) * holding_cost * (config.planning_period_days / 365)
    expected_profit = expected_units_sold_from_order * unit_profit - holding_penalty
    expected_roi = expected_profit / expected_cost if expected_cost > 0 else np.nan
    internal_viable = (recommended_qty > 0) and (expected_profit > 0) and (not np.isnan(expected_roi)) and (expected_roi >= config.min_roi_threshold)
    priority_score = 0
    priority_score += 2 if row.get("stock_critical", False) else 0
    priority_score += 1 if row.get("profit_opportunity", False) else 0
    priority_score += 1 if expected_roi >= max(config.min_roi_threshold * 2, 0.2) else 0
    priority = "High" if priority_score >= 3 else "Medium" if priority_score >= 1 else "Low"
    hitl_internal = bool(forecast["forecast_uncertainty"] > 0.60 or pd.isna(expected_roi) or expected_profit <= 0)
    # Build reason text after computing ROI safely
    roi_txt = "N/A" if pd.isna(expected_roi) else f"{expected_roi:.2f}"
    reason = f"Expected sales={expected_sales}, EOQ={eoq:.1f}, max useful qty={max_useful_qty}, unit profit={unit_profit:.2f}, expected ROI={roi_txt}."
    return {
        "SKU": row["SKU"],
        "Product type": row["Product type"],
        "expected_sales_units": expected_sales,
        "weekly_forecast": forecast["weekly_forecast"],
        "forecast_method": forecast["forecast_method"],
        "forecast_uncertainty": forecast["forecast_uncertainty"],
        "mape_backtest": forecast["mape_backtest"],
        "EOQ": eoq,
        "Safety_Stock": safety_stock,
        "Reorder_Point": reorder_point,
        "Max_Useful_Qty": max_useful_qty,
        "Recommended_Qty_PreBudget": recommended_qty,
        "unit_price": price,
        "unit_purchase_cost": unit_purchase_cost,
        "unit_profit": unit_profit,
        "expected_revenue": expected_revenue,
        "expected_cost": expected_cost,
        "expected_profit": expected_profit,
        "expected_roi": expected_roi,
        "internal_viable": bool(internal_viable),
        "internal_priority": priority,
        "internal_reason": reason,
        "HITL_Internal": hitl_internal,
    }


def internal_economic_analysis(
    health_df: pd.DataFrame,
    candidates_df: pd.DataFrame,
    sales_ts: pd.DataFrame,
    historical_reports: pd.DataFrame,
    config: WorkflowConfig,
) -> pd.DataFrame:
    """Run Agent 2 for candidate SKUs only."""
    candidate_skus = candidates_df.loc[candidates_df["send_to_agent2"], "SKU"].tolist()
    rows = health_df[health_df["SKU"].isin(candidate_skus)].copy()
    records = []
    for _, row in rows.iterrows():
        forecast = forecast_sku_demand(row["SKU"], sales_ts, config.planning_period_days)
        metrics = compute_eoq_and_internal_metrics(row, forecast, config)
        # Retrieve previous report context by SKU and product type
        query = f"{row['SKU']} {row['Product type']} inventory purchase decision report"
        retrieved = retrieve_texts(query, historical_reports, top_k=3)
        metrics["retrieved_report_ids"] = retrieved.get("report_id", pd.Series(dtype=str)).tolist()
        metrics["retrieved_report_summary"] = " | ".join(retrieved.get("text", pd.Series(dtype=str)).astype(str).head(3).tolist())
        records.append(metrics)
    return pd.DataFrame(records)


def generate_rejection_report(internal_df: pd.DataFrame, config: WorkflowConfig) -> Dict[str, Any]:
    """Report when Agent 2 rejects all candidates as not economically viable."""
    return {
        "report_type": "internal_rejection_report",
        "retailer_id": config.retailer_id,
        "timestamp": datetime.now().isoformat(timespec="seconds"),
        "num_candidates_analyzed": int(len(internal_df)),
        "num_viable": int(internal_df["internal_viable"].sum()) if not internal_df.empty else 0,
        "message": "Candidate SKUs were detected, but no SKU passed internal expected profit/ROI thresholds.",
    }


# -----------------------------
# Agent 3
# -----------------------------

def external_feasibility_audit(
    internal_df: pd.DataFrame,
    supply_with_olist: pd.DataFrame,
    external_events: pd.DataFrame,
    config: WorkflowConfig,
) -> pd.DataFrame:
    """Run external logistics/platform/RAG feasibility assessment for internally viable SKUs."""
    viable = internal_df[internal_df["internal_viable"]].copy()
    if viable.empty:
        return pd.DataFrame(columns=["SKU", "Feasibility_Score", "Risk_Level", "Delay_Probability", "Recommended_Delay_Days", "External_Reason", "HITL_External"])
    merged = viable.merge(supply_with_olist, on=["SKU", "Product type"], how="left", suffixes=("", "_supply"))
    records = []
    carrier_risk = {"Carrier A": 0.10, "Carrier B": 0.30, "Carrier C": 0.60}
    mode_risk = {"Air": 0.10, "Rail": 0.20, "Road": 0.35, "Sea": 0.45}
    for _, row in merged.iterrows():
        query = f"{row['Location']} {row['Routes']} {row['Transportation modes']} {row['Product type']} logistics weather news policy"
        retrieved = retrieve_texts(query, external_events, top_k=4)
        retrieved_risk = float(retrieved["risk_score"].mean()) if not retrieved.empty else 0.30
        lead_time_risk = min(1.0, float(row["Lead times"] + row["Shipping times"]) / 45.0)
        carrier_r = carrier_risk.get(str(row["Shipping carriers"]), 0.30)
        mode_r = mode_risk.get(str(row["Transportation modes"]), 0.25)
        olist_delay_r = float(row.get("olist_late_rate", 0.20)) if not pd.isna(row.get("olist_late_rate", np.nan)) else 0.20
        olist_freight_r = float(row.get("olist_avg_freight_ratio", 0.20)) if not pd.isna(row.get("olist_avg_freight_ratio", np.nan)) else 0.20
        olist_freight_r = float(np.clip(olist_freight_r, 0, 1))
        risk = 0.25 * lead_time_risk + 0.15 * carrier_r + 0.10 * mode_r + 0.20 * olist_delay_r + 0.10 * olist_freight_r + 0.20 * retrieved_risk
        risk = float(np.clip(risk, 0, 1))
        feasibility = 1 - risk
        delay_days = int(round(risk * max(row["Lead times"] + row["Shipping times"], 1)))
        risk_level = "Low" if feasibility >= 0.75 else "Medium" if feasibility >= 0.50 else "High" if feasibility >= 0.30 else "Critical"
        event_summary = " | ".join(retrieved.get("text", pd.Series(dtype=str)).astype(str).head(2).tolist())
        missing_olist = pd.isna(row.get("olist_late_rate", np.nan))
        hitl_external = bool(risk > config.max_delay_probability or missing_olist)
        reason = (
            f"Risk={risk:.2f}: lead={lead_time_risk:.2f}, carrier={carrier_r:.2f}, mode={mode_r:.2f}, "
            f"olist_delay={olist_delay_r:.2f}, event={retrieved_risk:.2f}. Retrieved context: {event_summary}"
        )
        records.append({
            "SKU": row["SKU"],
            "mapped_olist_category": row.get("mapped_olist_category", "unknown"),
            "Feasibility_Score": feasibility,
            "Risk_Level": risk_level,
            "Delay_Probability": risk,
            "Recommended_Delay_Days": delay_days,
            "External_Reason": reason,
            "Retrieved_External_Doc_IDs": retrieved.get("doc_id", pd.Series(dtype=str)).tolist(),
            "HITL_External": hitl_external,
        })
    return pd.DataFrame(records)


# -----------------------------
# Agent 4
# -----------------------------

def risk_multiplier(feasibility: float) -> float:
    """Convert feasibility score to quantity multiplier."""
    if pd.isna(feasibility):
        return 0.0
    if feasibility >= 0.75:
        return 1.0
    if feasibility >= 0.50:
        return 0.75
    if feasibility >= 0.30:
        return 0.50
    return 0.0


def budget_constrained_aggregate_decision(
    internal_df: pd.DataFrame,
    external_df: pd.DataFrame,
    candidates_df: pd.DataFrame,
    config: WorkflowConfig,
) -> pd.DataFrame:
    """Allocate budget across SKUs and output final purchase decisions."""
    if internal_df.empty:
        return pd.DataFrame()
    df = internal_df.merge(external_df, on="SKU", how="left")
    df = df.merge(candidates_df[["SKU", "candidate_type", "candidate_reason", "quality_block", "quality_warning"]], on="SKU", how="left")
    decisions = []
    # Precompute risk-adjusted scores for all internally viable SKUs
    ranking_rows = []
    priority_weight = {"High": 1.4, "Medium": 1.1, "Low": 1.0}
    for _, row in df.iterrows():
        if not row.get("internal_viable", False):
            score = -np.inf
        else:
            feas = row.get("Feasibility_Score", 0.0)
            mult = risk_multiplier(feas)
            adjusted_qty = int(round(row["Recommended_Qty_PreBudget"] * mult))
            estimated_cost = adjusted_qty * row["unit_purchase_cost"]
            risk_adjusted_profit = row["expected_profit"] * feas * priority_weight.get(row["internal_priority"], 1.0)
            score = risk_adjusted_profit / estimated_cost if estimated_cost > 0 else -np.inf
        ranking_rows.append({"SKU": row["SKU"], "allocation_score": score})
    ranking = pd.DataFrame(ranking_rows)
    df = df.merge(ranking, on="SKU", how="left").sort_values("allocation_score", ascending=False)
    remaining_budget = config.available_budget
    for _, row in df.iterrows():
        sku = row["SKU"]
        final_decision = "Hold"
        purchase_qty = 0
        purchase_time = "No purchase"
        hitl = False
        auto_execute = False
        reasons = []
        allocated_budget = 0.0
        if row.get("quality_block", False):
            final_decision = "Hold for quality review"
            hitl = True
            reasons.append("Quality block from Agent 1")
        elif not row.get("internal_viable", False):
            final_decision = "Hold"
            reasons.append("Rejected by Agent 2 internal economic analysis")
        else:
            feas = row.get("Feasibility_Score", np.nan)
            mult = risk_multiplier(feas)
            if mult == 0:
                final_decision = "Hold for external review"
                hitl = True
                reasons.append("External feasibility too low or missing")
            else:
                target_qty = int(round(row["Recommended_Qty_PreBudget"] * mult))
                target_cost = target_qty * row["unit_purchase_cost"]
                target_cost = min(target_cost, config.max_spend_per_sku)
                affordable_qty = int(math.floor(min(target_cost, remaining_budget) / max(row["unit_purchase_cost"], 0.01)))
                if affordable_qty <= 0:
                    final_decision = "Defer due to budget"
                    hitl = True
                    reasons.append("Insufficient remaining budget")
                else:
                    purchase_qty = min(target_qty, affordable_qty)
                    allocated_budget = purchase_qty * row["unit_purchase_cost"]
                    remaining_budget -= allocated_budget
                    if purchase_qty < target_qty:
                        final_decision = "Reduce due to budget"
                        hitl = True
                        reasons.append(f"Budget allowed {purchase_qty}/{target_qty} units")
                    elif mult == 1.0:
                        final_decision = "Purchase"
                    elif mult == 0.75:
                        final_decision = "Purchase with reduced quantity"
                    else:
                        final_decision = "Delay or partial purchase"
                        hitl = True
                    # Timing
                    delay_days = int(row.get("Recommended_Delay_Days", 0)) if not pd.isna(row.get("Recommended_Delay_Days", np.nan)) else 0
                    if row.get("Risk_Level") == "Low":
                        purchase_time = "Immediate" if row["internal_priority"] == "High" else "Within 3 days"
                    elif row.get("Risk_Level") == "Medium":
                        purchase_time = f"Delay {max(3, delay_days)} days"
                    else:
                        purchase_time = f"Delay {max(5, delay_days)} days and review"
                        hitl = True
                    if row.get("HITL_Internal", False) or row.get("HITL_External", False):
                        hitl = True
                        reasons.append("Upstream HITL flag triggered")
                    if allocated_budget > config.auto_approval_limit or row.get("Delay_Probability", 1.0) > config.max_auto_delay_probability:
                        hitl = True
                    if config.auto_approval_enabled and not hitl and allocated_budget <= config.auto_approval_limit:
                        auto_execute = True
        expected_revenue = purchase_qty * row.get("unit_price", 0.0)
        expected_cost = purchase_qty * row.get("unit_purchase_cost", 0.0)
        expected_profit = purchase_qty * row.get("unit_profit", 0.0)
        seller_roi = expected_profit / expected_cost if expected_cost > 0 else np.nan
        service_revenue = config.service_fee_ratio * expected_revenue
        service_cost = config.service_cost_ratio * expected_revenue
        platform_profit = service_revenue - service_cost
        platform_roi = platform_profit / service_cost if service_cost > 0 else np.nan
        decisions.append({
            "SKU": sku,
            "Product type": row["Product type"],
            "candidate_type": row.get("candidate_type", ""),
            "Final_Decision": final_decision,
            "Purchase_Quantity": int(purchase_qty),
            "Purchase_Time": purchase_time,
            "Allocated_Budget": allocated_budget,
            "Budget_Remaining_After_SKU": remaining_budget,
            "Expected_Revenue": expected_revenue,
            "Expected_Cost": expected_cost,
            "Expected_Profit": expected_profit,
            "Seller_ROI": seller_roi,
            "Service_Revenue": service_revenue,
            "Service_Cost": service_cost,
            "Platform_Profit": platform_profit,
            "Platform_ROI": platform_roi,
            "Feasibility_Score": row.get("Feasibility_Score", np.nan),
            "Risk_Level": row.get("Risk_Level", "Unknown"),
            "Delay_Probability": row.get("Delay_Probability", np.nan),
            "HITL_Required": bool(hitl),
            "Auto_Execute": bool(auto_execute),
            "Decision_Reason": "; ".join(reasons) if reasons else "Passed guardrails and budget allocation.",
            "Internal_Reason": row.get("internal_reason", ""),
            "External_Reason": row.get("External_Reason", ""),
            "allocation_score": row.get("allocation_score", np.nan),
        })
    return pd.DataFrame(decisions)


def compute_roi_summary(final_decisions: pd.DataFrame, config: WorkflowConfig) -> Dict[str, Any]:
    """Aggregate ROI and execution metrics."""
    if final_decisions.empty:
        return {
            "Total_Revenue": 0.0, "Total_Cost": 0.0, "Total_Profit": 0.0,
            "Seller_ROI": np.nan, "Budget_Used": 0.0,
            "Budget_Remaining": config.available_budget,
            "Platform_Service_Revenue": 0.0, "Platform_Service_Cost": 0.0,
            "Platform_Profit": 0.0, "Platform_ROI": np.nan,
            "Num_SKUs_Purchased": 0, "Num_HITL": 0,
        }
    total_rev = float(final_decisions["Expected_Revenue"].sum())
    total_cost = float(final_decisions["Expected_Cost"].sum())
    total_profit = float(final_decisions["Expected_Profit"].sum())
    budget_used = float(final_decisions["Allocated_Budget"].sum())
    service_rev = float(final_decisions["Service_Revenue"].sum())
    service_cost = float(final_decisions["Service_Cost"].sum())
    platform_profit = float(final_decisions["Platform_Profit"].sum())
    return {
        "Total_Revenue": total_rev,
        "Total_Cost": total_cost,
        "Total_Profit": total_profit,
        "Seller_ROI": total_profit / total_cost if total_cost > 0 else np.nan,
        "Budget_Used": budget_used,
        "Budget_Remaining": config.available_budget - budget_used,
        "Budget_Utilization": budget_used / config.available_budget if config.available_budget > 0 else np.nan,
        "Platform_Service_Revenue": service_rev,
        "Platform_Service_Cost": service_cost,
        "Platform_Profit": platform_profit,
        "Platform_ROI": platform_profit / service_cost if service_cost > 0 else np.nan,
        "Num_SKUs_Purchased": int((final_decisions["Purchase_Quantity"] > 0).sum()),
        "Num_HITL": int(final_decisions["HITL_Required"].sum()),
        "Num_Auto_Execute": int(final_decisions["Auto_Execute"].sum()),
        "Average_Feasibility": float(final_decisions["Feasibility_Score"].mean(skipna=True)),
    }


def generate_final_reports(final_decisions: pd.DataFrame, roi_summary: Dict[str, Any], config: WorkflowConfig, trace: Dict[str, Any]) -> Tuple[str, str]:
    """Generate detailed and executive markdown reports."""
    ts = datetime.now().isoformat(timespec="seconds")
    executive = [
        f"# Executive Summary Report ({ts})",
        f"Retailer: {config.retailer_id}",
        "",
        f"- Total expected profit: {roi_summary['Total_Profit']:.2f}",
        f"- Seller ROI: {roi_summary['Seller_ROI']:.2f}" if not pd.isna(roi_summary['Seller_ROI']) else "- Seller ROI: N/A",
        f"- Budget used: {roi_summary['Budget_Used']:.2f} / {config.available_budget:.2f}",
        f"- SKUs purchased: {roi_summary['Num_SKUs_Purchased']}",
        f"- HITL cases: {roi_summary['Num_HITL']}",
        f"- Auto-executed: {roi_summary['Num_Auto_Execute']}",
        "",
        "## Agent execution summary",
        f"- Agent 1 screened {trace.get('num_skus_screened', 0)} SKUs and found {trace.get('num_candidates', 0)} candidates.",
        f"- Agent 2 found {trace.get('num_internal_viable', 0)} internally viable SKUs.",
        f"- Agent 3 audited {trace.get('num_external_audited', 0)} SKUs for external feasibility.",
        f"- Agent 4 allocated budget across {roi_summary['Num_SKUs_Purchased']} purchases.",
    ]
    details = [
        f"# Detailed Decision Report ({ts})",
        f"Retailer: {config.retailer_id}",
        "",
        "## Configuration",
        "```json",
        json.dumps(asdict(config), indent=2, default=str),
        "```",
        "",
        "## SKU Decisions",
    ]
    for _, row in final_decisions.iterrows():
        details.extend([
            f"### {row['SKU']} – {row['Final_Decision']}",
            f"- Product type: {row['Product type']}",
            f"- Candidate type: {row['candidate_type']}",
            f"- Purchase quantity: {row['Purchase_Quantity']}",
            f"- Purchase time: {row['Purchase_Time']}",
            f"- Allocated budget: {row['Allocated_Budget']:.2f}",
            f"- Expected profit: {row['Expected_Profit']:.2f}",
            f"- External risk: {row['Risk_Level']} (feasibility={row['Feasibility_Score']:.2f})" if not pd.isna(row['Feasibility_Score']) else "- External risk: N/A",
            f"- HITL required: {row['HITL_Required']}",
            f"- Reason: {row['Decision_Reason']}",
            f"- Internal analysis: {row['Internal_Reason']}",
            f"- External analysis: {row['External_Reason']}",
            "",
        ])
    return "\n".join(executive), "\n".join(details)


# -----------------------------
# Evaluation
# -----------------------------

def evaluate_baselines(internal_df: pd.DataFrame, final_decisions: pd.DataFrame, config: WorkflowConfig) -> pd.DataFrame:
    """Compare the agentic workflow to simple baselines."""
    # Baseline 1: No purchase
    rows = [{"strategy": "no_purchase", "expected_profit": 0.0, "expected_cost": 0.0, "roi": np.nan, "budget_used": 0.0}]
    # Baseline 2: internal-only full purchase, ignoring external risk but respecting budget in original order
    remaining = config.available_budget
    profit = cost = 0.0
    for _, row in internal_df.sort_values("expected_roi", ascending=False).iterrows():
        if row.get("internal_viable", False):
            qty = int(row["Recommended_Qty_PreBudget"])
            sku_cost = qty * row["unit_purchase_cost"]
            if sku_cost > remaining and config.allow_partial_purchase:
                qty = int(math.floor(remaining / max(row["unit_purchase_cost"], 0.01)))
                sku_cost = qty * row["unit_purchase_cost"]
            if qty > 0 and sku_cost <= remaining:
                remaining -= sku_cost
                cost += sku_cost
                profit += qty * row["unit_profit"]
    rows.append({
        "strategy": "internal_only_budgeted",
        "expected_profit": profit,
        "expected_cost": cost,
        "roi": profit / cost if cost > 0 else np.nan,
        "budget_used": config.available_budget - remaining,
    })
    # Agentic workflow
    profit2 = float(final_decisions["Expected_Profit"].sum()) if not final_decisions.empty else 0.0
    cost2 = float(final_decisions["Expected_Cost"].sum()) if not final_decisions.empty else 0.0
    rows.append({
        "strategy": "agentic_workflow",
        "expected_profit": profit2,
        "expected_cost": cost2,
        "roi": profit2 / cost2 if cost2 > 0 else np.nan,
        "budget_used": float(final_decisions["Allocated_Budget"].sum()) if not final_decisions.empty else 0.0,
    })
    return pd.DataFrame(rows)


# -----------------------------
# End-to-end runner
# -----------------------------

def run_full_workflow(
    supply_path: str | Path,
    olist_zip_path: Optional[str | Path] = None,
    olist_extract_dir: str | Path = "/mnt/data/olist_extracted_final",
    config: Optional[WorkflowConfig] = None,
    output_dir: str | Path = "/mnt/data/final_workflow_outputs",
) -> Dict[str, Any]:
    """Run the complete workflow and save CSV/Markdown outputs."""
    config = config or WorkflowConfig()
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    supply_df = load_supply_chain_data(supply_path)
    # Olist benchmark layer
    if olist_zip_path is not None and Path(olist_zip_path).exists():
        olist_dir = extract_olist_zip(olist_zip_path, olist_extract_dir)
        olist_tables = load_olist_tables(olist_dir)
        olist_bench = build_olist_benchmarks(olist_tables)
    else:
        olist_tables = {}
        olist_bench = pd.DataFrame()
    supply_with_olist = attach_olist_benchmarks(supply_df, olist_bench)
    # Synthetic data/corpora
    sales_ts = generate_synthetic_sales_time_series(supply_df, seed=config.random_seed)
    external_events = generate_synthetic_external_event_corpus(supply_df, seed=config.random_seed)
    historical_reports = generate_historical_decision_reports(supply_df, seed=config.random_seed)
    # Agent 1
    health = compute_stock_health(supply_with_olist, sales_ts, config)
    candidates = identify_candidates(health, config)
    num_candidates = int(candidates["send_to_agent2"].sum())
    if num_candidates == 0:
        no_action = generate_no_action_summary(candidates, config)
        pd.DataFrame([no_action]).to_csv(output_dir / "no_action_summary.csv", index=False)
        return {"status": "no_action", "config": config, "candidates": candidates, "no_action_summary": no_action}
    # Agent 2
    internal = internal_economic_analysis(health, candidates, sales_ts, historical_reports, config)
    num_viable = int(internal["internal_viable"].sum()) if not internal.empty else 0
    if num_viable == 0:
        rejection = generate_rejection_report(internal, config)
        pd.DataFrame([rejection]).to_csv(output_dir / "rejection_report.csv", index=False)
        return {"status": "rejected_internal", "config": config, "candidates": candidates, "internal": internal, "rejection_report": rejection}
    # Agent 3
    external = external_feasibility_audit(internal, supply_with_olist, external_events, config)
    # Agent 4
    final = budget_constrained_aggregate_decision(internal, external, candidates, config)
    roi_summary = compute_roi_summary(final, config)
    trace = {
        "num_skus_screened": int(len(supply_df)),
        "num_candidates": num_candidates,
        "num_internal_viable": num_viable,
        "num_external_audited": int(len(external)),
    }
    executive_report, detailed_report = generate_final_reports(final, roi_summary, config, trace)
    evaluation = evaluate_baselines(internal, final, config)
    # Save outputs
    supply_df.to_csv(output_dir / "00_supply_data_loaded.csv", index=False)
    candidates.to_csv(output_dir / "01_agent1_candidates.csv", index=False)
    internal.to_csv(output_dir / "02_agent2_internal_analysis.csv", index=False)
    external.to_csv(output_dir / "03_agent3_external_feasibility.csv", index=False)
    final.to_csv(output_dir / "04_agent4_final_decisions.csv", index=False)
    pd.DataFrame([roi_summary]).to_csv(output_dir / "05_roi_summary.csv", index=False)
    evaluation.to_csv(output_dir / "06_evaluation_baselines.csv", index=False)
    (output_dir / "executive_summary_report.md").write_text(executive_report, encoding="utf-8")
    (output_dir / "detailed_decision_report.md").write_text(detailed_report, encoding="utf-8")
    (output_dir / "workflow_trace.json").write_text(json.dumps(trace, indent=2), encoding="utf-8")
    return {
        "status": "completed",
        "config": config,
        "supply": supply_df,
        "olist_benchmarks": olist_bench,
        "sales_ts": sales_ts,
        "external_events": external_events,
        "historical_reports": historical_reports,
        "candidates": candidates,
        "internal": internal,
        "external": external,
        "final_decisions": final,
        "roi_summary": roi_summary,
        "evaluation": evaluation,
        "executive_report": executive_report,
        "detailed_report": detailed_report,
        "trace": trace,
        "output_dir": output_dir,
    }


if __name__ == "__main__":
    result = run_full_workflow(
        supply_path="/mnt/data/supply_chain_data.csv",
        olist_zip_path="/mnt/data/Olist_Brazil_Ecommerce.zip",
        config=WorkflowConfig(
            retailer_id="manual_demo_cosmetics_retailer",
            run_mode="manual",
            budget_amount=12000,
            cash_reserve_ratio=0.20,
            auto_approval_enabled=False,
            planning_period_days=30,
        ),
        output_dir="/mnt/data/final_workflow_outputs_test",
    )
    print(result["status"])
    if result["status"] == "completed":
        print(result["final_decisions"].head().to_string())
        print(result["roi_summary"])
        print(result["evaluation"].to_string(index=False))

# ============================================================================
# Checked/enhanced proposal-aligned additions
# ============================================================================

ALLOWED_RUN_FREQUENCIES = {"manual", "daily", "weekly", "monthly", "hourly"}
ALLOWED_RISK_TOLERANCE = {"low", "medium", "high"}


def load_retailer_supply_data(path: str | Path, return_log: bool = False):
    """Proposal name wrapper for loading retailer supply data.

    Inputs:
        path: CSV path to supply_chain_data.csv.
        return_log: if True, return (df, validation_log).
    Outputs:
        DataFrame, or (DataFrame, dict) with validation/audit information.
    Process:
        Calls load_supply_chain_data, validates core columns and attaches a data_origin tag.
    """
    df = load_supply_chain_data(path).copy()
    df["data_origin"] = "observed_supply_chain_dataset"
    log = audit_dataframe(df, "retailer_supply_data")
    log["required_columns_present"] = True
    return (df, log) if return_log else df


def load_olist_platform_data(zip_path: str | Path, extract_dir: str | Path = "/mnt/data/olist_extracted_final", return_log: bool = False):
    """Load Olist platform data from the uploaded zip.

    This expands the original loader by including the payments table and returning
    a table-presence validation log. Olist is treated as the platform benchmark
    layer rather than the retailer's inventory table.
    """
    olist_dir = extract_olist_zip(zip_path, extract_dir)
    tables = load_olist_tables(olist_dir)
    # Load payments if present, because the documentation expects it.
    pay_path = Path(olist_dir) / "olist_order_payments_dataset.csv"
    if pay_path.exists() and "payments" not in tables:
        tables["payments"] = pd.read_csv(pay_path)
    expected = {"orders", "order_items", "products", "sellers", "customers", "reviews", "geolocation", "category_translation", "payments"}
    log = {
        "expected_tables": sorted(expected),
        "loaded_tables": sorted(tables.keys()),
        "missing_tables": sorted(expected - set(tables.keys())),
        "row_counts": {k: int(v.shape[0]) for k, v in tables.items()},
    }
    return (tables, log) if return_log else tables


def load_user_config(config_json: Optional[Dict[str, Any]] = None, return_log: bool = False):
    """Load and validate user configuration for budget, approval, schedule and thresholds.

    Inputs:
        config_json: dictionary with optional WorkflowConfig fields.
    Outputs:
        WorkflowConfig, or (WorkflowConfig, validation_log).
    Process:
        Fills missing values with defaults, coerces valid fields, validates budget,
        run frequency, risk tolerance, reserve ratio, and approval thresholds.
    """
    config_json = config_json or {}
    valid_fields = WorkflowConfig.__dataclass_fields__.keys()
    clean = {k: v for k, v in config_json.items() if k in valid_fields}
    warnings = []
    unknown = sorted(set(config_json.keys()) - set(valid_fields))
    if unknown:
        warnings.append(f"Ignored unknown config fields: {unknown}")
    config = WorkflowConfig(**clean)
    if config.budget_amount < 0:
        raise ValueError("budget_amount must be non-negative")
    if not (0 <= config.cash_reserve_ratio < 1):
        raise ValueError("cash_reserve_ratio must be in [0, 1)")
    if config.run_frequency not in ALLOWED_RUN_FREQUENCIES:
        warnings.append(f"Unsupported run_frequency={config.run_frequency}; defaulting to manual")
        config.run_frequency = "manual"
    if config.risk_tolerance not in ALLOWED_RISK_TOLERANCE:
        warnings.append(f"Unsupported risk_tolerance={config.risk_tolerance}; defaulting to medium")
        config.risk_tolerance = "medium"
    if config.max_spend_per_sku <= 0:
        warnings.append("max_spend_per_sku should be positive; using full available budget")
        config.max_spend_per_sku = config.available_budget
    log = {
        "config_valid": True,
        "warnings": warnings,
        "available_budget": config.available_budget,
        "input_fields": sorted(config_json.keys()),
    }
    return (config, log) if return_log else config


def create_run_context(config: WorkflowConfig, timestamp: Optional[datetime] = None, run_id: Optional[str] = None) -> Dict[str, Any]:
    """Create run metadata shared by all agents and reports."""
    timestamp = timestamp or datetime.now()
    run_id = run_id or f"{config.retailer_id}_{timestamp.strftime('%Y%m%d_%H%M%S')}"
    return {
        "run_id": run_id,
        "timestamp": timestamp.isoformat(timespec="seconds"),
        "retailer_id": config.retailer_id,
        "run_mode": config.run_mode,
        "run_frequency": config.run_frequency,
        "planning_period_days": config.planning_period_days,
        "report_lookback_days": config.report_lookback_days,
        "budget_settings": load_user_budget_settings(config),
        "audit_log": [],
    }


def load_user_budget_settings(config: WorkflowConfig | Dict[str, Any]) -> Dict[str, Any]:
    """Return normalized budget and approval settings for Agent 4."""
    if isinstance(config, dict):
        config = load_user_config(config)
    return {
        "budget_amount": float(config.budget_amount),
        "cash_reserve_ratio": float(config.cash_reserve_ratio),
        "available_budget": float(config.available_budget),
        "max_spend_per_sku": float(config.max_spend_per_sku),
        "min_roi_threshold": float(config.min_roi_threshold),
        "risk_tolerance": config.risk_tolerance,
        "auto_approval_enabled": bool(config.auto_approval_enabled),
        "auto_approval_limit": float(config.auto_approval_limit),
        "max_auto_delay_probability": float(config.max_auto_delay_probability),
        "max_auto_external_risk": config.max_auto_external_risk,
        "allow_partial_purchase": bool(config.allow_partial_purchase),
    }


def retrieve_reports_by_timeframe(
    reports_df: pd.DataFrame,
    lookback_days: int = 180,
    query: Optional[str] = None,
    top_k: int = 5,
    current_date: Optional[pd.Timestamp] = None,
) -> pd.DataFrame:
    """Retrieve historical decision reports within a user-specified time frame.

    This satisfies the scheduled-use-case requirement: the user can configure how
    far back the system should retrieve decision reports for Agent 2 context.
    """
    if reports_df.empty:
        return reports_df.copy()
    df = reports_df.copy()
    df["date"] = pd.to_datetime(df["date"], errors="coerce")
    current_date = current_date or pd.Timestamp.today().normalize()
    start = current_date - pd.Timedelta(days=int(lookback_days))
    filtered = df[(df["date"] >= start) & (df["date"] <= current_date)].copy()
    if query:
        return retrieve_texts(query, filtered, top_k=top_k)
    return filtered.sort_values("date", ascending=False).head(top_k)


def detect_opportunity_signals(row: pd.Series, sales_ts: pd.DataFrame, olist_row: Optional[pd.Series] = None) -> Dict[str, Any]:
    """Detect internal profit-opportunity signals for Agent 1/2.

    Inputs:
        row: supply-chain row with SKU, product type, price/cost.
        sales_ts: synthetic or real SKU-level time-series history.
        olist_row: optional Olist benchmark row for category demand/freight.
    Outputs:
        trend_score, margin_score, platform_demand_score, opportunity_flag, reason.
    """
    sku = row["SKU"]
    s = sales_ts[sales_ts["SKU"] == sku].sort_values("date")
    if s.empty:
        trend_score = 0.0
    else:
        recent = s.tail(8)["units_sold"].mean()
        previous = s.head(max(len(s) - 8, 1))["units_sold"].mean()
        trend_score = float(np.clip((recent / max(previous, 1)) - 1, -1, 1))
    unit_cost = float(row.get("Manufacturing costs", 0) + row.get("Shipping costs", 0))
    margin_score = float(np.clip((float(row.get("Price", 0)) - unit_cost) / max(float(row.get("Price", 1)), 1), -1, 1))
    platform_score = 0.0
    if olist_row is not None and not isinstance(olist_row, type(None)):
        platform_score = float(np.nan_to_num(olist_row.get("olist_category_demand_score", 0.0), nan=0.0))
    combined = 0.45 * max(trend_score, 0) + 0.40 * max(margin_score, 0) + 0.15 * platform_score
    flag = bool(combined >= 0.25)
    return {
        "trend_score": trend_score,
        "margin_score": margin_score,
        "platform_demand_score": platform_score,
        "opportunity_score": combined,
        "opportunity_flag": flag,
        "opportunity_reason": f"trend={trend_score:.2f}, margin={margin_score:.2f}, platform_demand={platform_score:.2f}",
    }


def propose_dynamic_budget_policy_from_history(
    config: WorkflowConfig,
    historical_reports: pd.DataFrame,
    recent_roi: Optional[float] = None,
) -> Dict[str, Any]:
    """Suggest budget/threshold changes that require HITL validation.

    This implements the proposal item where budget allocation and metric
    thresholds may be dynamically suggested but must be validated by a human.
    """
    proposal = load_user_budget_settings(config).copy()
    rationale = []
    if recent_roi is not None and not pd.isna(recent_roi):
        if recent_roi > config.min_roi_threshold * 2:
            proposal["suggested_budget_amount"] = config.budget_amount * 1.10
            rationale.append("recent ROI is strong; system suggests a 10% larger purchase budget")
        elif recent_roi < config.min_roi_threshold:
            proposal["suggested_budget_amount"] = config.budget_amount * 0.90
            rationale.append("recent ROI is below threshold; system suggests a 10% smaller purchase budget")
    if not historical_reports.empty:
        hitl_mentions = historical_reports["text"].astype(str).str.contains("quality|delay|risk|budget", case=False, regex=True).mean()
        if hitl_mentions > 0.40:
            proposal["suggested_max_delay_probability"] = min(config.max_delay_probability, 0.50)
            rationale.append("historical reports mention frequent risk issues; system suggests a stricter delay threshold")
    proposal["requires_HITL_validation"] = True
    proposal["rationale"] = rationale or ["no dynamic change required; keep existing budget settings"]
    return proposal


def archive_reports(
    output_dir: str | Path,
    executive_report: str,
    detailed_report: str,
    roi_summary: Dict[str, Any],
    run_context: Dict[str, Any],
) -> Dict[str, str]:
    """Archive executive/detailed reports and metadata for future retrieval."""
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    exec_path = output_dir / "executive_summary_report.md"
    detail_path = output_dir / "detailed_decision_report.md"
    meta_path = output_dir / "report_archive_metadata.json"
    exec_path.write_text(executive_report, encoding="utf-8")
    detail_path.write_text(detailed_report, encoding="utf-8")
    metadata = {
        "run_context": run_context,
        "roi_summary": roi_summary,
        "archived_files": {"executive": str(exec_path), "detailed": str(detail_path)},
    }
    meta_path.write_text(json.dumps(metadata, indent=2, default=str), encoding="utf-8")
    return {"executive": str(exec_path), "detailed": str(detail_path), "metadata": str(meta_path)}


# JSON contract builders -------------------------------------------------------

def agent1_to_json(candidates_df: pd.DataFrame, run_context: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "run_id": run_context["run_id"],
        "agent": "Agent1_InventoryScreening",
        "candidates": [
            {
                "SKU": r["SKU"],
                "Candidate_Type": r["candidate_type"],
                "Candidate_Reason": r["candidate_reason"],
                "Severity": r["candidate_severity"],
                "Stock_Health_Ratio": float(r["health_ratio"]),
                "Quality_Status": "Fail" if r["quality_block"] else "Warning" if r["quality_warning"] else "Pass",
                "Send_To_Agent2": bool(r["send_to_agent2"]),
                "HITL_Agent1": bool(r["quality_warning"] or r["quality_block"]),
            }
            for _, r in candidates_df.iterrows()
        ],
        "cycle_route": "continue_to_agent2" if candidates_df["send_to_agent2"].any() else "no_action_report",
    }


def agent2_to_json(internal_df: pd.DataFrame, run_context: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "run_id": run_context["run_id"],
        "agent": "Agent2_InternalForecastingEconomicAnalysis",
        "internal_decisions": [
            {
                "SKU": r["SKU"],
                "Expected_Sales": int(r["expected_sales_units"]),
                "Expected_Revenue": float(r["expected_revenue"]),
                "Expected_Cost": float(r["expected_cost"]),
                "Expected_Profit": float(r["expected_profit"]),
                "Expected_ROI": None if pd.isna(r["expected_roi"]) else float(r["expected_roi"]),
                "EOQ": float(r["EOQ"]),
                "Reorder_Point": float(r["Reorder_Point"]),
                "Safety_Stock": float(r["Safety_Stock"]),
                "Recommended_Qty": int(r["Recommended_Qty_PreBudget"]),
                "Priority": r["internal_priority"],
                "Decision": "Proceed" if r["internal_viable"] else "Hold",
                "Internal_Reason": r["internal_reason"],
                "HITL_Internal": bool(r["HITL_Internal"]),
            }
            for _, r in internal_df.iterrows()
        ],
        "cycle_route": "continue_to_agent3" if (not internal_df.empty and internal_df["internal_viable"].any()) else "rejection_report",
    }


def agent3_to_json(external_df: pd.DataFrame, run_context: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "run_id": run_context["run_id"],
        "agent": "Agent3_ExternalFeasibilityAudit",
        "external_audits": [
            {
                "SKU": r["SKU"],
                "Mapped_Platform_Category": r.get("mapped_olist_category", "unknown"),
                "Mapping_Confidence": 0.60 if r.get("mapped_olist_category", "unknown") == "unknown" else 0.80,
                "Feasibility_Score": float(r["Feasibility_Score"]),
                "Risk_Level": r["Risk_Level"],
                "Delay_Probability": float(r["Delay_Probability"]),
                "Recommended_Delay_Days": int(r["Recommended_Delay_Days"]),
                "External_Reason": r["External_Reason"],
                "Evidence_Sources": ["Olist benchmark", "synthetic external event corpus", "report retrieval"],
                "HITL_External": bool(r["HITL_External"]),
            }
            for _, r in external_df.iterrows()
        ],
    }


def agent4_to_json(final_decisions: pd.DataFrame, roi_summary: Dict[str, Any], run_context: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "run_id": run_context["run_id"],
        "agent": "Agent4_BudgetConstrainedDecision",
        "budget_summary": {
            "Available_Budget": float(run_context["budget_settings"]["available_budget"]),
            "Budget_Used": float(roi_summary.get("Budget_Used", 0.0)),
            "Budget_Remaining": float(roi_summary.get("Budget_Remaining", 0.0)),
            "Seller_ROI": None if pd.isna(roi_summary.get("Seller_ROI", np.nan)) else float(roi_summary.get("Seller_ROI")),
            "Platform_ROI": None if pd.isna(roi_summary.get("Platform_ROI", np.nan)) else float(roi_summary.get("Platform_ROI")),
        },
        "final_decisions": [
            {
                "SKU": r["SKU"],
                "Final_Decision": r["Final_Decision"],
                "Purchase_Quantity": int(r["Purchase_Quantity"]),
                "Purchase_Time": r["Purchase_Time"],
                "Allocated_Budget": float(r["Allocated_Budget"]),
                "Expected_Profit": float(r["Expected_Profit"]),
                "Risk_Adjusted_Profit": None if pd.isna(r.get("allocation_score", np.nan)) else float(r["allocation_score"] * max(r["Allocated_Budget"], 1)),
                "Score": None if pd.isna(r.get("allocation_score", np.nan)) else float(r["allocation_score"]),
                "HITL_Final": bool(r["HITL_Required"]),
                "Approval_Status": "Auto_Approved" if r["Auto_Execute"] else "Pending_HITL" if r["HITL_Required"] else "Approved_Not_Executed",
                "Final_Reason": r["Decision_Reason"],
            }
            for _, r in final_decisions.iterrows()
        ],
    }


# Enhanced runners -------------------------------------------------------------

def run_full_workflow_enhanced(
    supply_path: str | Path,
    olist_zip_path: Optional[str | Path] = None,
    olist_extract_dir: str | Path = "/mnt/data/olist_extracted_final",
    config: Optional[WorkflowConfig | Dict[str, Any]] = None,
    output_dir: str | Path = "/mnt/data/final_workflow_outputs_checked",
    run_id: Optional[str] = None,
) -> Dict[str, Any]:
    """Proposal-complete end-to-end runner with JSON contracts, report archive, and report-window retrieval."""
    if isinstance(config, dict):
        config = load_user_config(config)
    config = config or WorkflowConfig()
    run_context = create_run_context(config, run_id=run_id)
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    supply_df, supply_log = load_retailer_supply_data(supply_path, return_log=True)
    if olist_zip_path is not None and Path(olist_zip_path).exists():
        olist_tables, olist_log = load_olist_platform_data(olist_zip_path, olist_extract_dir, return_log=True)
        olist_bench = build_olist_benchmarks(olist_tables)
    else:
        olist_tables, olist_log, olist_bench = {}, {"missing_tables": ["all"]}, pd.DataFrame()
    supply_with_olist = attach_olist_benchmarks(supply_df, olist_bench)
    supply_with_olist["data_origin"] = "observed_supply_plus_olist_benchmark"

    sales_ts = generate_synthetic_sales_time_series(supply_df, seed=config.random_seed)
    sales_ts["data_origin"] = "synthetic_time_series_extension"
    external_events = generate_synthetic_external_event_corpus(supply_df, seed=config.random_seed)
    external_events["data_origin"] = "synthetic_external_event_corpus"
    historical_reports_all = generate_historical_decision_reports(supply_df, seed=config.random_seed)
    historical_reports_all["data_origin"] = "synthetic_historical_decision_reports"
    historical_reports = retrieve_reports_by_timeframe(historical_reports_all, lookback_days=config.report_lookback_days, top_k=len(historical_reports_all))

    # Agent 1
    health = compute_stock_health(supply_with_olist, sales_ts, config)
    candidates = identify_candidates(health, config)
    agent1_json = agent1_to_json(candidates, run_context)
    num_candidates = int(candidates["send_to_agent2"].sum())
    if num_candidates == 0:
        no_action = generate_no_action_summary(candidates, config)
        executive = f"# No-Action Cycle Summary\n\n{no_action['message']}\n"
        detailed = candidates.to_markdown(index=False)
        archive = archive_reports(output_dir, executive, detailed, {}, run_context)
        candidates.to_csv(output_dir / "01_agent1_candidates.csv", index=False)
        (output_dir / "agent1_output.json").write_text(json.dumps(agent1_json, indent=2, default=str), encoding="utf-8")
        pd.DataFrame([no_action]).to_csv(output_dir / "no_action_summary.csv", index=False)
        return {"status": "no_action", "run_context": run_context, "agent1_json": agent1_json, "candidates": candidates, "archive": archive}

    # Agent 2
    internal = internal_economic_analysis(health, candidates, sales_ts, historical_reports, config)
    agent2_json = agent2_to_json(internal, run_context)
    num_viable = int(internal["internal_viable"].sum()) if not internal.empty else 0
    if num_viable == 0:
        rejection = generate_rejection_report(internal, config)
        executive = f"# Internal Rejection Report\n\n{rejection['message']}\n"
        detailed = internal.to_markdown(index=False) if not internal.empty else "No internal candidates."
        archive = archive_reports(output_dir, executive, detailed, {}, run_context)
        candidates.to_csv(output_dir / "01_agent1_candidates.csv", index=False)
        internal.to_csv(output_dir / "02_agent2_internal_analysis.csv", index=False)
        (output_dir / "agent1_output.json").write_text(json.dumps(agent1_json, indent=2, default=str), encoding="utf-8")
        (output_dir / "agent2_output.json").write_text(json.dumps(agent2_json, indent=2, default=str), encoding="utf-8")
        pd.DataFrame([rejection]).to_csv(output_dir / "rejection_report.csv", index=False)
        return {"status": "rejected_internal", "run_context": run_context, "agent1_json": agent1_json, "agent2_json": agent2_json, "archive": archive, "candidates": candidates, "internal": internal}

    # Agent 3
    external = external_feasibility_audit(internal, supply_with_olist, external_events, config)
    agent3_json = agent3_to_json(external, run_context)
    # Agent 4
    final = budget_constrained_aggregate_decision(internal, external, candidates, config)
    roi_summary = compute_roi_summary(final, config)
    agent4_json = agent4_to_json(final, roi_summary, run_context)
    trace = {
        "num_skus_screened": int(len(supply_df)),
        "num_candidates": num_candidates,
        "num_internal_viable": num_viable,
        "num_external_audited": int(len(external)),
        "supply_audit": supply_log,
        "olist_audit": olist_log,
        "retrieved_report_count": int(len(historical_reports)),
    }
    executive_report, detailed_report = generate_final_reports(final, roi_summary, config, trace)
    evaluation = evaluate_baselines(internal, final, config)
    dynamic_policy = propose_dynamic_budget_policy_from_history(config, historical_reports, recent_roi=roi_summary.get("Seller_ROI"))
    archive = archive_reports(output_dir, executive_report, detailed_report, roi_summary, run_context)

    # Save all data outputs
    supply_df.to_csv(output_dir / "00_supply_data_loaded.csv", index=False)
    supply_with_olist.to_csv(output_dir / "00_supply_with_olist_benchmarks.csv", index=False)
    olist_bench.to_csv(output_dir / "00_olist_benchmarks.csv", index=False)
    sales_ts.to_csv(output_dir / "00_synthetic_sales_timeseries.csv", index=False)
    external_events.to_csv(output_dir / "00_external_event_corpus.csv", index=False)
    historical_reports_all.to_csv(output_dir / "00_historical_decision_reports_all.csv", index=False)
    historical_reports.to_csv(output_dir / "00_historical_decision_reports_retrieved_window.csv", index=False)
    candidates.to_csv(output_dir / "01_agent1_candidates.csv", index=False)
    internal.to_csv(output_dir / "02_agent2_internal_analysis.csv", index=False)
    external.to_csv(output_dir / "03_agent3_external_feasibility.csv", index=False)
    final.to_csv(output_dir / "04_agent4_final_decisions.csv", index=False)
    pd.DataFrame([roi_summary]).to_csv(output_dir / "05_roi_summary.csv", index=False)
    evaluation.to_csv(output_dir / "06_evaluation_baselines.csv", index=False)
    pd.DataFrame([dynamic_policy]).to_csv(output_dir / "07_dynamic_budget_policy_proposal.csv", index=False)
    (output_dir / "agent1_output.json").write_text(json.dumps(agent1_json, indent=2, default=str), encoding="utf-8")
    (output_dir / "agent2_output.json").write_text(json.dumps(agent2_json, indent=2, default=str), encoding="utf-8")
    (output_dir / "agent3_output.json").write_text(json.dumps(agent3_json, indent=2, default=str), encoding="utf-8")
    (output_dir / "agent4_output.json").write_text(json.dumps(agent4_json, indent=2, default=str), encoding="utf-8")
    (output_dir / "workflow_trace.json").write_text(json.dumps(trace, indent=2, default=str), encoding="utf-8")
    (output_dir / "run_context.json").write_text(json.dumps(run_context, indent=2, default=str), encoding="utf-8")

    return {
        "status": "completed",
        "run_context": run_context,
        "config": config,
        "supply": supply_df,
        "supply_with_olist": supply_with_olist,
        "olist_benchmarks": olist_bench,
        "sales_ts": sales_ts,
        "external_events": external_events,
        "historical_reports": historical_reports,
        "candidates": candidates,
        "internal": internal,
        "external": external,
        "final_decisions": final,
        "roi_summary": roi_summary,
        "evaluation": evaluation,
        "dynamic_budget_policy_proposal": dynamic_policy,
        "executive_report": executive_report,
        "detailed_report": detailed_report,
        "agent_json": {"agent1": agent1_json, "agent2": agent2_json, "agent3": agent3_json, "agent4": agent4_json},
        "trace": trace,
        "archive": archive,
        "output_dir": output_dir,
    }


def run_manual_retailer_use_case(supply_path: str | Path, olist_zip_path: str | Path, output_dir: str | Path) -> Dict[str, Any]:
    """Use Case 1: individual retailer manually triggers one decision cycle."""
    cfg = WorkflowConfig(retailer_id="UC1_manual_individual_retailer", run_mode="manual", run_frequency="manual", auto_approval_enabled=False, budget_amount=12000, cash_reserve_ratio=0.20, report_lookback_days=180)
    return run_full_workflow_enhanced(supply_path, olist_zip_path, config=cfg, output_dir=output_dir)


def run_scheduled_automatic_retailer_loop(supply_path: str | Path, olist_zip_path: str | Path, output_dir: str | Path, periods: int = 3) -> Dict[str, Any]:
    """Use Case 2: scheduled automatic retailer loop.

    Runs multiple cycles with different run_ids. Low-risk/low-cost purchases may be
    auto-executed according to WorkflowConfig. Historical reports are archived per cycle.
    """
    base_dir = Path(output_dir)
    results = []
    for i in range(periods):
        cfg = WorkflowConfig(retailer_id="UC2_scheduled_auto_retailer", run_mode="scheduled", run_frequency="weekly", auto_approval_enabled=True, budget_amount=8000, cash_reserve_ratio=0.25, auto_approval_limit=700, max_auto_delay_probability=0.35, report_lookback_days=90, random_seed=42 + i)
        res = run_full_workflow_enhanced(supply_path, olist_zip_path, config=cfg, output_dir=base_dir / f"cycle_{i+1}", run_id=f"UC2_cycle_{i+1}")
        results.append({
            "cycle": i + 1,
            "status": res["status"],
            "output_dir": str(res.get("output_dir", base_dir / f"cycle_{i+1}")),
            "budget_used": res.get("roi_summary", {}).get("Budget_Used", 0.0) if res.get("status") == "completed" else 0.0,
            "num_auto_execute": res.get("roi_summary", {}).get("Num_Auto_Execute", 0) if res.get("status") == "completed" else 0,
            "num_hitl": res.get("roi_summary", {}).get("Num_HITL", 0) if res.get("status") == "completed" else 0,
        })
    summary_df = pd.DataFrame(results)
    base_dir.mkdir(parents=True, exist_ok=True)
    summary_df.to_csv(base_dir / "scheduled_loop_summary.csv", index=False)
    return {"status": "completed", "loop_summary": summary_df, "output_dir": base_dir}


def run_platform_service_use_case(supply_path: str | Path, olist_zip_path: str | Path, output_dir: str | Path, n_retailers: int = 3) -> Dict[str, Any]:
    """Use Case 3: platform service demonstration for multiple retailer profiles.

    Because Olist lacks private retailer inventory, this function simulates multiple
    sellers using the uploaded supply dataset with different budgets/risk settings.
    Olist is used as the platform benchmark layer for all sellers.
    """
    base_dir = Path(output_dir)
    seller_rows = []
    for i in range(n_retailers):
        cfg = WorkflowConfig(
            retailer_id=f"UC3_platform_seller_{i+1:03d}",
            run_mode="platform",
            run_frequency="daily",
            budget_amount=10000 + 5000 * i,
            cash_reserve_ratio=0.15 + 0.03 * i,
            risk_tolerance="medium" if i < 2 else "high",
            auto_approval_enabled=True,
            auto_approval_limit=500 + 250 * i,
            report_lookback_days=120,
            random_seed=100 + i,
        )
        res = run_full_workflow_enhanced(supply_path, olist_zip_path, config=cfg, output_dir=base_dir / cfg.retailer_id, run_id=f"UC3_seller_{i+1:03d}")
        roi = res.get("roi_summary", {}) if res.get("status") == "completed" else {}
        seller_rows.append({
            "retailer_id": cfg.retailer_id,
            "status": res["status"],
            "budget_amount": cfg.budget_amount,
            "budget_used": roi.get("Budget_Used", 0.0),
            "total_profit": roi.get("Total_Profit", 0.0),
            "seller_roi": roi.get("Seller_ROI", np.nan),
            "platform_profit": roi.get("Platform_Profit", 0.0),
            "num_skus_purchased": roi.get("Num_SKUs_Purchased", 0),
            "num_hitl": roi.get("Num_HITL", 0),
        })
    platform_summary = pd.DataFrame(seller_rows)
    base_dir.mkdir(parents=True, exist_ok=True)
    platform_summary.to_csv(base_dir / "platform_multi_retailer_summary.csv", index=False)
    platform_dashboard = {
        "num_retailers": int(len(platform_summary)),
        "total_budget_used": float(platform_summary["budget_used"].sum()),
        "total_seller_profit": float(platform_summary["total_profit"].sum()),
        "total_platform_profit": float(platform_summary["platform_profit"].sum()),
        "average_seller_roi": float(platform_summary["seller_roi"].mean(skipna=True)),
        "total_skus_purchased": int(platform_summary["num_skus_purchased"].sum()),
        "total_hitl_cases": int(platform_summary["num_hitl"].sum()),
        "limitation": "Olist does not contain private seller inventory, so this platform demo uses supply_chain_data as seller-provided inventory and Olist as category/logistics benchmark intelligence.",
    }
    (base_dir / "platform_dashboard_summary.json").write_text(json.dumps(platform_dashboard, indent=2, default=str), encoding="utf-8")
    return {"status": "completed", "platform_summary": platform_summary, "platform_dashboard": platform_dashboard, "output_dir": base_dir}

# Lightweight caches to make notebook execution fast across repeated use cases
_OLIST_TABLE_CACHE: Dict[str, Tuple[Dict[str, pd.DataFrame], Dict[str, Any]]] = {}
_OLIST_BENCHMARK_CACHE: Dict[int, pd.DataFrame] = {}
_load_olist_platform_data_uncached = load_olist_platform_data
_build_olist_benchmarks_uncached = build_olist_benchmarks


def load_olist_platform_data(zip_path: str | Path, extract_dir: str | Path = "/mnt/data/olist_extracted_final", return_log: bool = False):
    key = f"{Path(zip_path).resolve()}::{Path(extract_dir).resolve()}"
    if key not in _OLIST_TABLE_CACHE:
        tables, log = _load_olist_platform_data_uncached(zip_path, extract_dir, return_log=True)
        _OLIST_TABLE_CACHE[key] = (tables, log)
    tables, log = _OLIST_TABLE_CACHE[key]
    return (tables, log) if return_log else tables


def build_olist_benchmarks(tables: Dict[str, pd.DataFrame]) -> pd.DataFrame:
    key = id(tables)
    if key not in _OLIST_BENCHMARK_CACHE:
        _OLIST_BENCHMARK_CACHE[key] = _build_olist_benchmarks_uncached(tables)
    return _OLIST_BENCHMARK_CACHE[key].copy()

# ============================================================================
# Proposal/documentation compatibility layer
# ============================================================================
# These functions provide the exact function names specified in the full
# implementation proposal and the sample-data/model documentation.  Most are
# thin, tested wrappers around the canonical implementation above.  They are
# included so the notebook registry, proposal, documentation, and core Python
# module are name-consistent.


def create_run_id(prefix: str = "run", timestamp: Optional[datetime] = None) -> str:
    """Create a unique workflow run id."""
    timestamp = timestamp or datetime.now()
    return f"{prefix}_{timestamp.strftime('%Y%m%d_%H%M%S')}"


def load_system_config(config_path: Optional[str | Path] = None) -> Dict[str, Any]:
    """Load system configuration from JSON file or return defaults.

    Proposal equivalent of load_user_config. Returns a plain dict so users can
    edit it before constructing WorkflowConfig.
    """
    if config_path is None:
        return asdict(WorkflowConfig())
    with open(config_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    cfg = load_user_config(data)
    return asdict(cfg)


def validate_input_schema(df: pd.DataFrame, schema: Dict[str, Any]) -> Dict[str, Any]:
    """Validate a dataframe against a simple required-column schema.

    schema format: {"required_columns": [...], "numeric_columns": [...]}.
    Returns a validation report rather than raising, so notebook demos can show
    data issues clearly.
    """
    required = schema.get("required_columns", [])
    numeric = schema.get("numeric_columns", [])
    missing = [c for c in required if c not in df.columns]
    non_numeric = [c for c in numeric if c in df.columns and not pd.api.types.is_numeric_dtype(df[c])]
    return {
        "valid": len(missing) == 0 and len(non_numeric) == 0,
        "missing_columns": missing,
        "non_numeric_columns": non_numeric,
        "row_count": int(len(df)),
        "column_count": int(df.shape[1]),
    }


def load_past_reports(time_frame: Dict[str, Any], top_k: int = 5, reports_df: Optional[pd.DataFrame] = None) -> List[Dict[str, Any]]:
    """Load/retrieve past reports for a specified time frame.

    If reports_df is omitted, an empty list is returned.  This keeps the function
    safe in demo mode while still matching the proposal contract.
    """
    if reports_df is None or reports_df.empty:
        return []
    lookback_days = int(time_frame.get("lookback_days", 180))
    query = time_frame.get("query")
    out = retrieve_reports_by_timeframe(reports_df, lookback_days=lookback_days, query=query, top_k=top_k)
    return out.to_dict(orient="records")


def log_agent_step(agent_name: str, inputs: Dict[str, Any], outputs: Dict[str, Any], run_id: str, log_path: Optional[str | Path] = None) -> None:
    """Append one agent execution record to a JSONL audit log."""
    rec = {
        "run_id": run_id,
        "timestamp": datetime.now().isoformat(timespec="seconds"),
        "agent_name": agent_name,
        "inputs": inputs,
        "outputs": outputs,
    }
    if log_path is None:
        return None
    log_path = Path(log_path)
    log_path.parent.mkdir(parents=True, exist_ok=True)
    with log_path.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec, default=str) + "\n")
    return None


def detect_replenishment_risk(health_df: pd.DataFrame) -> pd.DataFrame:
    """Proposal function: extract replenishment risk records from Agent 1 health dataframe."""
    df = health_df.copy()
    if "stock_critical" not in df.columns:
        raise ValueError("health_df must contain stock_critical; run compute_stock_health first")
    df["replenishment_risk"] = df["stock_critical"] & (~df.get("quality_block", False))
    df["replenishment_risk_reason"] = np.where(df["replenishment_risk"], "low stock health ratio", "no replenishment risk")
    return df[["SKU", "replenishment_risk", "replenishment_risk_reason", "health_ratio"]]


def detect_profit_opportunity(screen_df: pd.DataFrame, timeseries_df: Optional[pd.DataFrame] = None, olist_benchmarks: Optional[pd.DataFrame] = None) -> pd.DataFrame:
    """Documentation/proposal function: detect profit opportunities.

    If Agent 1 health columns already exist, use them. Otherwise compute a simple
    gross-margin/trend signal from the supplied data.
    """
    df = screen_df.copy()
    if "profit_opportunity" in df.columns:
        out = df[["SKU", "profit_opportunity"]].copy()
        out["opportunity_reason"] = np.where(out["profit_opportunity"], "existing Agent 1 opportunity flag", "no opportunity")
        return out
    records = []
    for _, row in df.iterrows():
        olist_row = None
        if olist_benchmarks is not None and not olist_benchmarks.empty and "mapped_olist_category" in row:
            m = olist_benchmarks[olist_benchmarks.get("product_category_name_english") == row.get("mapped_olist_category")]
            if not m.empty:
                olist_row = m.iloc[0]
        sig = detect_opportunity_signals(row, timeseries_df if timeseries_df is not None else pd.DataFrame(), olist_row)
        records.append({"SKU": row["SKU"], **sig})
    return pd.DataFrame(records)


def route_after_screening(candidates: pd.DataFrame | List[Dict[str, Any]]) -> Dict[str, Any]:
    """Route control flow after Agent 1 screening."""
    df = pd.DataFrame(candidates)
    if df.empty:
        return {"route": "no_action_report", "num_candidates": 0, "candidate_skus": []}
    send_col = "send_to_agent2" if "send_to_agent2" in df.columns else "Send_To_Agent2"
    mask = df[send_col].astype(bool) if send_col in df.columns else pd.Series(False, index=df.index)
    skus = df.loc[mask, "SKU"].tolist() if "SKU" in df.columns else []
    return {"route": "continue_to_agent2" if skus else "no_action_report", "num_candidates": len(skus), "candidate_skus": skus}


def route_after_agent1(candidates: pd.DataFrame | List[Dict[str, Any]], run_context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Documentation alias for route_after_screening."""
    route = route_after_screening(candidates)
    if run_context:
        route["run_id"] = run_context.get("run_id")
    return route


def agent1_borderline_prompt(candidate_records: List[Dict[str, Any]]) -> str:
    """Generate an LLM prompt for Agent 1 borderline screening."""
    return (
        "You are an inventory screening assistant. Review the following SKU records and decide "
        "whether each SKU should proceed to internal economic analysis. Use only the provided "
        "fields and return JSON with SKU, Candidate_Type, Candidate_Reason, Severity, and "
        "Send_To_Agent2. Records:\n" + json.dumps(candidate_records, indent=2, default=str)
    )


def run_agent1_llm_review(prompt: str, model_config: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
    """No-cost deterministic fallback for Agent 1 LLM review.

    For demo purposes this does not call an API.  It returns an empty list and
    leaves deterministic screening as the source of truth.
    """
    return [{"review_mode": "deterministic_fallback", "prompt_chars": len(prompt), "model_called": False}]


def prepare_candidate_data(candidates: pd.DataFrame, inventory_df: pd.DataFrame, sales_history_df: Optional[pd.DataFrame] = None) -> pd.DataFrame:
    """Join Agent 1 candidate rows to inventory and optional sales aggregates."""
    df = pd.DataFrame(candidates).copy()
    if "SKU" in df.columns:
        df = df.merge(inventory_df, on="SKU", how="left", suffixes=("", "_inventory"))
    if sales_history_df is not None and not sales_history_df.empty:
        agg = sales_history_df.groupby("SKU").agg(hist_units_sold=("units_sold", "sum"), hist_avg_weekly_sales=("units_sold", "mean")).reset_index()
        df = df.merge(agg, on="SKU", how="left")
    return df


def prepare_sku_timeseries(supply_df: pd.DataFrame, timeseries_df: Optional[pd.DataFrame] = None, config: Optional[WorkflowConfig] = None) -> pd.DataFrame:
    """Documentation function: return real or synthetic SKU time-series data."""
    config = config or WorkflowConfig()
    return timeseries_df.copy() if timeseries_df is not None and not timeseries_df.empty else generate_synthetic_sales_time_series(supply_df, seed=config.random_seed)


def forecast_expected_sales(sku_series: pd.DataFrame, horizon: int = 30, method: str = "weighted_MA_trend_ES") -> Dict[str, Any]:
    """Proposal forecast function for one SKU series."""
    if sku_series.empty:
        return {"expected_sales_units": 0, "forecast_method": method, "forecast_uncertainty": 1.0}
    sku = sku_series["SKU"].iloc[0]
    return forecast_sku_demand(sku, sku_series, planning_period_days=horizon)


def forecast_demand(ts_df: pd.DataFrame, sku: str, horizon: int, method: str = "weighted_MA_trend_ES") -> Dict[str, Any]:
    """Documentation alias for forecast_sku_demand."""
    return forecast_sku_demand(sku, ts_df, planning_period_days=horizon)


def compute_eoq_rop_safety_stock(sku_data: pd.Series | Dict[str, Any], expected_sales: int | Dict[str, Any], params: Optional[WorkflowConfig | Dict[str, Any]] = None) -> Dict[str, Any]:
    """Proposal EOQ/ROP/safety-stock function."""
    config = params if isinstance(params, WorkflowConfig) else load_user_config(params or {})
    row = pd.Series(sku_data)
    forecast = expected_sales if isinstance(expected_sales, dict) else {"expected_sales_units": expected_sales, "weekly_forecast": expected_sales / max(config.planning_period_days / 7, 1), "forecast_method": "provided", "forecast_uncertainty": 0.35, "mape_backtest": np.nan}
    return compute_eoq_and_internal_metrics(row, forecast, config)


def compute_internal_economics(sku_record: pd.Series | Dict[str, Any], expected_sales: int | Dict[str, Any], config: Optional[WorkflowConfig | Dict[str, Any]] = None) -> Dict[str, Any]:
    """Documentation alias for internal economics computation."""
    return compute_eoq_rop_safety_stock(sku_record, expected_sales, config)


def estimate_expected_financials(sku_data: pd.Series | Dict[str, Any], recommended_qty: int) -> Dict[str, Any]:
    """Estimate revenue/cost/profit for a SKU and quantity."""
    row = pd.Series(sku_data)
    price = float(row.get("Price", row.get("unit_price", 0.0)))
    cost = float(row.get("Manufacturing costs", 0.0)) + float(row.get("Shipping costs", 0.0))
    if cost == 0 and "unit_purchase_cost" in row:
        cost = float(row["unit_purchase_cost"])
    revenue = price * recommended_qty
    expected_cost = cost * recommended_qty
    expected_profit = revenue - expected_cost
    return {"Expected_Revenue": revenue, "Expected_Cost": expected_cost, "Expected_Profit": expected_profit, "Expected_ROI": expected_profit / expected_cost if expected_cost > 0 else np.nan}


def retrieve_report_context(SKU: str, time_frame: Dict[str, Any], top_k: int = 5, reports_df: Optional[pd.DataFrame] = None) -> List[Dict[str, Any]]:
    """Proposal alias for past report retrieval."""
    query = f"{SKU} inventory purchase decision report"
    tf = dict(time_frame or {})
    tf["query"] = query
    return load_past_reports(tf, top_k=top_k, reports_df=reports_df)


def retrieve_past_decision_context(report_store: pd.DataFrame, sku: str, time_window: Dict[str, Any], k: int = 5) -> List[Dict[str, Any]]:
    """Documentation alias for retrieve_report_context."""
    return retrieve_report_context(sku, time_window, top_k=k, reports_df=report_store)


def detect_internal_opportunity_signals(sku_data: pd.Series | Dict[str, Any], forecast: Dict[str, Any], platform_benchmarks: Optional[pd.Series | Dict[str, Any]] = None) -> Dict[str, Any]:
    """Proposal alias for internal opportunity signal generation."""
    row = pd.Series(sku_data)
    margin = (float(row.get("Price", 0)) - float(row.get("Manufacturing costs", 0)) - float(row.get("Shipping costs", 0))) / max(float(row.get("Price", 1)), 1)
    demand_score = min(float(forecast.get("expected_sales_units", 0)) / 100.0, 1.0)
    platform_score = float(pd.Series(platform_benchmarks).get("olist_category_demand_score", 0)) if platform_benchmarks is not None else 0.0
    score = 0.45 * max(margin, 0) + 0.35 * demand_score + 0.20 * platform_score
    return {"internal_opportunity_score": score, "internal_opportunity_flag": score >= 0.35, "reason": f"margin={margin:.2f}, demand={demand_score:.2f}, platform={platform_score:.2f}"}


def generate_internal_recommendation(candidate_record: Dict[str, Any], metrics: Dict[str, Any]) -> Dict[str, Any]:
    """Combine candidate and internal metrics into Agent 2 recommendation JSON."""
    return {**candidate_record, **metrics, "Send_To_Agent3": bool(metrics.get("internal_viable", False))}


def route_after_internal_analysis(internal_results: pd.DataFrame | List[Dict[str, Any]]) -> Dict[str, Any]:
    """Route control flow after Agent 2."""
    df = pd.DataFrame(internal_results)
    if df.empty:
        return {"route": "internal_rejection_report", "num_viable": 0, "viable_skus": []}
    col = "internal_viable" if "internal_viable" in df.columns else "Internal_Viable"
    mask = df[col].astype(bool) if col in df.columns else pd.Series(False, index=df.index)
    skus = df.loc[mask, "SKU"].tolist() if "SKU" in df.columns else []
    return {"route": "continue_to_agent3" if skus else "internal_rejection_report", "num_viable": len(skus), "viable_skus": skus}


def route_after_agent2(internal_decisions: pd.DataFrame | List[Dict[str, Any]], run_context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Documentation alias for route_after_internal_analysis."""
    route = route_after_internal_analysis(internal_decisions)
    if run_context:
        route["run_id"] = run_context.get("run_id")
    return route


def build_sku_to_platform_mapping(seller_skus: pd.DataFrame, olist_products: pd.DataFrame, mapping_rules: Optional[Dict[str, str]] = None) -> pd.DataFrame:
    """Map seller SKU product types to representative Olist categories/products."""
    df = seller_skus[["SKU", "Product type"]].copy() if "Product type" in seller_skus.columns else seller_skus.copy()
    rules = mapping_rules or {}
    df["mapped_olist_category"] = df["Product type"].apply(lambda x: rules.get(str(x).lower(), map_product_type_to_olist_category(x)))
    if "product_category_name" in olist_products.columns:
        # optional representative product by category if translation has already been joined
        df["mapping_method"] = "category_proxy"
    else:
        df["mapping_method"] = "category_proxy_no_product_table"
    return df


def map_sku_to_platform_category(supply_df: pd.DataFrame, olist_translation: Optional[pd.DataFrame] = None) -> pd.DataFrame:
    """Documentation alias for SKU/category mapping."""
    return build_sku_to_platform_mapping(supply_df, pd.DataFrame())


def compute_olist_benchmarks(olist_tables: Dict[str, pd.DataFrame]) -> pd.DataFrame:
    """Proposal alias for build_olist_benchmarks."""
    return build_olist_benchmarks(olist_tables)


def build_olist_category_benchmarks(olist_tables: Dict[str, pd.DataFrame]) -> pd.DataFrame:
    """Documentation function: category-level Olist benchmarks."""
    b = build_olist_benchmarks(olist_tables)
    if b.empty:
        return b
    return b.groupby("product_category_name_english", dropna=False).agg(
        olist_order_count=("olist_order_count", "sum"),
        olist_avg_price=("olist_avg_price", "mean"),
        olist_avg_freight=("olist_avg_freight", "mean"),
        olist_avg_freight_ratio=("olist_avg_freight_ratio", "mean"),
        olist_avg_delivery_days=("olist_avg_delivery_days", "mean"),
        olist_late_rate=("olist_late_rate", "mean"),
        olist_category_demand_score=("olist_category_demand_score", "mean"),
        olist_delivery_reliability_score=("olist_delivery_reliability_score", "mean"),
    ).reset_index()


def build_olist_region_benchmarks(olist_tables: Dict[str, pd.DataFrame]) -> pd.DataFrame:
    """Documentation function: state-level Olist logistics benchmarks."""
    b = build_olist_benchmarks(olist_tables)
    if b.empty or "seller_state" not in b.columns:
        return pd.DataFrame()
    return b.groupby("seller_state", dropna=False).agg(
        olist_order_count=("olist_order_count", "sum"),
        olist_avg_delivery_days=("olist_avg_delivery_days", "mean"),
        olist_late_rate=("olist_late_rate", "mean"),
        olist_delivery_reliability_score=("olist_delivery_reliability_score", "mean"),
    ).reset_index()


def build_static_rag_index(reference_docs: pd.DataFrame | List[Dict[str, Any]], embedding_config: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Build a no-API TF-IDF RAG index object for static references."""
    df = pd.DataFrame(reference_docs)
    if "text" not in df.columns:
        df["text"] = df.astype(str).agg(" ".join, axis=1)
    return {"corpus": df, "embedding_config": embedding_config or {}, "index_type": "tfidf_demo"}


def retrieve_static_context(query: str, retriever: Dict[str, Any], top_k: int = 5, threshold: float = 0.0) -> List[Dict[str, Any]]:
    """Retrieve static context from the demo RAG index."""
    df = retrieve_texts(query, retriever.get("corpus", pd.DataFrame()), top_k=top_k)
    if "similarity" in df.columns:
        df = df[df["similarity"] >= threshold]
    return df.to_dict(orient="records")


def retrieve_external_risk_context(sku_context: Dict[str, Any], event_corpus: pd.DataFrame, live_tools: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
    """Documentation function: retrieve external risk context for a SKU."""
    query = " ".join(str(sku_context.get(k, "")) for k in ["SKU", "Product type", "Location", "Routes", "Transportation modes"])
    return retrieve_texts(query, event_corpus, top_k=5).to_dict(orient="records")


def select_external_tools(internal_record: Dict[str, Any], platform_context: Dict[str, Any]) -> Dict[str, bool]:
    """Select which external tools would be called in a production implementation."""
    risk = internal_record.get("internal_priority", internal_record.get("Priority", "Medium"))
    return {
        "weather_tool": True,
        "news_tool": risk in ["High", "Medium"],
        "policy_tool": True,
        "olist_benchmark_lookup": True,
    }


def get_weather_impact(location: str, date_range: Dict[str, Any], event_corpus: Optional[pd.DataFrame] = None) -> Dict[str, Any]:
    """Demo weather impact lookup from synthetic event corpus."""
    if event_corpus is None:
        return {"risk_score": 0.30, "reason": "weather tool not connected; default medium-low risk"}
    q = f"weather {location}"
    r = retrieve_texts(q, event_corpus[event_corpus.get("source_type", "") == "weather"] if "source_type" in event_corpus else event_corpus, top_k=3)
    return {"risk_score": float(r["risk_score"].mean()) if not r.empty and "risk_score" in r else 0.30, "documents": r.to_dict(orient="records")}


def get_social_unrest_impact(route: str, date_range: Dict[str, Any], event_corpus: Optional[pd.DataFrame] = None) -> Dict[str, Any]:
    """Demo news/social disruption impact lookup."""
    if event_corpus is None:
        return {"risk_score": 0.25, "reason": "news tool not connected; default risk"}
    q = f"news congestion strike disruption {route}"
    r = retrieve_texts(q, event_corpus[event_corpus.get("source_type", "") == "news"] if "source_type" in event_corpus else event_corpus, top_k=3)
    return {"risk_score": float(r["risk_score"].mean()) if not r.empty and "risk_score" in r else 0.25, "documents": r.to_dict(orient="records")}


def get_policy_update_impact(state: str, category: str, date_range: Dict[str, Any], event_corpus: Optional[pd.DataFrame] = None) -> Dict[str, Any]:
    """Demo policy impact lookup."""
    if event_corpus is None:
        return {"risk_score": 0.20, "reason": "policy tool not connected; default risk"}
    q = f"policy customs regulation {state} {category}"
    r = retrieve_texts(q, event_corpus[event_corpus.get("source_type", "") == "policy"] if "source_type" in event_corpus else event_corpus, top_k=3)
    return {"risk_score": float(r["risk_score"].mean()) if not r.empty and "risk_score" in r else 0.20, "documents": r.to_dict(orient="records")}


def score_external_feasibility(internal_record: Dict[str, Any], benchmarks: Dict[str, Any] | pd.Series, external_signals: Dict[str, Any] | List[Dict[str, Any]]) -> Dict[str, Any]:
    """Score external feasibility from benchmark and external signal risks."""
    b = pd.Series(benchmarks)
    risks = []
    if isinstance(external_signals, dict):
        for v in external_signals.values():
            if isinstance(v, dict) and "risk_score" in v:
                risks.append(float(v["risk_score"]))
    elif isinstance(external_signals, list):
        risks += [float(x.get("risk_score", 0.3)) for x in external_signals if isinstance(x, dict)]
    olist_late = float(np.nan_to_num(b.get("olist_late_rate", 0.2), nan=0.2))
    avg_risk = float(np.mean(risks + [olist_late])) if risks or not pd.isna(olist_late) else 0.3
    feasibility = float(np.clip(1 - avg_risk, 0, 1))
    return {
        "SKU": internal_record.get("SKU"),
        "Feasibility_Score": feasibility,
        "Risk_Level": "Low" if feasibility >= 0.75 else "Medium" if feasibility >= 0.5 else "High" if feasibility >= 0.3 else "Critical",
        "Delay_Probability": avg_risk,
        "Recommended_Delay_Days": int(round(avg_risk * 10)),
        "External_Reason": f"external risk={avg_risk:.2f}, olist_late={olist_late:.2f}",
        "HITL_External": bool(avg_risk >= 0.6),
    }


def compute_external_feasibility(internal_decisions: pd.DataFrame, platform_benchmarks: pd.DataFrame, external_context: pd.DataFrame | List[Dict[str, Any]], config: Optional[WorkflowConfig] = None) -> pd.DataFrame:
    """Documentation-compatible external feasibility computation."""
    config = config or WorkflowConfig()
    events = pd.DataFrame(external_context)
    if "risk_score" not in events.columns and not events.empty:
        events["risk_score"] = 0.3
    # Build a minimal supply-like dataframe from internal_decisions when direct supply fields are absent
    if all(c in internal_decisions.columns for c in ["Location", "Routes", "Transportation modes", "Lead times", "Shipping times", "Shipping carriers"]):
        supply_like = internal_decisions
    else:
        supply_like = internal_decisions.copy()
        for c, val in {"Location": "unknown", "Routes": "Route A", "Transportation modes": "Road", "Lead times": 10, "Shipping times": 5, "Shipping carriers": "Carrier B"}.items():
            if c not in supply_like.columns:
                supply_like[c] = val
    return external_feasibility_audit(internal_decisions, supply_like, events, config)


def load_budget_settings(user_config: WorkflowConfig | Dict[str, Any]) -> Dict[str, Any]:
    """Proposal alias for load_user_budget_settings."""
    return load_user_budget_settings(user_config)


def compute_budget_available(user_config: WorkflowConfig | Dict[str, Any]) -> Dict[str, Any]:
    """Documentation function: compute available budget after reserve."""
    return load_user_budget_settings(user_config)


def merge_agent_outputs(agent1: pd.DataFrame, agent2: pd.DataFrame, agent3: pd.DataFrame, budget: Optional[Dict[str, Any]] = None) -> pd.DataFrame:
    """Merge Agent 1/2/3 outputs for Agent 4."""
    df = pd.DataFrame(agent2).merge(pd.DataFrame(agent3), on="SKU", how="left")
    a1 = pd.DataFrame(agent1)
    if not a1.empty and "SKU" in a1.columns:
        df = df.merge(a1, on="SKU", how="left", suffixes=("", "_agent1"))
    if budget:
        for k, v in budget.items():
            df[f"budget_{k}"] = v
    return df


def apply_hard_guardrails(merged_df: pd.DataFrame, policy: Optional[Dict[str, Any]] = None) -> pd.DataFrame:
    """Apply quality/profit/data guardrail flags before final allocation."""
    policy = policy or {}
    defect_threshold = policy.get("quality_defect_block_threshold", 5.0)
    df = merged_df.copy()
    df["hard_guardrail_block"] = False
    reasons = []
    for _, row in df.iterrows():
        r = []
        if row.get("quality_block", False) or row.get("Defect rates", 0) > defect_threshold:
            r.append("quality_block")
        if row.get("internal_viable") is False:
            r.append("not_internally_viable")
        if pd.isna(row.get("Feasibility_Score", np.nan)):
            r.append("missing_external_feasibility")
        reasons.append(";".join(r))
    df["hard_guardrail_reason"] = reasons
    df["hard_guardrail_block"] = df["hard_guardrail_reason"].astype(bool)
    return df


def compute_risk_adjusted_scores(eligible_df: pd.DataFrame) -> pd.DataFrame:
    """Compute risk-adjusted allocation score for budget ranking."""
    df = eligible_df.copy()
    priority_weight = df.get("internal_priority", pd.Series("Medium", index=df.index)).map({"High": 1.4, "Medium": 1.1, "Low": 1.0}).fillna(1.0)
    feasible = df.get("Feasibility_Score", pd.Series(0.0, index=df.index)).fillna(0.0)
    profit = df.get("expected_profit", pd.Series(0.0, index=df.index)).fillna(0.0)
    cost = df.get("expected_cost", pd.Series(0.0, index=df.index)).replace(0, np.nan)
    df["Risk_Adjusted_Profit"] = profit * feasible * priority_weight
    df["Score"] = (df["Risk_Adjusted_Profit"] / cost).replace([np.inf, -np.inf], np.nan).fillna(-np.inf)
    return df.sort_values("Score", ascending=False)


def score_purchase_candidates(internal_decisions: pd.DataFrame, external_audits: pd.DataFrame, config: Optional[WorkflowConfig] = None) -> pd.DataFrame:
    """Documentation alias: merge and score purchase candidates."""
    merged = pd.DataFrame(internal_decisions).merge(pd.DataFrame(external_audits), on="SKU", how="left")
    return compute_risk_adjusted_scores(merged)


def allocate_budget_by_rank(scored_df: pd.DataFrame, budget_settings: WorkflowConfig | Dict[str, Any]) -> pd.DataFrame:
    """Allocate budget using precomputed ranking scores.

    This function is a lightweight standalone allocator. The canonical project
    allocator remains budget_constrained_aggregate_decision.
    """
    cfg = budget_settings if isinstance(budget_settings, WorkflowConfig) else load_user_config(budget_settings)
    df = scored_df.sort_values("Score" if "Score" in scored_df.columns else scored_df.columns[-1], ascending=False).copy()
    remaining = cfg.available_budget
    allocated = []
    for _, row in df.iterrows():
        unit_cost = float(row.get("unit_purchase_cost", row.get("Expected_Cost", 0) / max(row.get("Recommended_Qty_PreBudget", 1), 1)))
        target_qty = int(row.get("Recommended_Qty_PreBudget", row.get("Recommended_Qty", 0)))
        max_cost = min(cfg.max_spend_per_sku, remaining)
        qty = int(math.floor(max_cost / max(unit_cost, 0.01)))
        qty = max(0, min(target_qty, qty))
        cost = qty * unit_cost
        remaining -= cost
        rec = row.to_dict()
        rec.update({"Allocated_Budget": cost, "Purchase_Quantity": qty, "Budget_Remaining_After_SKU": remaining})
        allocated.append(rec)
    return pd.DataFrame(allocated)


def allocate_budget_to_skus(scored_candidates: pd.DataFrame, budget_state: WorkflowConfig | Dict[str, Any]) -> pd.DataFrame:
    """Documentation alias for allocate_budget_by_rank."""
    return allocate_budget_by_rank(scored_candidates, budget_state)


def determine_purchase_timing(allocation_df: pd.DataFrame) -> pd.DataFrame:
    """Determine purchase timing from risk level and delay days."""
    df = allocation_df.copy()
    def timing(row):
        if row.get("Purchase_Quantity", 0) <= 0:
            return "No purchase"
        risk = row.get("Risk_Level", "Medium")
        d = int(row.get("Recommended_Delay_Days", 0) or 0)
        if risk == "Low":
            return "Immediate"
        if risk == "Medium":
            return f"Delay {max(3, d)} days"
        return f"Delay {max(5, d)} days and review"
    df["Purchase_Time"] = df.apply(timing, axis=1)
    return df


def apply_approval_policy(decision_df: pd.DataFrame, budget_settings: WorkflowConfig | Dict[str, Any]) -> pd.DataFrame:
    """Apply manual/automatic approval policy to final decisions."""
    cfg = budget_settings if isinstance(budget_settings, WorkflowConfig) else load_user_config(budget_settings)
    df = decision_df.copy()
    if "HITL_Required" not in df.columns:
        df["HITL_Required"] = False
    if "Allocated_Budget" not in df.columns:
        df["Allocated_Budget"] = df.get("Expected_Cost", 0)
    if "Delay_Probability" not in df.columns:
        df["Delay_Probability"] = 1.0
    df["Auto_Execute"] = cfg.auto_approval_enabled & (~df["HITL_Required"].astype(bool)) & (df["Allocated_Budget"] <= cfg.auto_approval_limit) & (df["Delay_Probability"] <= cfg.max_auto_delay_probability)
    df["Approval_Status"] = np.where(df["Auto_Execute"], "auto_executed", np.where(df["HITL_Required"].astype(bool), "pending_human_review", "approved_not_executed"))
    return df


def execute_purchase_orders(decision_df: pd.DataFrame, integration_config: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
    """Mock purchase-order execution for demo purposes."""
    integration_config = integration_config or {"mode": "demo_no_real_order"}
    records = []
    for _, row in decision_df.iterrows():
        if bool(row.get("Auto_Execute", False)) or row.get("Approval_Status") == "approved_by_user":
            records.append({"SKU": row["SKU"], "quantity": int(row.get("Purchase_Quantity", 0)), "status": "mock_order_created", "integration_mode": integration_config.get("mode")})
    return records


def compute_roi_and_budget_summary(final_decisions: pd.DataFrame, config: WorkflowConfig | Dict[str, Any]) -> Dict[str, Any]:
    """Documentation alias for compute_roi_summary."""
    cfg = config if isinstance(config, WorkflowConfig) else load_user_config(config)
    return compute_roi_summary(final_decisions, cfg)


def generate_detailed_decision_report(decision_df: pd.DataFrame, agent_logs: Optional[Dict[str, Any]] = None) -> str:
    """Generate detailed markdown report from decision table."""
    cfg = WorkflowConfig(retailer_id=agent_logs.get("retailer_id", "demo") if agent_logs else "demo")
    roi = compute_roi_summary(decision_df, cfg)
    trace = agent_logs or {}
    _, detailed = generate_final_reports(decision_df, roi, cfg, trace)
    return detailed


def generate_executive_summary(roi_summary: Dict[str, Any], portfolio_stats: Optional[Dict[str, Any]] = None) -> str:
    """Generate executive markdown summary."""
    portfolio_stats = portfolio_stats or {}
    lines = ["# Executive Summary", "", f"- Total expected profit: {roi_summary.get('Total_Profit', 0):.2f}", f"- Budget used: {roi_summary.get('Budget_Used', 0):.2f}", f"- Seller ROI: {roi_summary.get('Seller_ROI', np.nan)}"]
    for k, v in portfolio_stats.items():
        lines.append(f"- {k}: {v}")
    return "\n".join(lines)


def generate_decision_reports(agent_logs: Dict[str, Any], final_decisions: pd.DataFrame, roi_summary: Dict[str, Any]) -> Dict[str, str]:
    """Documentation function: generate detailed and executive reports."""
    return {"executive_summary": generate_executive_summary(roi_summary, agent_logs), "detailed_decision_report": generate_detailed_decision_report(final_decisions, agent_logs)}


def archive_and_index_reports(report_dict: Dict[str, str], storage_backend: str | Path, vector_store: Optional[Any] = None) -> Dict[str, Any]:
    """Documentation function: archive reports and optionally return vector-index metadata."""
    storage = Path(storage_backend)
    storage.mkdir(parents=True, exist_ok=True)
    paths = {}
    for name, text in report_dict.items():
        p = storage / f"{name}.md"
        p.write_text(text, encoding="utf-8")
        paths[name] = str(p)
    return {"archived_paths": paths, "indexed": vector_store is not None}

# =============================================================================
# Production LangChain/Azure OpenAI extension + custom user input normalization
# =============================================================================
import re
import sys
from dataclasses import fields



def normalize_user_input_payload(payload: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Normalize all supported website/custom user input shapes into WorkflowConfig fields.

    Supports flat dictionaries and nested dictionaries commonly emitted by the
    web demo, notebooks, or API clients: config, retailer_settings, budget_settings,
    schedule_settings, approval_settings, threshold_settings, evaluation_metrics,
    dynamic_budget_policy, and misc metadata. Unknown keys are preserved under
    `extra_user_inputs` so no custom input is silently lost.
    """
    payload = dict(payload or {})
    if "config" in payload and isinstance(payload["config"], dict):
        # API may pass {config:{...}}; merge with top-level overrides.
        nested = dict(payload.pop("config"))
        nested.update(payload)
        payload = nested

    aliases = {
        "retailerId": "retailer_id",
        "retailerID": "retailer_id",
        "seller_id": "retailer_id",
        "mode": "run_mode",
        "frequency": "run_frequency",
        "runFrequency": "run_frequency",
        "planningDays": "planning_period_days",
        "planning_period": "planning_period_days",
        "lookbackDays": "report_lookback_days",
        "reportLookbackDays": "report_lookback_days",
        "budget": "budget_amount",
        "budgetAmount": "budget_amount",
        "cashReserve": "cash_reserve_ratio",
        "cashReserveRatio": "cash_reserve_ratio",
        "maxSpendSku": "max_spend_per_sku",
        "maxSpendPerSku": "max_spend_per_sku",
        "max_spend_sku": "max_spend_per_sku",
        "minRoi": "min_roi_threshold",
        "minROI": "min_roi_threshold",
        "riskTolerance": "risk_tolerance",
        "autoApproval": "auto_approval_enabled",
        "autoApprovalEnabled": "auto_approval_enabled",
        "autoApprovalLimit": "auto_approval_limit",
        "maxDelayProbability": "max_delay_probability",
        "maxAutoDelayProbability": "max_auto_delay_probability",
        "maxAutoExternalRisk": "max_auto_external_risk",
        "healthRatioThreshold": "health_ratio_threshold",
        "defectBlockThreshold": "quality_defect_block_threshold",
        "defectWarningThreshold": "quality_defect_warning_threshold",
        "holdingCostRate": "holding_cost_rate",
        "orderingCost": "ordering_cost",
        "serviceFeeRatio": "service_fee_ratio",
        "serviceCostRatio": "service_cost_ratio",
        "allowPartialPurchase": "allow_partial_purchase",
        "randomSeed": "random_seed",
        "custom_timeframe_days": "report_lookback_days",
        "customTimeframeDays": "report_lookback_days",
        "lookback_timeframe_days": "report_lookback_days",
        "use_past_reports": "use_past_reports",
        "usePastReports": "use_past_reports",
        "objective": "evaluation_objective",
        "track": "evaluation_track",
        "cycles": "cycles",
        "nRetailers": "n_retailers",
        "n_retailers": "n_retailers",
    }

    nested_groups = [
        "retailer_settings", "seller_settings", "budget_settings", "schedule_settings",
        "approval_settings", "threshold_settings", "evaluation_metrics",
        "workflow_settings", "dynamic_budget_policy", "platform_settings",
        "report_retrieval", "form_fields", "debug",
    ]
    flat: Dict[str, Any] = {}
    for k, v in payload.items():
        if k in nested_groups and isinstance(v, dict):
            for nk, nv in v.items():
                flat[aliases.get(nk, nk)] = nv
        else:
            flat[aliases.get(k, k)] = v

    config_fields = {f.name: f for f in fields(WorkflowConfig)}
    normalized: Dict[str, Any] = {}
    extras: Dict[str, Any] = {}
    bool_keys = {"auto_approval_enabled", "allow_partial_purchase"}
    int_keys = {"planning_period_days", "report_lookback_days", "random_seed"}
    float_keys = {
        "budget_amount", "cash_reserve_ratio", "max_spend_per_sku", "min_roi_threshold",
        "max_delay_probability", "auto_approval_limit", "max_auto_delay_probability",
        "health_ratio_threshold", "quality_defect_block_threshold", "quality_defect_warning_threshold",
        "holding_cost_rate", "ordering_cost", "service_fee_ratio", "service_cost_ratio",
    }

    for k, v in flat.items():
        if k in config_fields:
            try:
                if k in bool_keys:
                    if isinstance(v, str):
                        v = v.strip().lower() in {"true", "1", "yes", "y", "on"}
                    else:
                        v = bool(v)
                elif k in int_keys:
                    v = int(v)
                elif k in float_keys:
                    v = float(v)
            except Exception:
                # keep original if casting fails, validation can flag it later
                pass
            normalized[k] = v
        else:
            extras[k] = v

    # Normalize bounded ratios and sensible defaults.
    for ratio_key in ["cash_reserve_ratio", "min_roi_threshold", "max_delay_probability", "max_auto_delay_probability",
                      "health_ratio_threshold", "holding_cost_rate", "service_fee_ratio", "service_cost_ratio"]:
        if ratio_key in normalized:
            try:
                normalized[ratio_key] = min(max(float(normalized[ratio_key]), 0.0), 1.0)
            except Exception:
                pass
    if "risk_tolerance" in normalized:
        rt = str(normalized["risk_tolerance"]).lower()
        normalized["risk_tolerance"] = rt if rt in {"low", "medium", "high"} else "medium"
    if "run_frequency" in normalized:
        rf = str(normalized["run_frequency"]).lower()
        normalized["run_frequency"] = rf if rf in {"manual", "daily", "weekly", "monthly", "hourly", "event_driven"} else "manual"
    if "run_mode" in normalized:
        rm = str(normalized["run_mode"]).lower()
        normalized["run_mode"] = rm if rm in {"manual", "scheduled", "platform", "custom"} else rm
    if "max_auto_external_risk" in normalized:
        risk = str(normalized["max_auto_external_risk"]).title()
        normalized["max_auto_external_risk"] = risk if risk in {"Low", "Medium", "High", "Critical"} else "Medium"

    normalized["extra_user_inputs"] = extras
    return normalized


def config_from_user_inputs(payload: Optional[Dict[str, Any]] = None) -> WorkflowConfig:
    """Create WorkflowConfig from arbitrary custom website/notebook/API user inputs."""
    normalized = normalize_user_input_payload(payload)
    normalized.pop("extra_user_inputs", None)
    return load_user_config(normalized)


def validate_custom_user_inputs(payload: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Validate custom setup inputs and return normalized config + warnings/errors."""
    normalized = normalize_user_input_payload(payload)
    cfg = config_from_user_inputs(normalized)
    warnings: List[str] = []
    errors: List[str] = []
    if cfg.budget_amount <= 0:
        errors.append("budget_amount must be positive")
    if not (0 <= cfg.cash_reserve_ratio < 1):
        errors.append("cash_reserve_ratio must be in [0, 1)")
    if cfg.max_spend_per_sku <= 0:
        warnings.append("max_spend_per_sku is non-positive; budget allocation may reject all purchases")
    if cfg.auto_approval_enabled and cfg.auto_approval_limit <= 0:
        warnings.append("auto approval is enabled but auto_approval_limit is non-positive")
    if cfg.report_lookback_days <= 0:
        warnings.append("report_lookback_days should be positive for historical report retrieval")
    if cfg.planning_period_days <= 0:
        errors.append("planning_period_days must be positive")
    valid = not errors
    return {
        "ok": valid,
        "is_valid": valid,
        "status": "valid" if valid else "invalid",
        "config": asdict(cfg),
        "normalized": normalized,
        "warnings": warnings,
        "errors": errors,
        "extra_user_inputs": normalized.get("extra_user_inputs", {}),
    }

@dataclass
class AzureOpenAILangChainConfig:
    """Azure OpenAI configuration used by LangChain."""

    deployment: str = os.getenv("AZURE_OPENAI_CHAT_DEPLOYMENT", "gpt-4o")
    endpoint: str = os.getenv("AZURE_OPENAI_ENDPOINT", "")
    api_key: str = os.getenv("AZURE_OPENAI_API_KEY", "")
    api_version: str = os.getenv("AZURE_OPENAI_API_VERSION", "2024-02-15-preview")
    temperature: float = 0.0
    max_tokens: int = 900
    timeout: int = 60
    max_retries: int = 2

    def is_configured(self) -> bool:
        return bool(self.api_key and self.endpoint and self.deployment)


def langchain_is_available() -> bool:
    """Return True when LangChain + langchain-openai are installed."""
    try:
        import langchain_openai  # noqa: F401
        import langchain_core  # noqa: F401
        return True
    except Exception:
        return False


def create_azure_chat_model(settings: Optional[AzureOpenAILangChainConfig] = None):
    """Create a LangChain AzureChatOpenAI model.

    This function intentionally imports LangChain lazily so deterministic demo mode
    works even when LangChain is not installed.
    """
    settings = settings or AzureOpenAILangChainConfig()
    if not settings.is_configured():
        raise RuntimeError(
            "Azure OpenAI is not configured. Set AZURE_OPENAI_API_KEY, "
            "AZURE_OPENAI_ENDPOINT, and AZURE_OPENAI_CHAT_DEPLOYMENT."
        )
    try:
        from langchain_openai import AzureChatOpenAI
    except Exception as exc:
        raise RuntimeError(
            "LangChain integration is not installed. Run: pip install langchain langchain-openai"
        ) from exc
    return AzureChatOpenAI(
        azure_deployment=settings.deployment,
        azure_endpoint=settings.endpoint,
        api_key=settings.api_key,
        api_version=settings.api_version,
        temperature=settings.temperature,
        max_tokens=settings.max_tokens,
        timeout=settings.timeout,
        max_retries=settings.max_retries,
    )


def _extract_json(text: str) -> Any:
    """Extract JSON from a model response robustly."""
    if not isinstance(text, str):
        return text
    text = text.strip()
    text = re.sub(r"^```(?:json)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    try:
        return json.loads(text)
    except Exception:
        pass
    match = re.search(r"(\{.*\}|\[.*\])", text, flags=re.DOTALL)
    if match:
        return json.loads(match.group(1))
    raise ValueError("Model response did not contain valid JSON")


def invoke_langchain_json(
    system_prompt: str,
    user_payload: Dict[str, Any],
    settings: Optional[AzureOpenAILangChainConfig] = None,
    fallback: Optional[Any] = None,
) -> Any:
    """Invoke Azure GPT-4o through LangChain and parse a JSON response.

    If live mode is unavailable, returns fallback with diagnostic metadata rather
    than crashing the whole workflow.
    """
    settings = settings or AzureOpenAILangChainConfig()
    if not settings.is_configured() or not langchain_is_available():
        return {
            "llm_available": False,
            "reason": "Azure OpenAI not configured or LangChain not installed",
            "fallback": fallback,
        }
    try:
        from langchain_prompts import ChatPromptTemplate
        from langchain_output_parsers import StrOutputParser
        llm = create_azure_chat_model(settings)
        prompt = ChatPromptTemplate.from_messages([
            ("system", system_prompt),
            ("human", "Return valid JSON only. Input payload:\n{payload}"),
        ])
        chain = prompt | llm | StrOutputParser()
        raw = chain.invoke({"payload": json.dumps(user_payload, ensure_ascii=False, default=str)})
        parsed = _extract_json(raw)
        return {"llm_available": True, "raw": raw, "parsed": parsed}
    except Exception as exc:  # keep production workflow resilient
        return {"llm_available": False, "error": str(exc), "fallback": fallback}


# -----------------------------
# Production prompt templates
# -----------------------------

AGENT1_BORDERLINE_SYSTEM_PROMPT = """You are Agent 1, the Inventory Screening and Candidate Generation Agent.
Your task is to review candidate SKU records generated by deterministic screening.
Do not make purchase decisions. Decide only whether each SKU deserves deeper analysis.
Use the fields provided: stock health, demand indicators, defect/inspection status, candidate type, candidate reason, and user thresholds.
Return JSON with key `reviews`, a list of objects: SKU, keep_candidate, corrected_candidate_type, severity, hitl_required, explanation.
Respect quality guardrails: serious defect or failed inspection should not become an automatic purchase candidate; it may become a quality review candidate.
"""

AGENT2_FORECAST_SYSTEM_PROMPT = """You are Agent 2, the Internal Forecasting and Economic Analysis Agent.
Your task is to review deterministic forecasts, EOQ, safety stock, expected revenue, cost, profit, and internal viability.
You may refine qualitative explanations and confidence scores, but do not invent prices, costs, or sales data not present in the payload.
Return JSON with key `reviews`, a list of objects: SKU, forecast_comment, opportunity_comment, confidence, hitl_required, internal_reason.
"""

AGENT3_EXTERNAL_SYSTEM_PROMPT = """You are Agent 3, the External Search and Feasibility Audit Agent.
Your task is to review each proposed internal purchase using platform benchmark data, retrieved event context, logistics risk, weather/news/policy references, and delay probability.
Return JSON with key `reviews`, a list of objects: SKU, feasibility_comment, risk_level_review, delay_comment, hitl_required, external_reason.
Do not execute purchases. Do not change hard financial calculations.
"""

AGENT4_DECISION_SYSTEM_PROMPT = """You are Agent 4, the Budget-Constrained Aggregate Decision Explanation Agent.
The deterministic system already calculated final purchase actions. Your task is to produce concise manager-facing explanations and verify consistency with budget, risk, and HITL rules.
Return JSON with key `explanations`, a list of objects: SKU, explanation, consistency_check, manager_action_needed.
Do not override deterministic calculations or budget allocation.
"""

REPORT_GENERATION_SYSTEM_PROMPT = """You are a business report writer for an e-commerce platform inventory decision tool.
Generate a concise executive summary and a detailed report from the agent outputs.
Mention: number of SKUs screened, candidates, viable SKUs, external risk findings, budget used, expected profit, ROI, and HITL approvals required.
Return JSON with keys: executive_summary_markdown, detailed_report_markdown, reviewer_notes.
"""


def _df_records(df: Optional[pd.DataFrame], limit: int = 20) -> List[Dict[str, Any]]:
    if df is None or df.empty:
        return []
    return df.head(limit).replace({pd.NA: None}).to_dict(orient="records")


def agent1_llm_review(candidates: pd.DataFrame, config: WorkflowConfig, settings: Optional[AzureOpenAILangChainConfig]) -> Dict[str, Any]:
    payload = {
        "config": asdict(config),
        "candidate_records": _df_records(candidates, 50),
        "instruction": "Review only borderline/review-needed candidates and return JSON.",
    }
    return invoke_langchain_json(AGENT1_BORDERLINE_SYSTEM_PROMPT, payload, settings=settings, fallback={"reviews": []})


def agent2_llm_review(internal: pd.DataFrame, historical_reports: pd.DataFrame, config: WorkflowConfig, settings: Optional[AzureOpenAILangChainConfig]) -> Dict[str, Any]:
    payload = {
        "config": asdict(config),
        "internal_analysis_records": _df_records(internal, 50),
        "retrieved_report_context": _df_records(historical_reports, 10),
        "instruction": "Review internal economic analysis, expected sales, and profit logic.",
    }
    return invoke_langchain_json(AGENT2_FORECAST_SYSTEM_PROMPT, payload, settings=settings, fallback={"reviews": []})


def agent3_llm_review(external: pd.DataFrame, external_events: pd.DataFrame, olist_benchmarks: pd.DataFrame, config: WorkflowConfig, settings: Optional[AzureOpenAILangChainConfig]) -> Dict[str, Any]:
    payload = {
        "config": asdict(config),
        "external_feasibility_records": _df_records(external, 50),
        "retrieved_event_context": _df_records(external_events, 20),
        "olist_benchmark_sample": _df_records(olist_benchmarks, 20),
        "instruction": "Review logistics/weather/news/policy feasibility reasoning.",
    }
    return invoke_langchain_json(AGENT3_EXTERNAL_SYSTEM_PROMPT, payload, settings=settings, fallback={"reviews": []})


def agent4_llm_explanations(final_decisions: pd.DataFrame, roi_summary: Dict[str, Any], config: WorkflowConfig, settings: Optional[AzureOpenAILangChainConfig]) -> Dict[str, Any]:
    payload = {
        "config": asdict(config),
        "final_decision_records": _df_records(final_decisions, 80),
        "roi_summary": roi_summary,
        "instruction": "Generate manager-facing explanations for final decisions.",
    }
    return invoke_langchain_json(AGENT4_DECISION_SYSTEM_PROMPT, payload, settings=settings, fallback={"explanations": []})


def report_llm_generation(trace: Dict[str, Any], final_decisions: pd.DataFrame, roi_summary: Dict[str, Any], config: WorkflowConfig, settings: Optional[AzureOpenAILangChainConfig]) -> Dict[str, Any]:
    payload = {
        "config": asdict(config),
        "trace": trace,
        "final_decision_records": _df_records(final_decisions, 80),
        "roi_summary": roi_summary,
    }
    return invoke_langchain_json(REPORT_GENERATION_SYSTEM_PROMPT, payload, settings=settings, fallback={})


def _save_llm_json(output_dir: Path, name: str, data: Dict[str, Any]) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / name).write_text(json.dumps(data, indent=2, ensure_ascii=False, default=str), encoding="utf-8")


def _attach_explanations(final_df: pd.DataFrame, llm_result: Dict[str, Any]) -> pd.DataFrame:
    df = final_df.copy()
    parsed = llm_result.get("parsed", {}) if isinstance(llm_result, dict) else {}
    explanations = parsed.get("explanations", []) if isinstance(parsed, dict) else []
    if explanations:
        exp_df = pd.DataFrame(explanations)
        if "SKU" in exp_df.columns:
            df = df.merge(exp_df, on="SKU", how="left")
    return df


def run_production_workflow(
    supply_path: str | Path,
    olist_zip_path: str | Path,
    output_dir: str | Path,
    config: Optional[Dict[str, Any] | WorkflowConfig] = None,
    use_llm: bool = False,
    azure_settings: Optional[AzureOpenAILangChainConfig] = None,
    run_id: Optional[str] = None,
) -> Dict[str, Any]:
    """Run the production workflow.

    When use_llm=False, this delegates to the deterministic complete workflow.
    When use_llm=True, it runs Azure GPT-4o/LangChain review layers for Agents
    1-4 and report generation, then saves the LLM audit outputs alongside the
    deterministic outputs. The deterministic final decisions remain the source
    of truth for safety.
    """
    azure_settings = azure_settings or AzureOpenAILangChainConfig()
    if isinstance(config, dict):
        cfg = config_from_user_inputs(config)
    else:
        cfg = config or WorkflowConfig()

    output_dir = Path(output_dir)
    result = run_full_workflow_enhanced(
        supply_path=supply_path,
        olist_zip_path=olist_zip_path,
        config=cfg,
        output_dir=output_dir,
        run_id=run_id,
    )

    llm_audit: Dict[str, Any] = {
        "use_llm_requested": bool(use_llm),
        "langchain_available": langchain_is_available(),
        "azure_configured": azure_settings.is_configured(),
        "timestamp": datetime.utcnow().isoformat(),
        "notes": "Deterministic calculations remain authoritative; LLM output is review/explanation layer.",
    }

    if result.get("status") != "completed":
        _save_llm_json(output_dir, "production_llm_audit.json", llm_audit)
        return {**result, "llm_audit": llm_audit}

    if use_llm:
        candidates = result.get("candidates")
        internal = result.get("internal")
        external = result.get("external")
        final = result.get("final_decisions")
        roi_summary = result.get("roi_summary", {})
        historical_reports = result.get("historical_reports")
        external_events = result.get("external_events")
        olist_benchmarks = result.get("olist_benchmarks")
        trace = result.get("trace", {})

        llm_audit["agent1_review"] = agent1_llm_review(candidates, cfg, azure_settings)
        llm_audit["agent2_review"] = agent2_llm_review(internal, historical_reports, cfg, azure_settings)
        llm_audit["agent3_review"] = agent3_llm_review(external, external_events, olist_benchmarks, cfg, azure_settings)
        llm_audit["agent4_explanations"] = agent4_llm_explanations(final, roi_summary, cfg, azure_settings)
        llm_audit["report_generation"] = report_llm_generation(trace, final, roi_summary, cfg, azure_settings)

        final_llm = _attach_explanations(final, llm_audit["agent4_explanations"])
        final_llm.to_csv(output_dir / "04_agent4_final_decisions_llm_explained.csv", index=False)

        report_parsed = llm_audit.get("report_generation", {}).get("parsed", {})
        if isinstance(report_parsed, dict):
            if report_parsed.get("executive_summary_markdown"):
                (output_dir / "executive_report_llm.md").write_text(report_parsed["executive_summary_markdown"], encoding="utf-8")
            if report_parsed.get("detailed_report_markdown"):
                (output_dir / "detailed_report_llm.md").write_text(report_parsed["detailed_report_markdown"], encoding="utf-8")

    _save_llm_json(output_dir, "production_llm_audit.json", llm_audit)
    result["llm_audit"] = llm_audit
    result["output_dir"] = output_dir
    return result


def run_manual_retailer_production(supply_path: str | Path, olist_zip_path: str | Path, output_dir: str | Path, use_llm: bool = False, config: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    cfg = config or {
        "retailer_id": "prod_manual_retailer",
        "run_mode": "manual",
        "run_frequency": "manual",
        "auto_approval_enabled": False,
        "budget_amount": 12000,
        "cash_reserve_ratio": 0.20,
        "report_lookback_days": 180,
    }
    return run_production_workflow(supply_path, olist_zip_path, output_dir, cfg, use_llm=use_llm, run_id="prod_manual_retailer")


def run_scheduled_retailer_production(supply_path: str | Path, olist_zip_path: str | Path, output_dir: str | Path, cycles: int = 3, use_llm: bool = False, base_config: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    output_dir = Path(output_dir)
    summaries = []
    cycle_results = []
    for i in range(cycles):
        cfg = {
            "retailer_id": "prod_scheduled_retailer",
            "run_mode": "scheduled",
            "run_frequency": "weekly",
            "auto_approval_enabled": True,
            "budget_amount": 9000,
            "cash_reserve_ratio": 0.25,
            "auto_approval_limit": 700,
            "report_lookback_days": 90,
            "random_seed": 100 + i,
        }
        if base_config:
            cfg.update(base_config)
        cycle_dir = output_dir / f"cycle_{i+1}"
        res = run_production_workflow(supply_path, olist_zip_path, cycle_dir, cfg, use_llm=use_llm, run_id=f"prod_scheduled_cycle_{i+1}")
        cycle_results.append(res)
        roi = res.get("roi_summary", {}) if res.get("status") == "completed" else {}
        summaries.append({
            "cycle": i + 1,
            "status": res.get("status"),
            "output_dir": str(cycle_dir),
            "budget_used": roi.get("Budget_Used", 0),
            "expected_profit": roi.get("Total_Profit", 0),
            "num_hitl": roi.get("Num_HITL", 0),
            "num_auto_execute": roi.get("Num_Auto_Execute", 0),
        })
    summary_df = pd.DataFrame(summaries)
    output_dir.mkdir(parents=True, exist_ok=True)
    summary_df.to_csv(output_dir / "scheduled_production_summary.csv", index=False)
    return {"status": "completed", "loop_summary": summary_df, "cycles": cycle_results, "output_dir": output_dir}


def run_platform_service_production(supply_path: str | Path, olist_zip_path: str | Path, output_dir: str | Path, n_retailers: int = 3, use_llm: bool = False, base_config: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    output_dir = Path(output_dir)
    seller_summaries = []
    seller_results = []
    for i in range(n_retailers):
        cfg = {
            "retailer_id": f"platform_seller_{i+1:03d}",
            "run_mode": "platform",
            "run_frequency": "daily",
            "budget_amount": 10000 + 4000 * i,
            "cash_reserve_ratio": 0.15 + 0.02 * i,
            "risk_tolerance": "medium" if i < 2 else "high",
            "auto_approval_enabled": True,
            "auto_approval_limit": 500 + 200 * i,
            "report_lookback_days": 120,
            "random_seed": 300 + i,
        }
        if base_config:
            cfg.update(base_config)
        seller_dir = output_dir / f"seller_{i+1:03d}"
        res = run_production_workflow(supply_path, olist_zip_path, seller_dir, cfg, use_llm=use_llm, run_id=f"prod_platform_seller_{i+1:03d}")
        seller_results.append(res)
        roi = res.get("roi_summary", {}) if res.get("status") == "completed" else {}
        seller_summaries.append({
            "retailer_id": cfg["retailer_id"],
            "status": res.get("status"),
            "budget_amount": cfg["budget_amount"],
            "budget_used": roi.get("Budget_Used", 0),
            "expected_profit": roi.get("Total_Profit", 0),
            "seller_roi": roi.get("Seller_ROI", None),
            "platform_profit": roi.get("Platform_Profit", 0),
            "num_hitl": roi.get("Num_HITL", 0),
            "output_dir": str(seller_dir),
        })
    dashboard = pd.DataFrame(seller_summaries)
    output_dir.mkdir(parents=True, exist_ok=True)
    dashboard.to_csv(output_dir / "platform_service_dashboard.csv", index=False)
    return {"status": "completed", "platform_dashboard": dashboard, "sellers": seller_results, "output_dir": output_dir}


def compact_result_for_api(result: Dict[str, Any]) -> Dict[str, Any]:
    """Convert a workflow result into JSON-friendly website payload."""
    status = result.get("status")
    payload: Dict[str, Any] = {"status": status, "output_dir": str(result.get("output_dir", ""))}
    if status == "completed":
        payload.update({
            "trace": result.get("trace", {}),
            "roi": result.get("roi_summary", {}),
            "agent1": _df_records(result.get("candidates"), 100),
            "agent2": _df_records(result.get("internal"), 100),
            "agent3": _df_records(result.get("external"), 100),
            "agent4": _df_records(result.get("final_decisions"), 100),
            "evaluation": _df_records(result.get("evaluation"), 20),
            "reports": {
                "executive": result.get("executive_report", ""),
                "detailed": result.get("detailed_report", ""),
            },
            "llm_audit": result.get("llm_audit", {}),
        })
    else:
        payload.update({"message": result.get("message", "Workflow did not complete"), "llm_audit": result.get("llm_audit", {})})
    return payload
