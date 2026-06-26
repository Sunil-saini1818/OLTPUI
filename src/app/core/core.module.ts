import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CoreRoutingModule } from './core-routing.module';
import { CoreComponent } from './core.component';
import { CreateAreaComponent } from './components/create-area/create-area.component';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { CreatebuiltupareaComponent } from './components/createbuiltuparea/createbuiltuparea.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { CreateblockComponent } from './components/createblock/createblock.component';
import { MatSelectModule } from '@angular/material/select';
import { HttpClientModule } from '@angular/common/http';
import { RoomtypeComponent } from './components/roomtype/roomtype.component';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTabsModule } from '@angular/material/tabs';
import { UniversityRequestComponent } from './components/university-request/university-request.component';
import { CreateUniIdComponent } from './components/create-uni-id/create-uni-id.component';
import { RouterModule } from '@angular/router';
import { CollegeRequestComponent } from './components/college-request/college-request.component';
import { CreateCollegeIdComponent } from './components/create-college-id/create-college-id.component';
import { ViewMasterPlanComponent } from './components/view-master-plan/view-master-plan.component';
import { ChangepasswordComponent } from './components/changepassword/changepassword.component';
import { EditprofileComponent } from './components/editprofile/editprofile.component';
import { TimetableGenerationComponent } from './components/timetable-generation/timetable-generation.component';
import { TimetableXGeneratorComponent } from './components/timetable-xgenerator/timetable-xgenerator.component';
import { RemoveTimetableComponent } from './components/remove-timetable/remove-timetable.component';
import { UpdateTimetableComponent } from './components/update-timetable/update-timetable.component';
import { UpdateSubjectAttendanceComponent } from './components/update-subject-attendance/update-subject-attendance.component';
import { StudentProvisionalRegistrationComponent } from './components/student-provisional-registration/student-provisional-registration.component';
import { SuccessComponent } from './components/success/success.component';
import { StudentUploadComponent } from './components/student-upload/student-upload.component';
import { ShowStudentsComponent } from './components/show-students/show-students.component';
import { StudentListFormatComponent } from './components/student-list-format/student-list-format.component';
import { BatchListComponent } from './components/batch-list/batch-list.component';
import { SendStudentListComponent } from './components/send-student-list/send-student-list.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';



@NgModule({
  declarations: [
    CoreComponent,
    CreateAreaComponent,
    CreatebuiltupareaComponent,
    CreateblockComponent,
    RoomtypeComponent,
    UniversityRequestComponent,
    CreateUniIdComponent,
    CollegeRequestComponent,
    CreateCollegeIdComponent,
    ViewMasterPlanComponent,
    ChangepasswordComponent,
    EditprofileComponent,
    TimetableGenerationComponent,
    TimetableXGeneratorComponent,
    RemoveTimetableComponent,
    UpdateTimetableComponent,
    UpdateSubjectAttendanceComponent,
    StudentProvisionalRegistrationComponent,
    SuccessComponent,
    StudentUploadComponent,
    ShowStudentsComponent,
    StudentListFormatComponent,
    BatchListComponent,
    SendStudentListComponent,

  ],
  imports: [
    CommonModule,
    CoreRoutingModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    HttpClientModule,
    MatIconModule,
    MatSelectModule ,
    MatDatepickerModule ,
    MatNativeDateModule,
    MatTabsModule,
    MatTableModule,
    RouterModule,
    FormsModule,
    MatDividerModule,
  MatProgressBarModule

  ]
})
export class CoreModule { }
