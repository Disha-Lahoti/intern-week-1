
import pandas as pd
import numpy as np

# Read dataset
data = pd.read_csv("../dataset/facilities.csv")

print("Original Dataset:")
print(data.head())

# Dataset information
print("\nDataset Shape:")
print(data.shape)

print("\nDataset Information:")
data.info()

# Missing values
print("\nMissing Values:")
print(data.isnull().sum())

# Duplicate records
print("\nDuplicate Records:")
print(data.duplicated(subset=[
    "location", "cleanliness_score", "odor_score",
    "waste_level", "water_availability", "footfall",
    "complaints", "inspection_date"
]).sum())

# Remove duplicate records
data = data.drop_duplicates(subset=[
    "location", "cleanliness_score", "odor_score",
    "waste_level", "water_availability", "footfall",
    "complaints", "inspection_date"
])

# Convert numerical columns
numeric_columns = [
    "cleanliness_score", "odor_score",
    "waste_level", "footfall", "complaints"
]

for column in numeric_columns:
    data[column] = pd.to_numeric(data[column], errors="coerce")

# Identify invalid values
data.loc[~data["cleanliness_score"].between(0, 10),
         "cleanliness_score"] = np.nan

data.loc[~data["odor_score"].between(0, 10),
         "odor_score"] = np.nan

data.loc[~data["waste_level"].between(0, 100),
         "waste_level"] = np.nan

data.loc[data["footfall"] < 0, "footfall"] = np.nan
data.loc[data["complaints"] < 0, "complaints"] = np.nan

# Correct water availability
data.loc[~data["water_availability"].isin(["Yes", "No"]),
         "water_availability"] = np.nan

# Convert inspection date
data["inspection_date"] = pd.to_datetime(
    data["inspection_date"], errors="coerce"
)

# Handle missing numerical values
for column in numeric_columns:
    data[column] = data[column].fillna(data[column].median())

# Handle missing categorical values
data["water_availability"] = data["water_availability"].fillna("Unknown")

# Handle missing dates
data["inspection_date"] = data["inspection_date"].fillna(
    data["inspection_date"].median()
)

# Save cleaned dataset
data.to_csv("../dataset/cleaned_facilities.csv", index=False)

print("\nCleaned Dataset:")
print(data.head())

print("\nRemaining Missing Values:")
print(data.isnull().sum())

print("\nData cleaning completed successfully!")
