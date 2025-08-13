import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AmsRoutingModule } from './ams-routing.module';
import { AmsComponent } from './ams.component';
import { FacultyLoadComponent } from './components/faculty-load/faculty-load.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { CalendarComponent } from './components/calendar/calendar.component';
import { ViewBranchComponent } from './components/view-branch/view-branch.component';
import { MatPaginatorModule } from "@angular/material/paginator";
import { ViewProgramsComponent } from './components/view-programs/view-programs.component';
import { BatchesComponent } from './components/batches/batches.component';
import { SemesterDateComponent } from './components/semester-date/semester-date.component';
import { DayEndComponent } from './components/day-end/day-end.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


@NgModule({
  declarations: [
    AmsComponent,
    FacultyLoadComponent,
    CalendarComponent,
    ViewBranchComponent,
    ViewProgramsComponent,
    BatchesComponent,
    SemesterDateComponent,
    DayEndComponent
  ],
  imports: [
    CommonModule,
    AmsRoutingModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
    MatCardModule,
    MatInputModule,
    MatDividerModule,
    MatPaginatorModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule
]
})
export class AmsModule { }
