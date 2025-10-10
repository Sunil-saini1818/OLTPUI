import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoreComponent } from './core.component';
import { CreateAreaComponent } from './components/create-area/create-area.component';
import { CreatebuiltupareaComponent } from './components/createbuiltuparea/createbuiltuparea.component';
import { CreateblockComponent } from './components/createblock/createblock.component';
import { RoomtypeComponent } from './components/roomtype/roomtype.component';
import { UniversityRequestComponent } from './components/university-request/university-request.component';
import { CreateUniIdComponent } from './components/create-uni-id/create-uni-id.component';
import { CollegeRequestComponent } from './components/college-request/college-request.component';
import { CreateCollegeIdComponent } from './components/create-college-id/create-college-id.component';
import { ViewMasterPlanComponent } from './components/view-master-plan/view-master-plan.component';
import { EditprofileComponent } from './components/editprofile/editprofile.component';
import { ChangepasswordComponent } from './components/changepassword/changepassword.component';
import { TimetableXGeneratorComponent } from './components/timetable-xgenerator/timetable-xgenerator.component';
import { RemoveTimetableComponent } from './components/remove-timetable/remove-timetable.component';
import { UpdateTimetableComponent } from './components/update-timetable/update-timetable.component';
import { UpdateSubjectAttendanceComponent } from './components/update-subject-attendance/update-subject-attendance.component';
import { TimetableGenerationComponent } from './components/timetable-generation/timetable-generation.component';
import { StudentProvisionalRegistrationComponent } from './components/student-provisional-registration/student-provisional-registration.component';
import { SuccessComponent } from './components/success/success.component';
import { StudentUploadComponent } from './components/student-upload/student-upload.component';
import { ShowStudentsComponent } from './components/show-students/show-students.component';
import { StudentListFormatComponent } from './components/student-list-format/student-list-format.component';
import { BatchListComponent } from './components/batch-list/batch-list.component';
import { SendStudentListComponent } from './components/send-student-list/send-student-list.component';

const routes: Routes = [{ path: '', component: CoreComponent },
  { path: 'createarea', component: CreateAreaComponent },
  { path: 'createbuiltarea', component: CreatebuiltupareaComponent },
  { path: 'createblock', component: CreateblockComponent },
  { path: 'roomtype', component: RoomtypeComponent },
  {path:'approveuniversity',component:UniversityRequestComponent},
  { path: 'create-uni-id', component: CreateUniIdComponent },
  { path: 'approvecollege', component: CollegeRequestComponent },
  { path: 'create-college-id', component: CreateCollegeIdComponent },
  { path: 'viewMasterPlan', component:ViewMasterPlanComponent },
  { path: 'editprofile' ,component:EditprofileComponent},
  { path: 'changepassword' ,component:ChangepasswordComponent},
  { path: 'timetable-generation' ,component:TimetableGenerationComponent},
  { path: 'timetable-x-generator' ,component:TimetableXGeneratorComponent},
  { path: 'remove-timetable' ,component:RemoveTimetableComponent},
  { path: 'update-timetable' ,component:UpdateTimetableComponent},
  { path: 'update-subject-attendance' ,component:UpdateSubjectAttendanceComponent},
  {path: 'student-registration' , component: StudentProvisionalRegistrationComponent},
  { path: 'success', component: SuccessComponent },
  { path: 'registration-upload', component: StudentUploadComponent },
  { path: 'show-students', component: ShowStudentsComponent },
  { path: 'student-list-format', component: StudentListFormatComponent },
  { path: 'enrollment-request', component: BatchListComponent },
  { path: 'send-student-list', component: SendStudentListComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreRoutingModule { }
