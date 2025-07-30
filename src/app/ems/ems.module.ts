import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmsRoutingModule } from './ems-routing.module';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { EmsComponent } from './ems.component';
import { AddComponentComponent } from './components/add-component/add-component.component';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';  // optional
import { MatSortModule } from '@angular/material/sort';
import { GivenSurveyComponent } from './components/given-survey/given-survey.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { ApprovedPapersComponent } from './components/approved-paper/approved-paper.component';
import { LauchSurveyComponent } from './components/lauch-survey/lauch-survey.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { AvailableSurveysComponent } from './components/available-surveys/available-surveys.component';
import { CreateNoticeComponent } from './components/create-notice/create-notice.component';
import { FailedTransactionComponent } from './components/failed-transaction/failed-transaction.component';
import { FileUpdationComponent } from './components/file-updation/file-updation.component';
import { CountDownComponent } from './components/count-down/count-down.component';
import { NotificationComponent } from './components/notification/notification.component';
import { AcceptSurveyComponent } from './components/accept-survey/accept-survey.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SuccessfulltransactionComponent } from './components/successfulltransaction/successfulltransaction.component';
import { EnquiryListComponent } from './components/enquiry-list/enquiry-list.component';
import { SuccessComponent } from './components/success/success.component';
import { OldEnquiriesComponent } from './components/old-enquiries/old-enquiries.component';
import { ResultComponent } from './components/result/result.component';
import { GetAnswerComponent } from './components/get-answer/get-answer.component';
import { NavComponent } from './components/nav/nav.component';
import { TakeActionComponent } from './components/take-action/take-action.component';
import { VisitorRegistrationComponent } from './components/visitor-registration/visitor-registration.component';
import { VisitorListComponent } from './components/visitor-list/visitor-list.component';
import { EnqAckComponent } from './components/enq-ack/enq-ack.component';
import { EnquiryRegistrationComponent } from './components/enquiry-registration/enquiry-registration.component';
import { EnquiryComponent } from './components/enquiry/enquiry.component';
import { EnquiryConfirmationComponent } from './components/enquiry-confirmation/enquiry-confirmation.component';
import { ListOfEnquiryComponent } from './components/list-of-enquiry/list-of-enquiry.component';




@NgModule({
  declarations: [
    EmsComponent,
    AddComponentComponent,
    GivenSurveyComponent,
    ApprovedPapersComponent,
    LauchSurveyComponent,
    AvailableSurveysComponent,
    CreateNoticeComponent,
    FailedTransactionComponent,
    FileUpdationComponent,
    CountDownComponent,
    NotificationComponent,
    AcceptSurveyComponent,
    SuccessfulltransactionComponent,
    EnquiryListComponent,
    SuccessComponent,
    OldEnquiriesComponent,
    ResultComponent,
    GetAnswerComponent,
    NavComponent,
    TakeActionComponent,
    VisitorRegistrationComponent,
    VisitorListComponent,
    EnqAckComponent,
    EnquiryRegistrationComponent,
    EnquiryComponent,
    EnquiryConfirmationComponent,
    ListOfEnquiryComponent
  ],
  imports: [
    CommonModule,
    EmsRoutingModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatCardModule,
    MatFormFieldModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatTableModule,
    MatPaginatorModule,
    MatExpansionModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatSortModule,
    MatProgressSpinnerModule,
    MatListModule,
    MatSidenavModule,
    MatToolbarModule,
    FormsModule, // Import MatSidenavModule
  ],
   exports: [EmsComponent] 
})
export class EmsModule { }
