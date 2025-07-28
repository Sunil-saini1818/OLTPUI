
import { CommonModule } from '@angular/common';

import { SmsRoutingModule } from './sms-routing.module';
import { SmsComponent } from './sms.component';

import { VisitorEntryComponent } from './components/visitor/visitor-entry/visitor-entry.component';
import { NgModule } from '@angular/core';

import { FormsModule } from '@angular/forms'; 
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatExpansionModule } from '@angular/material/expansion';

import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
 import { MatCardModule } from '@angular/material/card';
import { MatRadioModule } from '@angular/material/radio';
import { HttpClientModule } from '@angular/common/http';
import { VisitorExitComponent } from './components/visitor/visitor-exit/visitor-exit.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSortModule } from '@angular/material/sort';
import { MatListModule } from '@angular/material/list';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { TimingsComponent } from './components/timings/timings/timings.component';
import { SubmitReportComponent } from './components/report/submit-report/submit-report.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { EditReportComponent } from './components/report/edit-report/edit-report.component';
import { AddNoticeComponent } from './components/notice/add-notice/add-notice.component';
import { EnterAuthComponent } from './components/Auth/enter-auth/enter-auth.component';
import { MatSidenavModule } from '@angular/material/sidenav';




// import { AuthVehicleEntryComponent } from './components/vehicle/auth-vehicle-entry/auth-vehicle-entry.component';


import { ExitAuthComponent } from './components/Auth/exit-auth/exit-auth.component';

import { MatPaginatorModule } from '@angular/material/paginator';
import { ViewScheduleComponent } from './components/admin/view-schedule/view-schedule.component';
import { MatOptionModule } from '@angular/material/core';

// import { RegVehicleExitComponent } from './components/vehicle/reg-vehicle-exit/reg-vehicle-exit.component';
// import { AuthVehicleExitComponent } from './components/vehicle/auth-vehicle-exit/auth-vehicle-exit.component';
// import { AuthVehicleRegComponent } from './components/vehicle/auth-vehicle-reg/auth-vehicle-reg.component';
// import { VisitorVehicleExitComponent } from './components/vehicle/visitor-vehicle-exit/visitor-vehicle-exit.component';
// import { VisitorVehicleEntryComponent } from './components/vehicle/visitor-vehicle-entry/visitor-vehicle-entry.component';
// import { RegVehicleEntryComponent } from './components/vehicle/reg-vehicle-entry/reg-vehicle-entry.component';
import { AddScheduleComponent } from './components/admin/add-schedule/add-schedule.component';
import { EditScheduleComponent } from './components/admin/edit-schedule/edit-schedule.component';







@NgModule({
  declarations: [
   SmsComponent,
    VisitorEntryComponent,
    VisitorExitComponent,
    TimingsComponent,
  SubmitReportComponent,
  EditReportComponent,
  AddNoticeComponent,
  EnterAuthComponent,
  ExitAuthComponent,
ViewScheduleComponent,
//  RegVehicleExitComponent,
//  AuthVehicleExitComponent,
//  AuthVehicleEntryComponent ,
//  AuthVehicleRegComponent,
//  VisitorVehicleExitComponent,
//  VisitorVehicleEntryComponent,
//  RegVehicleEntryComponent,
 AddScheduleComponent,
 EditScheduleComponent
 
   ],
  imports: [
    
  CommonModule,
  SmsRoutingModule,
  HttpClientModule,
  ReactiveFormsModule,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatCardModule,
  MatRadioModule,
      MatProgressSpinnerModule,
 MatDatepickerModule,
  MatNativeDateModule,
   MatSelectModule,
   MatTableModule,
   FormsModule,
   MatSnackBarModule,
   MatListModule,
    MatSidenavModule,
    MatExpansionModule,
    MatPaginatorModule ,
 MatSortModule,
  MatOptionModule,

]
})
export class SmsModule { }
