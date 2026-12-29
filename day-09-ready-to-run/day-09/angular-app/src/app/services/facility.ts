import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { InspectionPayload, InspectionRecord } from '../models/facility.model';

@Injectable({
  providedIn: 'root'
})
export class FacilityService {
  private mockRecords: InspectionRecord[] = [
    {
      id: 1,
      facility_name: 'Spice Route Kitchen',
      facility_type: 'Restaurant',
      temperature_c: 31,
      humidity_pct: 78,
      foot_traffic_daily: 650,
      days_since_last_deep_clean: 18,
      waste_disposal_compliance_pct: 68,
      handwash_station_ratio: 0.5,
      pest_sightings_last_30d: 3,
      water_quality_tds_ppm: 540,
      staff_hygiene_training_pct: 62,
      predicted_risk: 'High',
      confidence: 92.4,
      recommendations: [
        'URGENT: Restrict sensitive operations until corrective actions are verified.',
        'Schedule an immediate deep cleaning and surface sanitization.',
        'Deploy pest control inspection and seal entry points.'
      ],
      inspected_at: new Date().toISOString()
    },
    {
      id: 2,
      facility_name: 'Green Valley Public School',
      facility_type: 'School',
      temperature_c: 26,
      humidity_pct: 58,
      foot_traffic_daily: 420,
      days_since_last_deep_clean: 9,
      waste_disposal_compliance_pct: 82,
      handwash_station_ratio: 0.75,
      pest_sightings_last_30d: 1,
      water_quality_tds_ppm: 320,
      staff_hygiene_training_pct: 78,
      predicted_risk: 'Medium',
      confidence: 81.5,
      recommendations: ['Maintain weekly sanitation logs and water filter checks.'],
      inspected_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 3,
      facility_name: 'Apex Corporate Office',
      facility_type: 'Office',
      temperature_c: 22,
      humidity_pct: 45,
      foot_traffic_daily: 180,
      days_since_last_deep_clean: 3,
      waste_disposal_compliance_pct: 96,
      handwash_station_ratio: 0.95,
      pest_sightings_last_30d: 0,
      water_quality_tds_ppm: 140,
      staff_hygiene_training_pct: 94,
      predicted_risk: 'Low',
      confidence: 96.2,
      recommendations: ['Maintain current hygiene protocols and routine weekly audits.'],
      inspected_at: new Date(Date.now() - 172800000).toISOString()
    }
  ];

  getHistory(limit = 50): Observable<InspectionRecord[]> {
    return of(this.mockRecords.slice(0, limit));
  }

  getInspectionById(id: number): Observable<InspectionRecord | undefined> {
    return of(this.mockRecords.find(r => r.id === id));
  }

  submitInspection(payload: InspectionPayload): Observable<{ inspection_id: number; risk_level: string; confidence: number }> {
    const newId = Math.max(...this.mockRecords.map(r => r.id), 0) + 1;
    const isHigh = payload.pest_sightings_last_30d >= 2 || payload.days_since_last_deep_clean > 14;
    const isLow = payload.waste_disposal_compliance_pct >= 90 && payload.pest_sightings_last_30d === 0;
    const risk_level = isHigh ? 'High' : isLow ? 'Low' : 'Medium';

    const newRecord: InspectionRecord = {
      ...payload,
      id: newId,
      predicted_risk: risk_level,
      confidence: 88.5,
      recommendations: [
        isHigh
          ? 'Schedule immediate deep cleaning and corrective action.'
          : 'Continue routine hygiene monitoring.'
      ],
      inspected_at: new Date().toISOString()
    };

    this.mockRecords.unshift(newRecord);
    return of({ inspection_id: newId, risk_level, confidence: newRecord.confidence });
  }
}
