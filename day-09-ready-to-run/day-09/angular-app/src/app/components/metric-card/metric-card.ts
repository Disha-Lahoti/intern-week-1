import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-metric-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="metric-card" [ngClass]="accent">
      <p class="metric-label">{{ label }}</p>
      <h3 class="metric-value">{{ value }}</h3>
    </div>
  `,
  styles: [`
    .metric-card {
      background: #fff;
      border: 1px solid #e2e8f0;
      border-left: 5px solid #2563eb;
      border-radius: 10px;
      padding: 1.2rem;
    }
    .metric-card.high { border-left-color: #dc2626; }
    .metric-card.medium { border-left-color: #d97706; }
    .metric-card.low { border-left-color: #16a34a; }
    .metric-label { font-size: 0.8rem; color: #64748b; text-transform: uppercase; margin: 0; }
    .metric-value { font-size: 1.8rem; margin: 0.3rem 0 0; color: #0f172a; }
  `]
})
export class MetricCardComponent {
  @Input() label = '';
  @Input() value = 0;
  @Input() accent: 'default' | 'low' | 'medium' | 'high' = 'default';
}
