
import pandas as pd
import numpy as np
import os

# Load dataset
data = pd.read_csv("../dataset/facilities.csv")

print("Original Dataset:")
print(data.head())

# Dataset information
print("\nDataset Shape:")
print(data.shape)

print("\nDataset Information:")
data.info()

# Check missing values
print("\nMissing Values:")
print(data.isnull().sum())

# Check duplicates
print("\nDuplicate Records:", data.duplicated().sum())

# Remove duplicate records
data = data.drop_duplicates()

# Select numerical columns
numeric_columns = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

# Handle missing numerical values
for column in numeric_columns:
    data[column] = pd.to_numeric(data[column], errors="coerce")
    data[column] = data[column].fillna(data[column].median())

# Remove invalid values
data = data[
    data["cleanliness_score"].between(0, 10) &
    data["odor_score"].between(0, 10) &
    data["waste_level"].between(0, 100) &
    (data["complaints"] >= 0) &
    (data["footfall"] >= 0) &
    (data["hours_since_cleaning"] >= 0)
]

# Remove rows without target labels
data = data.dropna(subset=["hygiene_risk"])

# Standardize target labels
data["hygiene_risk"] = data["hygiene_risk"].str.strip().str.title()

# Feature engineering
data["complaints_per_100_visitors"] = (
    data["complaints"] / (data["footfall"] + 1)
) * 100

data["cleaning_delay"] = np.where(
    data["hours_since_cleaning"] > 12, 1, 0
)

# Encode target labels
risk_mapping = {
    "Low": 0,
    "Medium": 1,
    "High": 2
}

data["hygiene_risk"] = data["hygiene_risk"].map(risk_mapping)

# Save processed dataset
os.makedirs("../dataset", exist_ok=True)

data.to_csv("../dataset/processed_facilities.csv", index=False)

print("\nProcessed Dataset:")
print(data.head())

print("\nPreprocessing completed successfully!")
