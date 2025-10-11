import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SmsComponent } from './sms.component'; // <- Add this
import { TimingsComponent } from './components/timings/timings/timings.component';
import { SubmitReportComponent } from './components/report/submit-report/submit-report.component';
import { EditReportComponent } from './components/report/edit-report/edit-report.component';
import { AddNoticeComponent } from './components/notice/add-notice/add-notice.component';
import { EnterAuthComponent } from './components/Auth/enter-auth/enter-auth.component';
import { VisitorEntryComponent } from './components/visitor/visitor-entry/visitor-entry.component';
import { VisitorExitComponent } from './components/visitor/visitor-exit/visitor-exit.component';
import { ExitAuthComponent } from './components/Auth/exit-auth/exit-auth.component';
import { ViewScheduleComponent } from './components/admin/view-schedule/view-schedule.component';
// import { AuthVehicleEntryComponent } from './components/vehicle/auth-vehicle-entry/auth-vehicle-entry.component';
// import { AuthVehicleExitComponent } from './components/vehicle/auth-vehicle-exit/auth-vehicle-exit.component';
// import { RegVehicleEntryComponent } from './components/vehicle/reg-vehicle-entry/reg-vehicle-entry.component';
// import { RegVehicleExitComponent } from './components/vehicle/reg-vehicle-exit/reg-vehicle-exit.component';
// import { VisitorVehicleEntryComponent } from './components/vehicle/visitor-vehicle-entry/visitor-vehicle-entry.component';
// import { VisitorVehicleExitComponent } from './components/vehicle/visitor-vehicle-exit/visitor-vehicle-exit.component';
import { _Schedule } from '@angular/cdk/table';
import { AddScheduleComponent } from './components/admin/add-schedule/add-schedule.component';
import { EditScheduleComponent } from './components/admin/edit-schedule/edit-schedule.component';
import { RegVehicleEntryComponent } from './components/vehicle/reg-vehicle-entry/reg-vehicle-entry.component';
import { VisitorVehicleEntryComponent } from './components/vehicle/visitor-vehicle-entry/visitor-vehicle-entry.component';
import { VisitorVehicleExitComponent } from './components/vehicle/visitor-vehicle-exit/visitor-vehicle-exit.component';
import { RegVehicleExitComponent } from './components/vehicle/reg-vehicle-exit/reg-vehicle-exit.component';
import { AuthVehicleEntryComponent } from './components/vehicle/auth-vehicle-entry/auth-vehicle-entry.component';
import { AuthVehicleExitComponent } from './components/vehicle/auth-vehicle-exit/auth-vehicle-exit.component';

const routes: Routes = [
  // {
    // path: '',
    // component: SmsComponent,
    // children: [
    //   { path: 'visitor-entry', component: VisitorEntryComponent },
    //   { path: 'visitor-exit', component: VisitorExitComponent },
    //   { path: 'view-schedule', component: ViewScheduleComponent },
    //   { path: 'auth-vehicle-entry', component: AuthVehicleEntryComponent },
    //   { path: 'auth-vehicle-exit', component: AuthVehicleExitComponent },
    //   { path: 'add-notice', component: AddNoticeComponent },
    //   { path: 'enter-auth', component: EnterAuthComponent },
    //   { path: 'exit-auth', component: ExitAuthComponent },
    //   {path:'add-notice', component:AddNoticeComponent},
    //    { path: 'reg-vehicle-entry', component: RegVehicleEntryComponent },
    //     { path: 'visitor-vehicle-entry', component: VisitorVehicleEntryComponent },
    //     { path: 'visitor-vehicle-exit', component: VisitorVehicleExitComponent },
    //      { path: 'reg-vehicle-exit', component: RegVehicleExitComponent },
    //      { path: 'timings', component: TimingsComponent },
         
    //      { path: 'add-schedule',component: AddScheduleComponent},
    //       { path: 'edit-schedule',component: EditScheduleComponent},
         
    //      { path: 'submit-report', component: SubmitReportComponent },
    //        { path: 'edit-report', component: EditReportComponent },
    //   { path: '', redirectTo: 'visitor-entry', pathMatch: 'full' },
    //   { path: '**', redirectTo: 'visitor-entry' }
    // ]
  // }
  { path: 'visitor-entry', component: VisitorEntryComponent },
      { path: 'visitor-exit', component: VisitorExitComponent },
      { path: 'view-schedule', component: ViewScheduleComponent },
      { path: 'auth-vehicle-entry', component: AuthVehicleEntryComponent },
      { path: 'auth-vehicle-exit', component: AuthVehicleExitComponent },
      { path: 'add-notice', component: AddNoticeComponent },
      { path: 'enter-auth', component: EnterAuthComponent },
      { path: 'exit-auth', component: ExitAuthComponent },
      {path:'add-notice', component:AddNoticeComponent},
       { path: 'reg-vehicle-entry', component: RegVehicleEntryComponent },
        { path: 'visitor-vehicle-entry', component: VisitorVehicleEntryComponent },
        { path: 'visitor-vehicle-exit', component: VisitorVehicleExitComponent },
         { path: 'reg-vehicle-exit', component: RegVehicleExitComponent },
         { path: 'timings', component: TimingsComponent },
         
         { path: 'add-schedule',component: AddScheduleComponent},
          { path: 'edit-schedule',component: EditScheduleComponent},
         
         { path: 'submit-report', component: SubmitReportComponent },
           { path: 'edit-report', component: EditReportComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SmsRoutingModule {}

