import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { FacilityListComponent } from './pages/facility-list/facility-list';
import { FacilityDetailComponent } from './pages/facility-detail/facility-detail';
import { InspectionFormComponent } from './pages/inspection-form/inspection-form';
import { facilityExistsGuard } from './guards/facility-exists-guard';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'facilities', component: FacilityListComponent },
  { path: 'facilities/:id', component: FacilityDetailComponent, canActivate: [facilityExistsGuard] },
  { path: 'inspect', component: InspectionFormComponent },
  { path: '**', redirectTo: '' }
];
