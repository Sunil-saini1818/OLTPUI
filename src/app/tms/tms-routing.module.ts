import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TmsComponent } from './tms.component';
import { RouteDetailComponent } from './components/route-detail/route-detail.component';
import { StaffDetailComponent } from './components/staff-detail/staff-detail.component';
import { MaintainanceDisplayComponent } from './components/maintainance-display/maintainance-display.component';
import { StaffsComponent } from './components/staffs/staffs.component';
import { VehicleFeeVerificationComponent } from './components/vehicle-fee-verification/vehicle-fee-verification.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';
import { DealerRegComponent } from './components/dealer-reg/dealer-reg.component';
import { DealerVerificationComponent } from './components/dealer-verification/dealer-verification.component';
import { GetdealersComponent } from './components/getdealers/getdealers.component';
import { TmsDetailsComponent } from './components/tms-details/tms-details.component';
import { VehicleListComponent } from './components/vehicle-list/vehicle-list.component';
import { RouteSelectionComponent } from './components/route-selection/route-selection.component';
import { RouteDetailsComponent } from './components/route-details/route-details.component';
import { BusMemberOnStopsComponent } from './components/bus-member-on-stops/bus-member-on-stops.component';
import { StudentsOnRouteComponent } from './components/students-on-route/students-on-route.component';
import { FacultiesOnRouteComponent } from './components/faculties-on-route/faculties-on-route.component';
import { StudentVerificationComponent } from './components/student-verification/student-verification.component';
import { StudentVehicleInformationComponent } from './components/student-vehicle-information/student-vehicle-information.component';
import { FacultyVerificationComponent } from './components/faculty-verification/faculty-verification.component';
import { FacultyVehicleInformationComponent } from './components/faculty-vehicle-information/faculty-vehicle-information.component';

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
      { path: 'change-password', component: ChangePasswordComponent},
      { path: 'dealer-reg', component: DealerRegComponent},
      { path: 'dealer-verification', component: DealerVerificationComponent},
      { path: 'getdealers', component: GetdealersComponent},
    ],
  },
  { path: 'tms-detail', component: TmsDetailsComponent },
  { path: 'vehicle-information', component: VehicleListComponent},
  { path: 'route-information', component: RouteSelectionComponent},
  { path: 'route-details', component: RouteDetailsComponent},
  { path: 'bus-member-on-stops', component: BusMemberOnStopsComponent },
  { path: 'students-on-route', component: StudentsOnRouteComponent},
  { path: 'faculties-on-route', component: FacultiesOnRouteComponent},
  { path: 'student-verification', component: StudentVerificationComponent },
  { path: 'student-vehicle-information', component: StudentVehicleInformationComponent },
  { path: 'faculty-verification', component: FacultyVerificationComponent },
  { path: 'faculty-vehicle-information', component: FacultyVehicleInformationComponent },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TmsRoutingModule { }
