import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './homeComponents/login/login.component';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeMainConsoleComponent } from './homeComponents/home-main-console/home-main-console.component';
import { StartCollegeComponent } from './homeComponents/start-college/start-college.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { AdminComponent } from './homeComponents/webPages/admin/admin.component';
import { ProfileComponent } from './homeComponents/webPages/profile/profile.component';
import { UnivAdminTreeComponent } from './homeComponents/webPages/univ-admin-tree/univ-admin-tree.component';
import { UnivAcademicTreeComponent } from './homeComponents/webPages/univ-academic-tree/univ-academic-tree.component';
import { UnivHRTreeComponent } from './homeComponents/webPages/univ-hrtree/univ-hrtree.component';
import { CollegeAdminTreeComponent } from './homeComponents/webPages/college-admin-tree/college-admin-tree.component';
import { GMSAdminComponent } from './homeComponents/webPages/gmsadmin/gmsadmin.component';
import { StudentTreeR1Component } from './homeComponents/webPages/student-tree-r1/student-tree-r1.component';
import { EmsAdminTreeComponent } from './homeComponents/webPages/ems-admin-tree/ems-admin-tree.component';
import { FacultyTreeComponent } from './homeComponents/webPages/faculty-tree/faculty-tree.component';
import { ExStudentComponent } from './homeComponents/webPages/ex-student/ex-student.component';
import { OstAdminTreeComponent } from './homeComponents/webPages/ost-admin/ost-admin-tree.component';
import { COETreeComponent } from './homeComponents/webPages/coetree/coetree.component';
import { TimetableTreeComponent } from './homeComponents/webPages/timetable-tree/timetable-tree.component';
import { TPMSAdminComponent } from './homeComponents/webPages/tpmsadmin/tpmsadmin.component';
import { HMSFacilityAdminComponent } from './homeComponents/webPages/hmsfacility-admin/hmsfacility-admin.component';
import { HRMSAdminComponent } from './homeComponents/webPages/hrmsadmin/hrmsadmin.component';
import { TMSAdminComponent } from './homeComponents/webPages/tmsadmin/tmsadmin.component';
import { StudentRegTreeComponent } from './homeComponents/webPages/student-reg-tree/student-reg-tree.component';
import { GMSUserTreeComponent } from './homeComponents/webPages/gmsuser-tree/gmsuser-tree.component';
import { SMSAdminComponent } from './homeComponents/webPages/smsadmin/smsadmin.component';
import { HMSAdminComponent } from './homeComponents/webPages/hmsadmin/hmsadmin.component';
import { LMSAdminComponent } from './homeComponents/webPages/lmsadmin/lmsadmin.component';
import { LMSRegistrationComponent } from './homeComponents/webPages/lmsregistration/lmsregistration.component';
import { FCMAdminComponent } from './homeComponents/webPages/fcmadmin/fcmadmin.component';
import { FCMClerkComponent } from './homeComponents/webPages/fcmclerk/fcmclerk.component';
import { HODTreeComponent } from './homeComponents/webPages/hodtree/hodtree.component';
import { NoticesComponent } from './homeComponents/notices/notices.component';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { EduModule } from './edu/edu.module';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { RegisterSystemComponent } from './homeComponents/register-system/register-system.component';
import { NavbarComponent } from './homeComponents/navbar/navbar.component';
import { HostelRequestComponent } from './homeComponents/hostel-request/hostel-request.component';
import { VacanciesComponent } from './homeComponents/vacancies/vacancies.component';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { Apply4VacancyComponent } from './homeComponents/apply4-vacancy/apply4-vacancy.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatRadioModule } from '@angular/material/radio';
import { ReferenceOfApplicantComponent } from './homeComponents/reference-of-applicant/reference-of-applicant.component';
import { ApplicantSuccessComponent } from './homeComponents/applicant-success/applicant-success.component';
import { CompassionateApplicantComponent } from './homeComponents/compassionate-applicant/compassionate-applicant.component';
import { ReferalApplicantComponent } from './homeComponents/referal-applicant/referal-applicant.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { StudentLedgerComponent } from './homeComponents/student-ledger/student-ledger.component';
import { MatTabsModule } from '@angular/material/tabs';

import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeMainConsoleComponent,
    StartCollegeComponent,
    AdminComponent,
    ProfileComponent,
    UnivAdminTreeComponent,
    UnivAcademicTreeComponent,
    UnivHRTreeComponent,
    CollegeAdminTreeComponent,
    GMSAdminComponent,
    StudentTreeR1Component,
    EmsAdminTreeComponent,
    FacultyTreeComponent,
    ExStudentComponent,
    OstAdminTreeComponent,
    COETreeComponent,
    TimetableTreeComponent,
    TPMSAdminComponent,
    HMSFacilityAdminComponent,
    HRMSAdminComponent,
    TMSAdminComponent,
    StudentRegTreeComponent,
    GMSUserTreeComponent,
    SMSAdminComponent,
    HMSAdminComponent,
    LMSAdminComponent,
    LMSRegistrationComponent,
    FCMAdminComponent,
    FCMClerkComponent,
    HODTreeComponent,
    NoticesComponent,
    RegisterSystemComponent,
    NavbarComponent,
    HostelRequestComponent,
    VacanciesComponent,
    Apply4VacancyComponent,
    ReferenceOfApplicantComponent,
    ApplicantSuccessComponent,
    CompassionateApplicantComponent,
    ReferalApplicantComponent,
    StudentLedgerComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
      HttpClientModule,
      ReactiveFormsModule,
      MatSnackBarModule,
      FormsModule,
      MatExpansionModule,
      MatIconModule,
      RouterModule,
      MatSidenavModule,
      MatToolbarModule,
      MatListModule,
      MatSelectModule,
      MatTableModule,
      MatTabsModule,
      MatDatepickerModule,
    MatNativeDateModule,
    MatRadioModule,
    RouterModule.forRoot([]),
    MatProgressSpinnerModule,
    MatDividerModule,
    MatProgressBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
