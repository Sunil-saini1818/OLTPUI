import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HrmsComponent } from './hrms.component';
import {EmployeeCvComponent} from './components/employee-cv/employee-cv.component';
import { AddEmployeeComponent } from './components/add-employee/add-employee.component';
import { FacultyAttendanceComponent } from './components/faculty-attendance/faculty-attendance.component';
import {  FacultyAttendanceDateComponent } from './components/faculty-attendance-bydate/faculty-attendance-bydate.component';
import { UploadAttendanceComponent } from './components/upload-attendance/upload-attendance.component';
import { DepartmentAddComponent } from './components/department-add/department-add.component';
import { EmployeeGroupAddComponent } from './components/employee-group-add/employee-group-add.component';

const routes: Routes = [
  {
    path: '',
    component: HrmsComponent, 
    children: [
      { path: '', component: EmployeeGroupAddComponent },
      { path: 'employeecv', component: EmployeeCvComponent },
      { path: 'faculty/attendance', component: FacultyAttendanceComponent },
      { path: 'faculty/attendance/datewise', component:  FacultyAttendanceDateComponent },
      { path: 'faculty/attendance/upload', component:  UploadAttendanceComponent },
      { path: 'employee/add', component:  AddEmployeeComponent },
      { path: 'department/add', component: DepartmentAddComponent },
      { path: 'employee/group/add', component: EmployeeGroupAddComponent }
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HrmsRoutingModule { }
