import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FacilityService } from '../../services/facility';
import { DashboardMetrics, InspectionRecord } from '../../models/facility.model';
import { MetricCardComponent } from '../../components/metric-card/metric-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MetricCardComponent],
  template: `
    <h2>Dashboard Overview</h2>

    <div class="metrics-grid">
      <app-metric-card label="Total Inspections" [value]="metrics.totalFacilities" accent="default" />
      <app-metric-card label="High Risk" [value]="metrics.highRiskCount" accent="high" />
      <app-metric-card label="Medium Risk" [value]="metrics.mediumRiskCount" accent="medium" />
      <app-metric-card label="Low Risk" [value]="metrics.lowRiskCount" accent="low" />
    </div>

    <div class="card">
      <h3>Recent Inspections</h3>
      <table *ngIf="recent.length; else emptyState">
        <thead>
          <tr>
            <th>Facility</th>
            <th>Type</th>
            <th>Risk</th>
            <th>Confidence</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let item of recent">
            <td>{{ item.facility_name }}</td>
            <td>{{ item.facility_type }}</td>
            <td>
              <span class="badge" [ngClass]="item.predicted_risk.toLowerCase()">
                {{ item.predicted_risk }}
              </span>
            </td>
            <td>{{ item.confidence }}%</td>
            <td>{{ item.inspected_at | date:'short' }}</td>
            <td><a [routerLink]="['/facilities', item.id]">View Details</a></td>
          </tr>
        </tbody>
      </table>
      <ng-template #emptyState>
        <p class="muted">No inspections yet. <a routerLink="/inspect">Submit the first one</a>.</p>
      </ng-template>
    </div>
  `,
  styles: [`
    .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin: 1rem 0 1.5rem; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.25rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 0.75rem; font-size: 0.9rem; }
    th, td { text-align: left; padding: 0.65rem; border-bottom: 1px solid #e2e8f0; }
    .badge { padding: 0.25rem 0.6rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; }
    .high { background: #fee2e2; color: #991b1b; }
    .medium { background: #fef3c7; color: #92400e; }
    .low { background: #dcfce7; color: #166534; }
    .muted { color: #64748b; }
  `]
})
export class DashboardComponent implements OnInit {
  recent: InspectionRecord[] = [];
  metrics: DashboardMetrics = { totalFacilities: 0, highRiskCount: 0, mediumRiskCount: 0, lowRiskCount: 0 };

  constructor(private facilityService: FacilityService) {}

  ngOnInit(): void {
    this.facilityService.getHistory(50).subscribe(records => {
      this.recent = records.slice(0, 6);
      this.metrics = {
        totalFacilities: records.length,
        highRiskCount: records.filter(r => r.predicted_risk === 'High').length,
        mediumRiskCount: records.filter(r => r.predicted_risk === 'Medium').length,
        lowRiskCount: records.filter(r => r.predicted_risk === 'Low').length,
      };
    });
  }
}
