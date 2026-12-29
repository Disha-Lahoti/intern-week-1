import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacilityService } from '../../services/facility';
import { InspectionRecord } from '../../models/facility.model';

@Component({
  selector: 'app-facility-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <h2>Facility Inspections</h2>

    <div class="controls">
      <input type="text" [(ngModel)]="searchTerm" placeholder="Search by facility name..." />

      <select [(ngModel)]="riskFilter">
        <option value="All">All Risks</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select [(ngModel)]="sortBy">
        <option value="date">Sort by Latest</option>
        <option value="name">Sort by Name (A-Z)</option>
        <option value="confidence">Sort by Confidence</option>
      </select>
    </div>

    <div class="list-grid">
      <div class="item-card" *ngFor="let f of filteredFacilities">
        <div class="row">
          <h3>{{ f.facility_name }}</h3>
          <span class="badge" [ngClass]="f.predicted_risk.toLowerCase()">{{ f.predicted_risk }}</span>
        </div>
        <p class="meta">{{ f.facility_type }} • Confidence: {{ f.confidence }}%</p>
        <p class="meta">Inspected: {{ f.inspected_at | date:'medium' }}</p>
        <a [routerLink]="['/facilities', f.id]" class="detail-link">View Inspection Details →</a>
      </div>
    </div>

    <p *ngIf="!filteredFacilities.length" class="muted">No matching facilities found.</p>
  `,
  styles: [`
    .controls { display: flex; gap: 0.75rem; flex-wrap: wrap; margin: 1rem 0 1.25rem; }
    input, select { padding: 0.55rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; }
    .list-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 1rem; }
    .item-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.1rem; }
    .row { display: flex; justify-content: space-between; align-items: center; }
    .meta { color: #64748b; font-size: 0.85rem; margin: 0.35rem 0; }
    .detail-link { display: inline-block; margin-top: 0.5rem; color: #2563eb; text-decoration: none; font-weight: 600; }
    .badge { padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; }
    .high { background: #fee2e2; color: #991b1b; }
    .medium { background: #fef3c7; color: #92400e; }
    .low { background: #dcfce7; color: #166534; }
    .muted { color: #64748b; margin-top: 1rem; }
  `]
})
export class FacilityListComponent implements OnInit {
  facilities: InspectionRecord[] = [];
  searchTerm = '';
  riskFilter = 'All';
  sortBy: 'date' | 'name' | 'confidence' = 'date';

  constructor(private facilityService: FacilityService) {}

  ngOnInit(): void {
    this.facilityService.getHistory(100).subscribe(data => (this.facilities = data));
  }

  get filteredFacilities(): InspectionRecord[] {
    return this.facilities
      .filter(f => f.facility_name.toLowerCase().includes(this.searchTerm.toLowerCase()))
      .filter(f => this.riskFilter === 'All' || f.predicted_risk === this.riskFilter)
      .sort((a, b) => {
        if (this.sortBy === 'name') return a.facility_name.localeCompare(b.facility_name);
        if (this.sortBy === 'confidence') return b.confidence - a.confidence;
        return new Date(b.inspected_at).getTime() - new Date(a.inspected_at).getTime();
      });
  }
}
