
import joblib
import pandas as pd

# Load trained model
model = joblib.load("../models/best_model.joblib")

print("===== FACILITY HYGIENE RISK PREDICTION =====")

# Get user input
cleanliness_score = float(input("Enter cleanliness score (0-10): "))
odor_score = float(input("Enter odor score (0-10): "))
waste_level = float(input("Enter waste level (0-100): "))
complaints = float(input("Enter number of complaints: "))
footfall = float(input("Enter footfall: "))
hours_since_cleaning = float(input("Enter hours since cleaning: "))

# Validate input
if not (0 <= cleanliness_score <= 10):
    raise ValueError("Cleanliness score must be between 0 and 10.")

if not (0 <= odor_score <= 10):
    raise ValueError("Odor score must be between 0 and 10.")

if not (0 <= waste_level <= 100):
    raise ValueError("Waste level must be between 0 and 100.")

if complaints < 0 or footfall < 0 or hours_since_cleaning < 0:
    raise ValueError("Complaints, footfall and hours must be non-negative.")

# Feature engineering
complaints_per_100_visitors = (
    complaints / (footfall + 1)
) * 100

cleaning_delay = 1 if hours_since_cleaning > 12 else 0

# Prepare input
input_data = pd.DataFrame([{
    "cleanliness_score": cleanliness_score,
    "odor_score": odor_score,
    "waste_level": waste_level,
    "complaints": complaints,
    "footfall": footfall,
    "hours_since_cleaning": hours_since_cleaning,
    "complaints_per_100_visitors": complaints_per_100_visitors,
    "cleaning_delay": cleaning_delay
}])

# Predict
prediction = model.predict(input_data)[0]

risk_labels = {
    0: "Low",
    1: "Medium",
    2: "High"
}

print("\nPredicted Hygiene Risk:", risk_labels[prediction])
