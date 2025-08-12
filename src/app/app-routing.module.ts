import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeMainConsoleComponent } from './homeComponents/home-main-console/home-main-console.component';
import { LoginComponent } from './homeComponents/login/login.component';
import { LoginGuard } from './homeGuards/login.guard';
import { StartCollegeComponent } from './homeComponents/start-college/start-college.component';
const routes: Routes = [
  // { path: 'visitor-entry', component: VisitorEntryComponent },
  // { path: '', redirectTo: '/visitor-entry', pathMatch: 'full' },
  // { path: '**', redirectTo: '/visitor-entry' }, 
  // { path: 'lms', loadChildren: () => import('./lms/lms.module').then(m => m.LmsModule) }, { path: 'ams', loadChildren: () => import('./ams/ams.module').then(m => m.AmsModule) }, { path: 'asset', loadChildren: () => import('./asset/asset.module').then(m => m.AssetModule) }, { path: 'core', loadChildren: () => import('./core/core.module').then(m => m.CoreModule) }, { path: 'homeMainConsole/edu', loadChildren: () => import('./edu/edu.module').then(m => m.EduModule) }, { path: 'ems', loadChildren: () => import('./ems/ems.module').then(m => m.EmsModule) }, { path: 'fcms', loadChildren: () => import('./fcms/fcms.module').then(m => m.FcmsModule) }, { path: 'gms', loadChildren: () => import('./gms/gms.module').then(m => m.GmsModule) }, { path: 'hms', loadChildren: () => import('./hms/hms.module').then(m => m.HmsModule) }, { path: 'hrms', loadChildren: () => import('./hrms/hrms.module').then(m => m.HrmsModule) }, { path: 'qms', loadChildren: () => import('./qms/qms.module').then(m => m.QmsModule) }, { path: 'sems', loadChildren: () => import('./sems/sems.module').then(m => m.SemsModule) }, { path: 'sms', loadChildren: () => import('./sms/sms.module').then(m => m.SmsModule) }, { path: 'tms', loadChildren: () => import('./tms/tms.module').then(m => m.TmsModule) }, { path: 'tpms', loadChildren: () => import('./tpms/tpms.module').then(m => m.TpmsModule) },
  {
    path: 'homeMainConsole',
    component: HomeMainConsoleComponent,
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
    ]
  },
  // {
  //   path: 'homeMainConsole',
  //   component: HomeMainConsoleComponent
  // },
  {
    path: 'startCollege',
    component: StartCollegeComponent
  },
  { path: 'login', component: LoginComponent, canActivate: [LoginGuard] },
  // other routes
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
