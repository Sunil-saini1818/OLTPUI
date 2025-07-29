import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TmsComponent } from './tms.component';
import { RouteDetailComponent } from './components/route-detail/route-detail.component';
import { StaffDetailComponent } from './components/staff-detail/staff-detail.component';
import { MaintainanceDisplayComponent } from './components/maintainance-display/maintainance-display.component';
import { StaffsComponent } from './components/staffs/staffs.component';
import { VehicleFeeVerificationComponent } from './components/vehicle-fee-verification/vehicle-fee-verification.component';

const routes: Routes = [
  {
    path: '',
    component: TmsComponent,
    children: [
      { path: '', redirectTo: 'route-detail', pathMatch: 'full' },  // default child route
      { path: 'vehicle-fee-verification', component: VehicleFeeVerificationComponent },
      { path: 'route-detail', component: RouteDetailComponent },
      { path: 'staff-detail', component: StaffDetailComponent },
      { path: 'maintainance-display', component: MaintainanceDisplayComponent },
      { path: 'staffs', component: StaffsComponent },
    ],
  },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TmsRoutingModule { }
