import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeMainConsoleComponent } from './homeComponents/home-main-console/home-main-console.component';
import { LoginComponent } from './homeComponents/login/login.component';
import { StartCollegeComponent } from './homeComponents/start-college/start-college.component';
import { RegisterSystemComponent } from './homeComponents/register-system/register-system.component';
import { loginGuard } from './homeGuards/login.guard';
import { authGuard } from './homeGuards/auth.guard';
import { NavbarComponent } from './homeComponents/navbar/navbar.component';
import { HostelRequestComponent } from './homeComponents/hostel-request/hostel-request.component';
import { VacanciesComponent } from './homeComponents/vacancies/vacancies.component';
import { Apply4VacancyComponent } from './homeComponents/apply4-vacancy/apply4-vacancy.component';
import { ReferenceOfApplicantComponent } from './homeComponents/reference-of-applicant/reference-of-applicant.component';
import { ApplicantSuccessComponent } from './homeComponents/applicant-success/applicant-success.component';
import { CompassionateApplicantComponent } from './homeComponents/compassionate-applicant/compassionate-applicant.component';
import { ReferalApplicantComponent } from './homeComponents/referal-applicant/referal-applicant.component';
import { StudentLedgerComponent } from './homeComponents/student-ledger/student-ledger.component';
const routes: Routes = [
  // { path: 'visitor-entry', component: VisitorEntryComponent },
  // { path: '', redirectTo: '/visitor-entry', pathMatch: 'full' },
  // { path: '**', redirectTo: '/visitor-entry' }, 
  // { path: 'lms', loadChildren: () => import('./lms/lms.module').then(m => m.LmsModule) }, { path: 'ams', loadChildren: () => import('./ams/ams.module').then(m => m.AmsModule) }, { path: 'asset', loadChildren: () => import('./asset/asset.module').then(m => m.AssetModule) }, { path: 'core', loadChildren: () => import('./core/core.module').then(m => m.CoreModule) }, { path: 'homeMainConsole/edu', loadChildren: () => import('./edu/edu.module').then(m => m.EduModule) }, { path: 'ems', loadChildren: () => import('./ems/ems.module').then(m => m.EmsModule) }, { path: 'fcms', loadChildren: () => import('./fcms/fcms.module').then(m => m.FcmsModule) }, { path: 'gms', loadChildren: () => import('./gms/gms.module').then(m => m.GmsModule) }, { path: 'hms', loadChildren: () => import('./hms/hms.module').then(m => m.HmsModule) }, { path: 'hrms', loadChildren: () => import('./hrms/hrms.module').then(m => m.HrmsModule) }, { path: 'qms', loadChildren: () => import('./qms/qms.module').then(m => m.QmsModule) }, { path: 'sems', loadChildren: () => import('./sems/sems.module').then(m => m.SemsModule) }, { path: 'sms', loadChildren: () => import('./sms/sms.module').then(m => m.SmsModule) }, { path: 'tms', loadChildren: () => import('./tms/tms.module').then(m => m.TmsModule) }, { path: 'tpms', loadChildren: () => import('./tpms/tpms.module').then(m => m.TpmsModule) },
  {
    path: 'homeMainConsole',
    component: HomeMainConsoleComponent,
    canActivate: [authGuard],
    children: [
      { path: 'lms', loadChildren: () => import('./lms/lms.module').then(m => m.LmsModule) },
      { path: 'ams', loadChildren: () => import('./ams/ams.module').then(m => m.AmsModule) },
      { path: 'asset', loadChildren: () => import('./asset/asset.module').then(m => m.AssetModule) },
      { path: 'core', loadChildren: () => import('./core/core.module').then(m => m.CoreModule) },
      { path: 'edu', loadChildren: () => import('./edu/edu.module').then(m => m.EduModule) },
      { path: 'ems', loadChildren: () => import('./ems/ems.module').then(m => m.EmsModule) },
      { path: 'fcms', loadChildren: () => import('./fcms/fcms.module').then(m => m.FcmsModule) },
      { path: 'gms', loadChildren: () => import('./gms/gms.module').then(m => m.GmsModule) },
      { path: 'hms', loadChildren: () => import('./hms/hms.module').then(m => m.HmsModule) },
      { path: 'hrms', loadChildren: () => import('./hrms/hrms.module').then(m => m.HrmsModule) },
      { path: 'qms', loadChildren: () => import('./qms/qms.module').then(m => m.QmsModule) },
      { path: 'sems', loadChildren: () => import('./sems/sems.module').then(m => m.SemsModule) },
      { path: 'sms', loadChildren: () => import('./sms/sms.module').then(m => m.SmsModule) },
      { path: 'tms', loadChildren: () => import('./tms/tms.module').then(m => m.TmsModule) },
      { path: 'tpms', loadChildren: () => import('./tpms/tpms.module').then(m => m.TpmsModule) },
      { path: 'student-ledger', component:StudentLedgerComponent}
    ]
  },
  // {
  //   path: 'homeMainConsole',
  //   component: HomeMainConsoleComponent
  // },
  
  {
    path: 'home',
    component: NavbarComponent,
    children:[
      { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
      {
        path: 'registersystem',
        component: RegisterSystemComponent
      },
      {
        path: 'hostel-request',
        component: HostelRequestComponent
      },
      {
        path: 'viewvacancies',
        component: VacanciesComponent
      },
      {
        path: 'applyvacancy',
        component: Apply4VacancyComponent
      },
      {
        path: 'referenceOfapplicant',
        component: ReferenceOfApplicantComponent
      },
      {
        path: 'applicantSuccess',
        component: ApplicantSuccessComponent
      },
      {
        path: 'compassionateApplicant',
        component: CompassionateApplicantComponent
      },
      {
        path: 'referalApplicant',
        component: ReferalApplicantComponent
      }
    ]
  },
  {
    path: 'startCollege',
    component: StartCollegeComponent,
    canActivate: [authGuard]
  },
  // { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
  // // other routes
  { path: '', redirectTo: 'home/login', pathMatch: 'full' },
  { path: '**', redirectTo: 'home/login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
