# Day 03 – Data Analysis & Python for AI/ML

## Objective
To learn how to inspect, clean, analyse and visualize datasets using NumPy, Pandas and Matplotlib.

## Technologies Used
- Python
- NumPy
- Pandas
- Matplotlib

## Dataset
The project uses a sample facility inspection dataset containing:
- Facility ID
- Location
- Cleanliness Score
- Odor Score
- Waste Level
- Water Availability
- Footfall
- Complaints
- Inspection Date

The dataset includes missing values, duplicate records, invalid values and potential outliers for data-cleaning practice.

## Tasks Performed

### 1. Data Cleaning
- Identified missing values.
- Detected and removed duplicate records.
- Handled invalid values.
- Converted data types.
- Saved the cleaned dataset.

### 2. Data Analysis
- Performed NumPy array operations.
- Used Pandas Series and DataFrames.
- Applied filtering and sorting.
- Calculated statistical summaries.
- Performed location-wise grouping and aggregation.
- Detected outliers using the IQR method.
- Identified useful data insights.

### 3. Data Visualization
Created:
1. Average cleanliness bar chart.
2. Total complaints bar chart.
3. Cleanliness score histogram.
4. Footfall vs complaints scatter plot.
5. Cleanliness trend line chart.

## How to Run

Install the required libraries:

```bash
pip install numpy pandas matplotlib
```

Run the programs from their respective folders:

```bash
python data_cleaning.py
python data_analysis.py
python visualizations.py
```

## Conclusion
This practical demonstrates the use of NumPy, Pandas and Matplotlib for cleaning, analysing and visualizing facility inspection data.
