import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AmsComponent } from './ams.component';
import { FacultyLoadComponent } from './components/faculty-load/faculty-load.component';
import { CalendarComponent } from './components/calendar/calendar.component';
import { ViewBranchComponent } from './components/view-branch/view-branch.component';

const routes: Routes = [{ path: '', component: AmsComponent },

  { path: 'facultyload', component: FacultyLoadComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: 'viewbranch', component: ViewBranchComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AmsRoutingModule { }
