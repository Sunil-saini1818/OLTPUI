import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AmsComponent } from './ams.component';
import { FacultyLoadComponent } from './components/faculty-load/faculty-load.component';
import { CalendarComponent } from './components/calendar/calendar.component';
import { ViewBranchComponent } from './components/view-branch/view-branch.component';
import { ViewProgramsComponent } from './components/view-programs/view-programs.component';
import { BatchesComponent } from './components/batches/batches.component';
import { SemesterDateComponent } from './components/semester-date/semester-date.component';
import { DayEndComponent } from './components/day-end/day-end.component';

const routes: Routes = [{ path: '', component: AmsComponent },

  { path: 'facultyload', component: FacultyLoadComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: 'viewbranch', component: ViewBranchComponent},
  { path: 'programs', component: ViewProgramsComponent},
  { path: 'batches', component: BatchesComponent},
  { path: 'semesterdate', component: SemesterDateComponent},
  { path: 'dayend', component: DayEndComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AmsRoutingModule { }
