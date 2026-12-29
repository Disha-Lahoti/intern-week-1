import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FacilityService } from '../../services/facility';

@Component({
  selector: 'app-inspection-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="card">
      <h2>New Facility Inspection</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="grid">
          <label>Facility Name <input type="text" formControlName="facility_name" /></label>
          <label>Facility Type
            <select formControlName="facility_type">
              <option value="Restaurant">Restaurant</option>
              <option value="Hospital">Hospital</option>
              <option value="School">School</option>
              <option value="Office">Office</option>
              <option value="Food_Factory">Food Factory</option>
            </select>
          </label>
          <label>Temperature (°C) <input type="number" formControlName="temperature_c" /></label>
          <label>Humidity (%) <input type="number" formControlName="humidity_pct" /></label>
          <label>Daily Foot Traffic <input type="number" formControlName="foot_traffic_daily" /></label>
          <label>Days Since Deep Clean <input type="number" formControlName="days_since_last_deep_clean" /></label>
          <label>Waste Compliance (%) <input type="number" formControlName="waste_disposal_compliance_pct" /></label>
          <label>Handwash Ratio (0–1) <input type="number" step="0.01" formControlName="handwash_station_ratio" /></label>
          <label>Pest Sightings (30d) <input type="number" formControlName="pest_sightings_last_30d" /></label>
          <label>Water TDS (ppm) <input type="number" formControlName="water_quality_tds_ppm" /></label>
          <label>Staff Training (%) <input type="number" formControlName="staff_hygiene_training_pct" /></label>
        </div>

        <button type="submit" [disabled]="form.invalid || submitting">
          {{ submitting ? 'Submitting...' : 'Run Risk Assessment' }}
        </button>
      </form>
    </div>
  `,
  styles: [`
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.5rem; max-width: 760px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.9rem; margin: 1rem 0; }
    label { display: flex; flex-direction: column; font-size: 0.85rem; color: #475569; gap: 0.25rem; }
    input, select { padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; }
    button { background: #2563eb; color: #fff; border: none; padding: 0.7rem 1.25rem; border-radius: 6px; cursor: pointer; font-weight: 600; }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
  `]
})
export class InspectionFormComponent {
  form: FormGroup;
  submitting = false;

  constructor(private fb: FormBuilder, private facilityService: FacilityService, private router: Router) {
    this.form = this.fb.group({
      facility_name: ['City Cafe', [Validators.required, Validators.minLength(2)]],
      facility_type: ['Restaurant', Validators.required],
      temperature_c: [28, [Validators.required, Validators.min(-5), Validators.max(55)]],
      humidity_pct: [65, [Validators.required, Validators.min(0), Validators.max(100)]],
      foot_traffic_daily: [400, [Validators.required, Validators.min(0)]],
      days_since_last_deep_clean: [10, [Validators.required, Validators.min(0)]],
      waste_disposal_compliance_pct: [80, [Validators.required, Validators.min(0), Validators.max(100)]],
      handwash_station_ratio: [0.7, [Validators.required, Validators.min(0), Validators.max(1)]],
      pest_sightings_last_30d: [1, [Validators.required, Validators.min(0)]],
      water_quality_tds_ppm: [300, [Validators.required, Validators.min(0)]],
      staff_hygiene_training_pct: [75, [Validators.required, Validators.min(0), Validators.max(100)]],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.submitting = true;

    this.facilityService.submitInspection(this.form.value).subscribe(res => {
      this.submitting = false;
      this.router.navigate(['/facilities', res.inspection_id]);
    });
  }
}
