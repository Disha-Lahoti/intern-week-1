# Day 09 — API Integration (Angular ↔ Flask Backend)

This folder contains the real HTTP integration layer connecting the **Angular Facility Inspection Dashboard** to the **Day 10 Flask Smart Hygiene Risk Prediction API**.

## Endpoints Integrated
- `GET http://127.0.0.1:8000/api/history?limit=50` — Fetch recent inspections
- `GET http://127.0.0.1:8000/api/inspections/:id` — Fetch a single inspection record
- `POST http://127.0.0.1:8000/api/predict` — Submit a new inspection and get ML risk prediction

## How to Use
1. Start the Flask backend (`day-10/final-project/backend`):
   ```powershell
   python app.py
   ```
2. Replace `angular-app/src/app/services/facility.ts` with `api-integration/services/facility-api.service.ts` (or point `FacilityService` to `environment.apiUrl`).
3. Run the Angular app:
   ```powershell
   ng serve --open
   ```
