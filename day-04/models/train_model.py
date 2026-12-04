
import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

# Load processed dataset
data = pd.read_csv("../dataset/processed_facilities.csv")

# Select features
features = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning",
    "complaints_per_100_visitors",
    "cleaning_delay"
]

X = data[features]
y = data["hygiene_risk"]

# Split dataset into training and testing
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Model 1: Logistic Regression
logistic_model = Pipeline([
    ("scaler", StandardScaler()),
    ("model", LogisticRegression(max_iter=1000))
])

# Model 2: Random Forest
random_forest_model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# Train models
logistic_model.fit(X_train, y_train)
random_forest_model.fit(X_train, y_train)

# Compare models
models = {
    "Logistic Regression": logistic_model,
    "Random Forest": random_forest_model
}

results = []
best_model = None
best_score = -1
best_name = ""

for name, model in models.items():

    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)
    precision = precision_score(
        y_test, predictions, average="macro", zero_division=0
    )
    recall = recall_score(
        y_test, predictions, average="macro", zero_division=0
    )
    f1 = f1_score(
        y_test, predictions, average="macro", zero_division=0
    )

    results.append({
        "Model": name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1 Score": f1
    })

    print("\nModel:", name)
    print("Accuracy:", accuracy)
    print("Precision:", precision)
    print("Recall:", recall)
    print("F1 Score:", f1)

    if f1 > best_score:
        best_score = f1
        best_model = model
        best_name = name

# Save comparison results
os.makedirs("../evaluation", exist_ok=True)

results_df = pd.DataFrame(results)
results_df.to_csv("../evaluation/model_comparison.csv", index=False)

# Save best model
joblib.dump(best_model, "best_model.joblib")

# Save test data for evaluation
test_results = X_test.copy()
test_results["actual_risk"] = y_test
test_results["predicted_risk"] = best_model.predict(X_test)

test_results.to_csv(
    "../evaluation/test_predictions.csv",
    index=False
)

print("\nBest Model:", best_name)
print("Best F1 Score:", best_score)
print("\nModel training completed!")
