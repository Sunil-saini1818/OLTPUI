import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TmsRoutingModule } from './tms-routing.module';
import { TmsComponent } from './tms.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule} from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { HttpClientModule } from '@angular/common/http';
import { StaffsComponent } from './components/staffs/staffs.component';
import { MatTableModule } from '@angular/material/table';
import { StaffDetailComponent } from './components/staff-detail/staff-detail.component';
import { StudentVehicleRegistrationComponent } from './components/student-vehicle-registration/student-vehicle-registration.component';
import { MaintainanceDisplayComponent } from './components/maintainance-display/maintainance-display.component';
import { VehicleMaintainanceComponent } from './components/vehicle-maintainance/vehicle-maintainance.component';
import { RouteDetailComponent } from './components/route-detail/route-detail.component';
import { VehicleFeeVerificationComponent } from './components/vehicle-fee-verification/vehicle-fee-verification.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';
import { GetdealersComponent } from './components/getdealers/getdealers.component';
import { DealerRegComponent } from './components/dealer-reg/dealer-reg.component';
import { DealerVerificationComponent } from './components/dealer-verification/dealer-verification.component';
import { TmsDetailsComponent } from './components/tms-details/tms-details.component';
import { MatListModule } from '@angular/material/list';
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


@NgModule({
  declarations: [
  TmsComponent,
  StaffsComponent,
StaffDetailComponent,
StudentVehicleRegistrationComponent,
MaintainanceDisplayComponent,
VehicleMaintainanceComponent,
RouteDetailComponent,
VehicleFeeVerificationComponent,
DealerVerificationComponent,
    DealerRegComponent,
    GetdealersComponent,
   ChangePasswordComponent,
   TmsDetailsComponent,
   VehicleListComponent,
   RouteSelectionComponent,
   RouteDetailsComponent,
   BusMemberOnStopsComponent,
   StudentsOnRouteComponent,
   FacultiesOnRouteComponent,
   StudentVerificationComponent,
   StudentVehicleInformationComponent,
   FacultyVerificationComponent,
   FacultyVehicleInformationComponent,



  ],
  imports: [
    CommonModule,
    TmsRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatOptionModule,
    MatCardModule,
    MatRadioModule,
    MatSelectModule,
    HttpClientModule,
   MatTableModule,
   MatNativeDateModule,
   MatListModule,

  ]
})
export class TmsModule { }
