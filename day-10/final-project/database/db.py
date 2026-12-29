import os
import json
import sqlite3
from typing import Dict, Any, List

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "hygiene_system.db")
SCHEMA_PATH = os.path.join(BASE_DIR, "schema.sql")


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db() -> None:
    """Initializes SQLite tables using schema.sql."""
    with get_connection() as conn:
        with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
            conn.executescript(f.read())
        conn.commit()


def save_inspection(payload: Dict[str, Any], prediction: Dict[str, Any]) -> int:
    """Inserts a facility (if needed) and logs the inspection & ML prediction."""
    with get_connection() as conn:
        cursor = conn.cursor()
        facility_name = payload.get("facility_name") or "Unnamed Facility"
        facility_type = payload["facility_type"]

        cursor.execute(
            "SELECT id FROM facilities WHERE name = ? AND facility_type = ?",
            (facility_name, facility_type),
        )
        row = cursor.fetchone()
        if row:
            facility_id = row["id"]
        else:
            cursor.execute(
                "INSERT INTO facilities (name, facility_type, location) VALUES (?, ?, ?)",
                (facility_name, facility_type, payload.get("location", "Default")),
            )
            facility_id = cursor.lastrowid

        cursor.execute(
            """
            INSERT INTO inspections (
                facility_id, temperature_c, humidity_pct, foot_traffic_daily,
                days_since_last_deep_clean, waste_disposal_compliance_pct,
                handwash_station_ratio, pest_sightings_last_30d,
                water_quality_tds_ppm, staff_hygiene_training_pct,
                predicted_risk, confidence, probabilities_json, recommendations_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                facility_id,
                payload["temperature_c"],
                payload["humidity_pct"],
                payload["foot_traffic_daily"],
                payload["days_since_last_deep_clean"],
                payload["waste_disposal_compliance_pct"],
                payload["handwash_station_ratio"],
                payload["pest_sightings_last_30d"],
                payload["water_quality_tds_ppm"],
                payload["staff_hygiene_training_pct"],
                prediction["risk_level"],
                prediction["confidence"],
                json.dumps(prediction["probabilities"]),
                json.dumps(prediction["recommendations"]),
            ),
        )
        conn.commit()
        return cursor.lastrowid


def fetch_recent_inspections(limit: int = 20) -> List[Dict[str, Any]]:
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            """
            SELECT i.*, f.name AS facility_name, f.facility_type
            FROM inspections i
            LEFT JOIN facilities f ON i.facility_id = f.id
            ORDER BY i.inspected_at DESC
            LIMIT ?
            """,
            (limit,),
        )
        rows = cursor.fetchall()
        results = []
        for r in rows:
            item = dict(r)
            item["probabilities"] = json.loads(item.pop("probabilities_json"))
            item["recommendations"] = json.loads(item.pop("recommendations_json"))
            results.append(item)
        return results