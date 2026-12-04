
import pandas as pd
import numpy as np

# Read cleaned dataset
data = pd.read_csv("../dataset/cleaned_facilities.csv")

# Convert date column
data["inspection_date"] = pd.to_datetime(data["inspection_date"])

print("===== NUMPY OPERATIONS =====")

# Create NumPy array
scores = np.array(data["cleanliness_score"])

print("Array:", scores)
print("Dimensions:", scores.ndim)
print("Shape:", scores.shape)

# Indexing and slicing
print("First score:", scores[0])
print("First five scores:", scores[:5])

# Mathematical operations
print("Mean:", np.mean(scores))
print("Minimum:", np.min(scores))
print("Maximum:", np.max(scores))
print("Sum:", np.sum(scores))

print("\n===== PANDAS OPERATIONS =====")

# Series
cleanliness_series = data["cleanliness_score"]
print("\nSeries:")
print(cleanliness_series.head())

# DataFrame
print("\nDataFrame:")
print(data.head())

# Filtering
print("\nFacilities with cleanliness below 6:")
print(data[data["cleanliness_score"] < 6])

# Sorting
print("\nFacilities sorted by footfall:")
print(data.sort_values(by="footfall", ascending=False))

# Statistical analysis
print("\nStatistical Summary:")
print(data.describe())

# Grouping and aggregation
print("\nLocation-wise Analysis:")
location_analysis = data.groupby("location").agg({
    "cleanliness_score": "mean",
    "odor_score": "mean",
    "waste_level": "mean",
    "footfall": "mean",
    "complaints": "sum"
})

print(location_analysis)

# Water availability analysis
print("\nWater Availability:")
print(data["water_availability"].value_counts())

# Outlier detection using IQR
print("\nOutlier Detection:")

columns = ["cleanliness_score", "odor_score",
           "waste_level", "footfall", "complaints"]

for column in columns:
    Q1 = data[column].quantile(0.25)
    Q3 = data[column].quantile(0.75)

    IQR = Q3 - Q1

    lower_limit = Q1 - 1.5 * IQR
    upper_limit = Q3 + 1.5 * IQR

    outliers = data[
        (data[column] < lower_limit) |
        (data[column] > upper_limit)
    ]

    print("\n", column, "Outliers:")
    print(outliers[["facility_id", column]])

# Generate insights
print("\n===== DATA INSIGHTS =====")

print("Location with highest cleanliness:")
print(location_analysis["cleanliness_score"].idxmax())

print("\nLocation with lowest cleanliness:")
print(location_analysis["cleanliness_score"].idxmin())

print("\nLocation with highest complaints:")
print(location_analysis["complaints"].idxmax())

correlation = data["footfall"].corr(data["complaints"])
print("\nFootfall and complaints correlation:", correlation)
