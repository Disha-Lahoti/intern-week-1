"""
Smart Hygiene Risk Prediction System - ML Pipeline
Includes: Synthetic Data Generation, Preprocessing, EDA, Feature Selection,
Model Training/Comparison, Evaluation, and Artifact Export.
"""

import os
import json
import joblib
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score, f1_score, confusion_matrix
from sklearn.feature_selection import mutual_info_classif

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ARTIFACTS_DIR = os.path.join(BASE_DIR, "artifacts")
PLOTS_DIR = os.path.join(BASE_DIR, "plots")
os.makedirs(ARTIFACTS_DIR, exist_ok=True)
os.makedirs(PLOTS_DIR, exist_ok=True)


def generate_hygiene_dataset(n_samples: int = 2500, random_state: int = 42) -> pd.DataFrame:
    """Generates a realistic facility hygiene inspection dataset."""
    rng = np.random.default_rng(random_state)

    facility_types = ["Restaurant", "Hospital", "School", "Office", "Food_Factory"]
    data = pd.DataFrame({
        "facility_type": rng.choice(facility_types, n_samples, p=[0.30, 0.20, 0.20, 0.15, 0.15]),
        "temperature_c": rng.normal(24, 5, n_samples).round(1),
        "humidity_pct": rng.normal(58, 15, n_samples).clip(20, 98).round(1),
        "foot_traffic_daily": rng.integers(30, 1200, n_samples),
        "days_since_last_deep_clean": rng.integers(0, 35, n_samples),
        "waste_disposal_compliance_pct": rng.normal(82, 14, n_samples).clip(20, 100).round(1),
        "handwash_station_ratio": rng.uniform(0.1, 1.0, n_samples).round(2),
        "pest_sightings_last_30d": rng.poisson(0.8, n_samples),
        "water_quality_tds_ppm": rng.normal(280, 140, n_samples).clip(50, 900).round(0),
        "staff_hygiene_training_pct": rng.normal(78, 18, n_samples).clip(10, 100).round(1),
    })

    for col in ["humidity_pct", "water_quality_tds_ppm", "staff_hygiene_training_pct"]:
        mask = rng.random(n_samples) < 0.03
        data.loc[mask, col] = np.nan

    temp_risk = np.where((data["temperature_c"] > 26) & (data["temperature_c"] < 38), 18, 5)
    humidity_risk = (data["humidity_pct"].fillna(60) - 40).clip(0, 60) * 0.35
    clean_risk = data["days_since_last_deep_clean"] * 1.6
    waste_risk = (100 - data["waste_disposal_compliance_pct"]) * 0.45
    pest_risk = data["pest_sightings_last_30d"] * 9.0
    water_risk = (data["water_quality_tds_ppm"].fillna(300) > 500).astype(int) * 14
    training_risk = (100 - data["staff_hygiene_training_pct"].fillna(75)) * 0.30
    traffic_risk = (data["foot_traffic_daily"] / 1200) * 10
    facility_multiplier = data["facility_type"].map({
        "Hospital": 1.15, "Food_Factory": 1.12, "Restaurant": 1.08, "School": 1.02, "Office": 0.90
    })

    noise = rng.normal(0, 6, n_samples)
    risk_score = (
        temp_risk + humidity_risk + clean_risk + waste_risk +
        pest_risk + water_risk + training_risk + traffic_risk
    ) * facility_multiplier + noise

    data["risk_level"] = pd.cut(
        risk_score,
        bins=[-np.inf, 48, 72, np.inf],
        labels=["Low", "Medium", "High"]
    ).astype(str)

    return data


def perform_eda(df: pd.DataFrame) -> None:
    """Generates and saves Exploratory Data Analysis (EDA) visualizations."""
    print("[EDA] Saving class distribution and correlation plots...")
    sns.set_theme(style="whitegrid")

    plt.figure(figsize=(6, 4))
    sns.countplot(data=df, x="risk_level", order=["Low", "Medium", "High"], palette="viridis")
    plt.title("Hygiene Risk Level Distribution")
    plt.tight_layout()
    plt.savefig(os.path.join(PLOTS_DIR, "class_distribution.png"))
    plt.close()

    num_df = df.select_dtypes(include=[np.number])
    plt.figure(figsize=(10, 7))
    sns.heatmap(num_df.corr(), annot=True, fmt=".2f", cmap="coolwarm", linewidths=0.5)
    plt.title("Feature Correlation Heatmap")
    plt.tight_layout()
    plt.savefig(os.path.join(PLOTS_DIR, "correlation_heatmap.png"))
    plt.close()


def run_training_pipeline():
    print("1. Generating dataset...")
    df = generate_hygiene_dataset(2500)
    df.to_csv(os.path.join(ARTIFACTS_DIR, "hygiene_dataset.csv"), index=False)

    print("2. Running EDA...")
    perform_eda(df)

    print("3. Preprocessing & Missing Value Imputation...")
    numeric_features = [
        "temperature_c", "humidity_pct", "foot_traffic_daily",
        "days_since_last_deep_clean", "waste_disposal_compliance_pct",
        "handwash_station_ratio", "pest_sightings_last_30d",
        "water_quality_tds_ppm", "staff_hygiene_training_pct"
    ]
    categorical_features = ["facility_type"]

    for col in numeric_features:
        df[col] = df[col].fillna(df[col].median())

    X = df[numeric_features + categorical_features]
    y = df["risk_level"]

    print("4. Performing Feature Selection (Mutual Information)...")
    mi_scores = mutual_info_classif(X[numeric_features], y, random_state=42)
    mi_df = pd.DataFrame({"feature": numeric_features, "mi_score": mi_scores}).sort_values(
        by="mi_score", ascending=False
    )
    print(mi_df.to_string(index=False))

    plt.figure(figsize=(8, 4.5))
    sns.barplot(data=mi_df, x="mi_score", y="feature", palette="mako")
    plt.title("Feature Importance via Mutual Information")
    plt.tight_layout()
    plt.savefig(os.path.join(PLOTS_DIR, "feature_selection_mi.png"))
    plt.close()

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    preprocessor = ColumnTransformer(
        transformers=[
            ("num", StandardScaler(), numeric_features),
            ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_features),
        ]
    )

    models = {
        "LogisticRegression": LogisticRegression(max_iter=1000, random_state=42),
        "RandomForest": RandomForestClassifier(n_estimators=200, max_depth=12, random_state=42),
        "GradientBoosting": GradientBoostingClassifier(n_estimators=150, learning_rate=0.08, random_state=42),
    }

    print("\n5. Training & Evaluating Models...")
    best_model_name = None
    best_f1 = -1
    best_pipeline = None
    metrics_summary = {}

    for name, model in models.items():
        pipe = Pipeline(steps=[("preprocessor", preprocessor), ("classifier", model)])
        pipe.fit(X_train, y_train)
        preds = pipe.predict(X_test)

        acc = accuracy_score(y_test, preds)
        f1 = f1_score(y_test, preds, average="weighted")
        metrics_summary[name] = {"accuracy": round(acc, 4), "weighted_f1": round(f1, 4)}
        print(f"   -> {name}: Accuracy={acc:.4f}, Weighted F1={f1:.4f}")

        if f1 > best_f1:
            best_f1 = f1
            best_model_name = name
            best_pipeline = pipe

    print(f"\n6. Best Model Selected: {best_model_name} (F1={best_f1:.4f})")
    best_preds = best_pipeline.predict(X_test)
    print(classification_report(y_test, best_preds))

    labels = ["Low", "Medium", "High"]
    cm = confusion_matrix(y_test, best_preds, labels=labels)
    plt.figure(figsize=(5.5, 4.5))
    sns.heatmap(cm, annot=True, fmt="d", cmap="Blues", xticklabels=labels, yticklabels=labels)
    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.title(f"Confusion Matrix ({best_model_name})")
    plt.tight_layout()
    plt.savefig(os.path.join(PLOTS_DIR, "confusion_matrix.png"))
    plt.close()

    joblib.dump(best_pipeline, os.path.join(ARTIFACTS_DIR, "hygiene_risk_model.joblib"))
    metadata = {
        "best_model": best_model_name,
        "metrics": metrics_summary,
        "features": numeric_features + categorical_features,
        "classes": list(best_pipeline.classes_),
        "feature_importance_mi": mi_df.to_dict(orient="records"),
    }
    with open(os.path.join(ARTIFACTS_DIR, "model_metadata.json"), "w") as f:
        json.dump(metadata, f, indent=2)

    print(f"\n[DONE] Model & artifacts saved to: {ARTIFACTS_DIR}")


if __name__ == "__main__":
    run_training_pipeline()