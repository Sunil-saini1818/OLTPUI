import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GmsRoutingModule } from './gms-routing.module';
import { GmsComponent } from './gms.component';
import { ComplaintRegistrationComponent } from './components/complaint-registration/complaint-registration.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TableIdComponent } from './components/table-id/table-id.component';
import { HttpClientModule } from '@angular/common/http';
import { SuggestionComponent } from './components/suggestion/suggestion.component';
import { ComplaintactionComponent } from './components/complaintaction/complaintaction.component';
import { LoginSearchComponent } from './components/login-search/login-search.component';
import { StudentPersonalComponent } from './components/student-personal/student-personal.component';
import { StudentBasicComponent } from './components/student-basic/student-basic.component';
import { GrievanceDisplayComponent } from './components/grievance-display/grievance-display.component';
import { SuggestionUserComponent } from './components/suggestion-user/suggestion-user.component';
import { NavComponent } from './components/nav/nav.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { CheckStatusComponent } from './components/check-status/check-status.component';
import { CheckSuggestionComponent } from './components/check-suggestion/check-suggestion.component';
import { GMSNAVComponent } from './components/gmsnav/gmsnav.component';
import { UserPageComponent } from './components/user-page/user-page.component';
import { ViewAdviserComponent } from './components/view-adviser/view-adviser.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';

@NgModule({
  declarations: [
    GmsComponent,
    ComplaintRegistrationComponent,
    TableIdComponent,
    SuggestionComponent,
    ComplaintactionComponent,
    LoginSearchComponent,
    StudentPersonalComponent,
    StudentBasicComponent,
    GrievanceDisplayComponent,
    SuggestionUserComponent,
    NavComponent,
    CheckStatusComponent,
    CheckSuggestionComponent,
    GMSNAVComponent,
    UserPageComponent,
    ViewAdviserComponent,

  ],
  imports: [
    CommonModule,
    GmsRoutingModule, 
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatToolbarModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    MatButtonModule,
    MatMenuModule,
     MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    
  ]
})
export class GmsModule { }
