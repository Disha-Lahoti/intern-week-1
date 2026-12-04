
import pandas as pd
import matplotlib.pyplot as plt
import os

# Read cleaned dataset
data = pd.read_csv("../dataset/cleaned_facilities.csv")

# Create output folder
os.makedirs(".", exist_ok=True)

# Group data by location
location_data = data.groupby("location").agg({
    "cleanliness_score": "mean",
    "complaints": "sum"
})

# 1. Bar chart - Average cleanliness
plt.figure(figsize=(8, 5))
location_data["cleanliness_score"].plot(
    kind="bar", title="Average Cleanliness by Location"
)
plt.xlabel("Location")
plt.ylabel("Average Cleanliness Score")
plt.tight_layout()
plt.savefig("cleanliness_bar.png")
plt.close()

# 2. Bar chart - Total complaints
plt.figure(figsize=(8, 5))
location_data["complaints"].plot(
    kind="bar", title="Total Complaints by Location"
)
plt.xlabel("Location")
plt.ylabel("Total Complaints")
plt.tight_layout()
plt.savefig("complaints_bar.png")
plt.close()

# 3. Histogram - Cleanliness score
plt.figure(figsize=(8, 5))
plt.hist(data["cleanliness_score"], bins=8, edgecolor="black")
plt.title("Distribution of Cleanliness Scores")
plt.xlabel("Cleanliness Score")
plt.ylabel("Frequency")
plt.tight_layout()
plt.savefig("cleanliness_histogram.png")
plt.close()

# 4. Scatter plot - Footfall vs Complaints
plt.figure(figsize=(8, 5))
plt.scatter(data["footfall"], data["complaints"])
plt.title("Footfall vs Complaints")
plt.xlabel("Footfall")
plt.ylabel("Complaints")
plt.tight_layout()
plt.savefig("footfall_scatter.png")
plt.close()

# 5. Line chart - Cleanliness trend
date_data = data.groupby("inspection_date")["cleanliness_score"].mean()

plt.figure(figsize=(10, 5))
plt.plot(date_data.index, date_data.values, marker="o")
plt.title("Cleanliness Score Over Inspection Dates")
plt.xlabel("Inspection Date")
plt.ylabel("Average Cleanliness Score")
plt.xticks(rotation=45)
plt.tight_layout()
plt.savefig("cleanliness_line.png")
plt.close()

print("All five visualizations generated successfully!")
