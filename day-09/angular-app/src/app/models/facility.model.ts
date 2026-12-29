export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface InspectionPayload {
  facility_name: string;
  facility_type: string;
  temperature_c: number;
  humidity_pct: number;
  foot_traffic_daily: number;
  days_since_last_deep_clean: number;
  waste_disposal_compliance_pct: number;
  handwash_station_ratio: number;
  pest_sightings_last_30d: number;
  water_quality_tds_ppm: number;
  staff_hygiene_training_pct: number;
}

export interface InspectionRecord extends InspectionPayload {
  id: number;
  predicted_risk: RiskLevel;
  confidence: number;
  recommendations: string[];
  inspected_at: string;
}

export interface DashboardMetrics {
  totalFacilities: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
}
