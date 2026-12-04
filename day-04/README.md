# Day 04 – Machine Learning

## Objective
Understand core Machine Learning concepts and build a basic prediction model to predict facility hygiene risk.

## Technologies Used
- Python
- NumPy
- Pandas
- Scikit-learn
- Matplotlib
- Seaborn
- Joblib

## Dataset
The project uses a sample facility dataset containing:

- Cleanliness score
- Odor score
- Waste level
- Complaints
- Footfall
- Hours since cleaning
- Hygiene risk (target label)

The target variable has three classes: Low, Medium and High.

**Note:** The dataset contains illustrative practice records and labels, not actual inspection results.

## Machine Learning Workflow

1. Dataset collection
2. Data cleaning and preprocessing
3. Exploratory data analysis
4. Feature engineering
5. Training and testing split
6. Model training
7. Prediction
8. Model evaluation

## Feature Engineering
Two additional features are created:

- Complaints per 100 visitors
- Cleaning delay indicator

## Algorithms Used

### 1. Logistic Regression
Used as a supervised classification algorithm to predict hygiene risk.

### 2. Random Forest Classifier
Uses multiple decision trees to classify facility hygiene risk.

Both algorithms are trained and compared using the same training and testing split.

## Evaluation Metrics
- Accuracy
- Precision
- Recall
- F1 Score
- Confusion Matrix

## Problems and Limitations
- The dataset is small and illustrative.
- The model may not generalize to actual facilities.
- Risk labels are provided for practice and need validation against real inspection outcomes.
- A larger and more diverse dataset is required for reliable predictions.

## Possible Improvements
- Use real-world facility inspection data.
- Collect more records from different locations.
- Tune model hyperparameters.
- Apply cross-validation.
- Compare additional algorithms such as Decision Tree and K-Means.
- Monitor model performance on new data.

## How to Run

Install the required libraries:

```bash
pip install pandas numpy matplotlib seaborn scikit-learn joblib
```

Run preprocessing:

```bash
cd preprocessing
python preprocess.py
```

Train the models:

```bash
cd ../models
python train_model.py
```

Evaluate the model:

```bash
cd ../evaluation
python evaluate_model.py
```

Run a new prediction:

```bash
cd ../predictions
python predict.py
```

## Conclusion
This practical demonstrates a supervised Machine Learning workflow using Logistic Regression and Random Forest to predict facility hygiene risk. The models are compared using classification evaluation metrics.
