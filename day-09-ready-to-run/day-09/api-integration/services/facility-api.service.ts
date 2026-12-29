import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { InspectionPayload, InspectionRecord } from '../../angular-app/src/app/models/facility.model';
import { environment } from '../environments/environment';

export interface PredictionResponse {
  inspection_id: number;
  risk_level: 'Low' | 'Medium' | 'High';
  confidence: number;
  recommendations: string[];
}

@Injectable({
  providedIn: 'root'
})
export class FacilityApiService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getHistory(limit = 50): Observable<InspectionRecord[]> {
    return this.http.get<InspectionRecord[]>(`${this.baseUrl}/api/history?limit=${limit}`).pipe(
      catchError(err => {
        console.error('Failed to fetch inspection history:', err);
        return throwError(() => new Error('Cannot reach the API server.'));
      })
    );
  }

  getInspectionById(id: number): Observable<InspectionRecord | undefined> {
    return this.getHistory(100).pipe(
      map(records => records.find(r => r.id === id))
    );
  }

  submitInspection(payload: InspectionPayload): Observable<PredictionResponse> {
    return this.http.post<PredictionResponse>(`${this.baseUrl}/api/predict`, payload).pipe(
      catchError(err => {
        console.error('Failed to submit inspection:', err);
        return throwError(() => new Error('Prediction request failed.'));
      })
    );
  }
}
