
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import joblib

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)

# Load test predictions
data = pd.read_csv("test_predictions.csv")

y_actual = data["actual_risk"]
y_predicted = data["predicted_risk"]

# Calculate evaluation metrics
accuracy = accuracy_score(y_actual, y_predicted)

precision = precision_score(
    y_actual, y_predicted,
    average="macro", zero_division=0
)

recall = recall_score(
    y_actual, y_predicted,
    average="macro", zero_division=0
)

f1 = f1_score(
    y_actual, y_predicted,
    average="macro", zero_division=0
)

print("===== MODEL EVALUATION =====")

print("Accuracy:", accuracy)
print("Precision:", precision)
print("Recall:", recall)
print("F1 Score:", f1)

# Classification report
print("\nClassification Report:")
print(classification_report(
    y_actual,
    y_predicted,
    labels=[0, 1, 2],
    target_names=["Low", "Medium", "High"],
    zero_division=0
))

# Confusion matrix
cm = confusion_matrix(y_actual, y_predicted, labels=[0, 1, 2])

plt.figure(figsize=(7, 5))

sns.heatmap(
    cm,
    annot=True,
    fmt="d",
    cmap="Blues",
    xticklabels=["Low", "Medium", "High"],
    yticklabels=["Low", "Medium", "High"]
)

plt.title("Confusion Matrix - Hygiene Risk Prediction")
plt.xlabel("Predicted Risk")
plt.ylabel("Actual Risk")

plt.tight_layout()
plt.savefig("confusion_matrix.png")
plt.show()

# Model comparison
comparison = pd.read_csv("model_comparison.csv")

print("\n===== MODEL COMPARISON =====")
print(comparison)

print("\nEvaluation completed!")
