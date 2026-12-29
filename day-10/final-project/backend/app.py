import os
import sys
import json
import joblib
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

# Add project root to path so we can import the database module
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from database.db import init_db, save_inspection, fetch_recent_inspections

ARTIFACTS_DIR = os.path.join(PROJECT_ROOT, "ml", "artifacts")
MODEL_PATH = os.path.join(ARTIFACTS_DIR, "hygiene_risk_model.joblib")
METADATA_PATH = os.path.join(ARTIFACTS_DIR, "model_metadata.json")

app = Flask(__name__)
CORS(app)

VALID_FACILITY_TYPES = {"Restaurant", "Hospital", "School", "Office", "Food_Factory"}

model = None
model_metadata = {}


def load_resources():
    global model, model_metadata
    init_db()
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
    if os.path.exists(METADATA_PATH):
        with open(METADATA_PATH, "r", encoding="utf-8") as f:
            model_metadata = json.load(f)


def validate_input(data: dict):
    required_fields = {
        "facility_type": str,
        "temperature_c": (int, float),
        "humidity_pct": (int, float),
        "foot_traffic_daily": int,
        "days_since_last_deep_clean": int,
        "waste_disposal_compliance_pct": (int, float),
        "handwash_station_ratio": (int, float),
        "pest_sightings_last_30d": int,
        "water_quality_tds_ppm": (int, float),
        "staff_hygiene_training_pct": (int, float),
    }

    for field, expected_type in required_fields.items():
        if field not in data:
            return f"Missing required field: {field}"
        if not isinstance(data[field], expected_type):
            return f"Invalid type for {field}"

    if data["facility_type"] not in VALID_FACILITY_TYPES:
        return f"Invalid facility_type. Must be one of: {', '.join(sorted(VALID_FACILITY_TYPES))}"

    return None


def generate_recommendations(data: dict, risk_level: str):
    tips = []
    if data["days_since_last_deep_clean"] > 14:
        tips.append("Schedule an immediate deep cleaning and surface sanitization.")
    if data["pest_sightings_last_30d"] >= 2:
        tips.append("Deploy pest control inspection and seal entry points.")
    if data["waste_disposal_compliance_pct"] < 75:
        tips.append("Enforce covered waste bin protocols and increase disposal frequency.")
    if data["water_quality_tds_ppm"] > 500:
        tips.append("Test and service water filtration systems (TDS exceeds 500 ppm).")
    if data["staff_hygiene_training_pct"] < 70:
        tips.append("Conduct mandatory staff hygiene refresher training.")
    if data["humidity_pct"] > 75:
        tips.append("Improve ventilation or dehumidification to prevent bacterial/mold growth.")
    if not tips:
        tips.append("Maintain current hygiene protocols and routine weekly audits.")
    if risk_level == "High":
        tips.insert(0, "URGENT: Restrict sensitive operations until corrective actions are verified.")
    return tips


@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "model_loaded": model is not None})


@app.route("/api/model-info", methods=["GET"])
def get_model_info():
    if not model_metadata:
        return jsonify({"detail": "Model metadata not found. Run ml/train_pipeline.py first."}), 503
    return jsonify(model_metadata)


@app.route("/api/predict", methods=["POST"])
def predict_hygiene_risk():
    if model is None:
        return jsonify({"detail": "ML model is not loaded. Run ml/train_pipeline.py first."}), 503

    payload = request.get_json(silent=True)
    if not payload:
        return jsonify({"detail": "Request body must be valid JSON."}), 400

    error = validate_input(payload)
    if error:
        return jsonify({"detail": error}), 400

    input_df = pd.DataFrame([{
        "facility_type": payload["facility_type"],
        "temperature_c": payload["temperature_c"],
        "humidity_pct": payload["humidity_pct"],
        "foot_traffic_daily": payload["foot_traffic_daily"],
        "days_since_last_deep_clean": payload["days_since_last_deep_clean"],
        "waste_disposal_compliance_pct": payload["waste_disposal_compliance_pct"],
        "handwash_station_ratio": payload["handwash_station_ratio"],
        "pest_sightings_last_30d": payload["pest_sightings_last_30d"],
        "water_quality_tds_ppm": payload["water_quality_tds_ppm"],
        "staff_hygiene_training_pct": payload["staff_hygiene_training_pct"],
    }])

    predicted_class = str(model.predict(input_df)[0])
    probs_array = model.predict_proba(input_df)[0]
    probabilities = {
        str(cls): round(float(prob) * 100, 2)
        for cls, prob in zip(model.classes_, probs_array)
    }
    confidence = round(max(probabilities.values()), 2)
    recommendations = generate_recommendations(payload, predicted_class)

    result = {
        "risk_level": predicted_class,
        "confidence": confidence,
        "probabilities": probabilities,
        "recommendations": recommendations,
    }

    inspection_id = save_inspection(payload, result)
    result["inspection_id"] = inspection_id
    return jsonify(result), 200


@app.route("/api/history", methods=["GET"])
def get_history():
    limit = request.args.get("limit", default=15, type=int)
    return jsonify({"inspections": fetch_recent_inspections(limit)})


# Load DB and ML model at import time (required for Gunicorn / Render deployment)
load_resources()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8000)), debug=False)