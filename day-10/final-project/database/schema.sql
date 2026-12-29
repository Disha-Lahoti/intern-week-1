-- Smart Hygiene Risk Prediction System Database Schema

CREATE TABLE IF NOT EXISTS facilities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    facility_type TEXT NOT NULL CHECK (facility_type IN ('Restaurant', 'Hospital', 'School', 'Office', 'Food_Factory')),
    location TEXT DEFAULT 'Akola',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inspections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    facility_id INTEGER,
    temperature_c REAL NOT NULL,
    humidity_pct REAL NOT NULL,
    foot_traffic_daily INTEGER NOT NULL,
    days_since_last_deep_clean INTEGER NOT NULL,
    waste_disposal_compliance_pct REAL NOT NULL,
    handwash_station_ratio REAL NOT NULL,
    pest_sightings_last_30d INTEGER NOT NULL,
    water_quality_tds_ppm REAL NOT NULL,
    staff_hygiene_training_pct REAL NOT NULL,
    predicted_risk TEXT NOT NULL CHECK (predicted_risk IN ('Low', 'Medium', 'High')),
    confidence REAL NOT NULL,
    probabilities_json TEXT NOT NULL,
    recommendations_json TEXT NOT NULL,
    inspected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE SET NULL
);