import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmsComponent } from './ems.component';
import { AddComponentComponent } from './components/add-component/add-component.component';
import { ApprovedPapersComponent } from './components/approved-paper/approved-paper.component';
import { LauchSurveyComponent } from './components/lauch-survey/lauch-survey.component';
import { FailedTransactionComponent } from './components/failed-transaction/failed-transaction.component';
import { AvailableSurveysComponent } from './components/available-surveys/available-surveys.component';
import { SuccessfulltransactionComponent } from './components/successfulltransaction/successfulltransaction.component';
import { CreateNoticeComponent } from './components/create-notice/create-notice.component';
import { FileUpdationComponent } from './components/file-updation/file-updation.component';
import { GivenSurveyComponent } from './components/given-survey/given-survey.component';
import { NotificationComponent } from './components/notification/notification.component';
import { AcceptSurveyComponent } from './components/accept-survey/accept-survey.component';
import { OldEnquiriesComponent } from './components/old-enquiries/old-enquiries.component';
import { GetAnswerComponent } from './components/get-answer/get-answer.component';
import { ResultComponent } from './components/result/result.component';
import { EnquiryRegistrationComponent } from './components/enquiry-registration/enquiry-registration.component';

// const routes: Routes = [
//   { path: '', component: EmsComponent },   // default inside EMS
//   { path: 'add-component', component: AddComponentComponent },
//   { path: 'add-approved-paper', component: ApprovedPapersComponent },
//   { path: 'app-lauch-survey', component: LauchSurveyComponent },
//    { path: 'app-failed-transaction', component: FailedTransactionComponent },
//    { path: 'available-surveys', component: AvailableSurveysComponent,outlet: 'popup' },

//   // other EMS child routes here
// ];

const routes: Routes = [
  {
    path: '',
    component: EmsComponent,
    children: [
      { path: 'add-component', component: AddComponentComponent },
      { path: 'add-approved-paper', component: ApprovedPapersComponent },
      { path: 'app-lauch-survey', component: LauchSurveyComponent },
      { path: 'app-failed-transaction', component: FailedTransactionComponent },
      {path:'app-successfullTransaction',component: SuccessfulltransactionComponent},
      { path: 'available-surveys', component: AvailableSurveysComponent },
        { path: 'create-notice', component: CreateNoticeComponent },
         { path: 'file-updation', component: FileUpdationComponent },
          { path: 'given-survey', component: GivenSurveyComponent },
          { path: 'notification', component: NotificationComponent},
             { path: 'accept-survey', component:AcceptSurveyComponent},
             {
        path: 'view-enquiries',
        component: OldEnquiriesComponent
      },
      {
        path: 'enquiry-answer',
        component: GetAnswerComponent
      },
      {
        path: 'enquiry-answer/result',
        component: ResultComponent
      },
      { path: 'enquiry-registration', component: EnquiryRegistrationComponent },
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmsRoutingModule { }
