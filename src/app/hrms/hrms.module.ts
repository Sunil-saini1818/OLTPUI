import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HrmsRoutingModule } from './hrms-routing.module';
import { HrmsComponent } from './hrms.component';
import { EmployeeCvComponent } from './components/employee-cv/employee-cv.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AppNavbarComponent } from './components/app-navbar/app-navbar.component';
import { AddEmployeeComponent } from './components/add-employee/add-employee.component';
import { FacultyAttendanceComponent } from './components/faculty-attendance/faculty-attendance.component';
import { FacultyAttendanceDateComponent } from './components/faculty-attendance-bydate/faculty-attendance-bydate.component';
import { UploadAttendanceComponent } from './components/upload-attendance/upload-attendance.component';
import { DepartmentAddComponent } from './components/department-add/department-add.component';
import { EmployeeGroupAddComponent } from './components/employee-group-add/employee-group-add.component';
import { AddPostComponent } from './components/add-post/add-post.component';


@NgModule({
  declarations: [
    HrmsComponent,
    EmployeeCvComponent,
    AppNavbarComponent,
    AddEmployeeComponent,
    FacultyAttendanceComponent,
    FacultyAttendanceDateComponent,
    UploadAttendanceComponent,
    DepartmentAddComponent,
    EmployeeGroupAddComponent,
    AddPostComponent 
  ],
  imports: [
    CommonModule,
    HrmsRoutingModule,
    ReactiveFormsModule 
  ]
})
export class HrmsModule { }
