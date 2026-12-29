# Smart Hygiene Risk Prediction System

## Project Overview
An end-to-end AI/ML and web application that predicts hygiene risk levels (Low, Medium, High) for commercial and public facilities using environmental, operational, and compliance metrics.

## Problem Statement
Traditional hygiene inspections are manual, reactive, and infrequent. Facilities such as restaurants, hospitals, and schools need a data-driven system to proactively identify hygiene risks before outbreaks or compliance violations occur.

## Features
- Complete ML Pipeline: Synthetic data generation with realistic missing values, median imputation, EDA visualizations, Mutual Information feature selection, and multi-model benchmarking (Logistic Regression, Random Forest, Gradient Boosting).
- REST API (Flask): Manual input validation, CORS support, real-time ML inference, automated corrective recommendations, and SQLite persistence.
- Interactive Frontend: Responsive dashboard with form validation, probability bar chart (Chart.js), and live inspection history table.
- Relational Database: Normalized SQLite schema linking `facilities` and `inspections` with foreign-key constraints.

## Technology Stack
- ML / Data Science: Python, pandas, numpy, scikit-learn, matplotlib, seaborn, joblib
- Backend: Flask, Flask-Cors
- Database: SQLite3
- Frontend: HTML5, CSS3, Vanilla JavaScript, Chart.js

## Architecture
`Frontend (HTML/CSS/JS)` ──HTTP/JSON──> `Backend (Flask)` ──> `ML Pipeline (.joblib)`
                                                │
                                                └──> `SQLite Database (facilities, inspections)`

## Database Design
- `facilities`: Stores facility metadata (`id`, `name`, `facility_type`, `location`, `created_at`).
- `inspections`: Stores input metrics, `predicted_risk`, `confidence`, JSON-serialized class probabilities, recommendations, and foreign key `facility_id`.

## API Documentation
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Returns API and ML model readiness status |
| `GET` | `/api/model-info` | Returns winning model name, metrics, and feature importances |
| `POST` | `/api/predict` | Validates input, runs ML prediction, saves to DB, returns risk and tips |
| `GET` | `/api/history?limit=15` | Fetches recent inspection records from SQLite |

## Installation

### 1. Train the ML Model
```bash
cd day-10/final-project/ml
pip install -r requirements.txt
python train_pipeline.py