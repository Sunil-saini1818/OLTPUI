import { NgModule } from '@angular/core';
import { GmsComponent } from './gms.component';

import { RouterModule, Routes } from '@angular/router';

import { NavComponent } from './components/nav/nav.component';
import { ComplaintRegistrationComponent } from './components/complaint-registration/complaint-registration.component';
import { GrievanceDisplayComponent } from './components/grievance-display/grievance-display.component';
import { SuggestionUserComponent } from './components/suggestion-user/suggestion-user.component';
import { SuggestionComponent } from './components/suggestion/suggestion.component';
import { LoginSearchComponent } from './components/login-search/login-search.component';
import { ComplaintactionComponent } from './components/complaintaction/complaintaction.component';
import { StudentBasicComponent } from './components/student-basic/student-basic.component';
import { StudentPersonalComponent } from './components/student-personal/student-personal.component';
import { TableIdComponent } from './components/table-id/table-id.component';
import { CheckStatusComponent } from './components/check-status/check-status.component';
import { CheckSuggestionComponent } from './components/check-suggestion/check-suggestion.component';
import { GMSNAVComponent } from './components/gmsnav/gmsnav.component';
import { UserPageComponent } from './components/user-page/user-page.component';
import { ViewAdviserComponent } from './components/view-adviser/view-adviser.component';
const routes: Routes = [
  {
    path: '',
    component: NavComponent,
    children: [
      { path: 'complaint-registration', component: ComplaintRegistrationComponent },
      { path: 'grievance-display', component: GrievanceDisplayComponent },
      { path: 'suggestion-user', component: SuggestionUserComponent },
      { path: 'suggestion', component: SuggestionComponent },
      { path: 'login-search', component: LoginSearchComponent },
      { path: 'complaintaction', component:  ComplaintactionComponent },
      { path: 'student-basic', component: StudentBasicComponent },
      { path: 'student-personal', component: StudentPersonalComponent },
      { path: 'table-id', component: TableIdComponent },
     { path: 'check-status', component: CheckStatusComponent },
      { path: 'check-suggestion', component: CheckSuggestionComponent},
       { path: 'user-page', component: UserPageComponent},
       { path: 'view-adviser', component: ViewAdviserComponent},
      { path: '', redirectTo: 'check-suggestion', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GmsRoutingModule { }
