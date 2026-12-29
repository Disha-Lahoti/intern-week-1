import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FacilityService } from '../../services/facility';
import { InspectionRecord } from '../../models/facility.model';

@Component({
  selector: 'app-facility-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a routerLink="/facilities" class="back">← Back to Facilities</a>

    <div class="card" *ngIf="record; else notFound">
      <h2>{{ record.facility_name }} <small>({{ record.facility_type }})</small></h2>
      <p><strong>Risk Level:</strong> {{ record.predicted_risk }} ({{ record.confidence }}% confidence)</p>
      <p><strong>Inspected At:</strong> {{ record.inspected_at | date:'full' }}</p>

      <h3>Key Metrics</h3>
      <ul>
        <li>Temperature: {{ record.temperature_c }} °C</li>
        <li>Humidity: {{ record.humidity_pct }} %</li>
        <li>Daily Foot Traffic: {{ record.foot_traffic_daily }}</li>
        <li>Days Since Deep Clean: {{ record.days_since_last_deep_clean }}</li>
        <li>Pest Sightings (30d): {{ record.pest_sightings_last_30d }}</li>
        <li>Water TDS: {{ record.water_quality_tds_ppm }} ppm</li>
      </ul>

      <h3>Recommendations</h3>
      <ul>
        <li *ngFor="let tip of record.recommendations">{{ tip }}</li>
      </ul>
    </div>

    <ng-template #notFound>
      <p>Inspection record not found.</p>
    </ng-template>
  `,
  styles: [`
    .back { display: inline-block; margin-bottom: 1rem; color: #2563eb; text-decoration: none; font-weight: 600; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.5rem; }
    ul { margin: 0.5rem 0 1rem 1.25rem; }
  `]
})
export class FacilityDetailComponent implements OnInit {
  record?: InspectionRecord;

  constructor(private route: ActivatedRoute, private facilityService: FacilityService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.facilityService.getInspectionById(id).subscribe(res => (this.record = res));
  }
}
