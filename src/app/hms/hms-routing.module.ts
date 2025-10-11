import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VisitorTableComponent } from './components/visitor-table/visitor-table.component';
import { SubmitVisitorComponent } from './components/submit-visitor/submit-visitor.component';
import { HmsAdminNavBarComponent } from './components/hmsadmin-nav-bar/hmsadmin-nav-bar.component';
import { ExitVisitorComponent } from './components/exit-visitor/exit-visitor.component';
import { RequestNewHostelComponent } from './components/request-new-hostel/request-new-hostel.component';
import { ViewHostelListComponent } from './components/view-hostel-list/view-hostel-list.component';
import { ViewHostelDetailsComponent } from './components/view-hostel-details/view-hostel-details.component';
import { AddEventComponent } from './components/add-event/add-event.component';
import { ViewEventListComponent } from './components/view-event-list/view-event-list.component';
import { ViewWinnerListComponent } from './components/view-winner-list/view-winner-list.component';
import { UpdateEventComponent } from './components/update-event/update-event.component';
import { LeaveStatusComponent } from './components/leave-status/leave-status.component';
import { RoomShiftStatusComponent } from './components/room-shift-status/room-shift-status.component';
import { CreateFloorInfoComponent } from './components/create-floor-info/create-floor-info.component';
import { ViewRoomRequestsComponent } from './components/view-room-requests/view-room-requests.component';
import { ApproveRoomRequestComponent } from './components/approve-room-request/approve-room-request.component';
import { ViewHostelRequestComponent } from './components/view-hostel-request/view-hostel-request.component';
import { ApproveHostelRequestComponent } from './components/approve-hostel-request/approve-hostel-request.component';
import { CreateMasterListComponent } from './components/create-master-list/create-master-list.component';
import { HostelListComponent } from './components/hostel-list/hostel-list.component';
import { HostelDetailsComponent } from './components/hostel-details/hostel-details.component';

const routes: Routes = [
  // {
  //   path: '',
  //   component: HmsAdminNavBarComponent,
  //   children: [
  //     { path: 'visitor-entry', component: SubmitVisitorComponent },
  //     { path: 'visitor-list', component: VisitorTableComponent },
  //     { path: 'visitor-exit', component: ExitVisitorComponent },
  //     { path: 'new-hostel', component: RequestNewHostelComponent },
  //     { path: 'hostel-list', component: ViewHostelListComponent},
  //     { path: 'hostel-list/view-hostel/:id', component: ViewHostelDetailsComponent},
  //     // {
  //     //   path: 'hostel-list',
  //     //   component: ViewHostelListComponent,
  //     //   children: [
  //     //     { path: 'view-hostel/:id', component: ViewHostelDetailsComponent }
  //     //   ]
  //     // },
  //     { path: 'create-floor', component: CreateFloorInfoComponent },
  //     { path: 'organize-event', component: AddEventComponent },
  //     { path: 'event-list', component: ViewEventListComponent },
  //     { path: 'event-list/update-event/:id', component: UpdateEventComponent},
  //     { path: 'winner-list', component: ViewWinnerListComponent },
  //     { path: 'leave-approval', component: LeaveStatusComponent},
  //     { path: 'room-shift-approval', component: RoomShiftStatusComponent},
  //     { path: 'room-requests', component: ViewRoomRequestsComponent },
  //     { path: 'room-requests/approve-room-requests/:reqId', component: ApproveRoomRequestComponent }
  //   ]
  // },
  { path: 'visitor-entry', component: SubmitVisitorComponent },
      { path: 'visitor-list', component: VisitorTableComponent },
      { path: 'visitor-exit', component: ExitVisitorComponent },
      { path: 'new-hostel', component: RequestNewHostelComponent },
      { path: 'hostel-list', component: ViewHostelListComponent},
      { path: 'hostel-list/view-hostel/:id', component: ViewHostelDetailsComponent},
      // {
      //   path: 'hostel-list',
      //   component: ViewHostelListComponent,
      //   children: [
      //     { path: 'view-hostel/:id', component: ViewHostelDetailsComponent }
      //   ]
      // },
      { path: 'create-floor', component: CreateFloorInfoComponent },
      { path: 'organize-event', component: AddEventComponent },
      { path: 'event-list', component: ViewEventListComponent },
      { path: 'event-list/update-event/:id', component: UpdateEventComponent},
      { path: 'winner-list', component: ViewWinnerListComponent },
      { path: 'leave-approval', component: LeaveStatusComponent},
      { path: 'room-shift-approval', component: RoomShiftStatusComponent},
      { path: 'room-requests', component: ViewRoomRequestsComponent },
      { path: 'room-requests/approve-room-requests/:reqId', component: ApproveRoomRequestComponent },
  { path: 'view-hostel-request', component: ViewHostelRequestComponent },
  { path: 'approve-hostel-request', component: ApproveHostelRequestComponent },
  { path: 'create-master-list', component: CreateMasterListComponent },
  { path: 'hostel-lists', component: HostelListComponent },
  { path: 'hostel-details', component: HostelDetailsComponent },

];




@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HmsRoutingModule { }
