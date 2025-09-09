import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HmsRoutingModule } from './hms-routing.module';
import { HmsComponent } from './hms.component';
import { VisitorTableComponent } from './components/visitor-table/visitor-table.component';
import { MatTableModule } from '@angular/material/table';
import { HttpClientModule } from '@angular/common/http';
import { SubmitVisitorComponent } from './components/submit-visitor/submit-visitor.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HmsAdminNavBarComponent } from './components/hmsadmin-nav-bar/hmsadmin-nav-bar.component';
import { ExitVisitorComponent } from './components/exit-visitor/exit-visitor.component';
import { MatCardModule } from "@angular/material/card";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatOptgroup, MatOptionModule } from '@angular/material/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RequestNewHostelComponent } from './components/request-new-hostel/request-new-hostel.component';
import { MatExpansionModule } from '@angular/material/expansion';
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
import { MatGridList, MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { ViewHostelRequestComponent } from './components/view-hostel-request/view-hostel-request.component';
import { ApproveHostelRequestComponent } from './components/approve-hostel-request/approve-hostel-request.component';
import { CreateMasterListComponent } from './components/create-master-list/create-master-list.component';
import { HostelListComponent } from './components/hostel-list/hostel-list.component';
import { HostelDetailsComponent } from './components/hostel-details/hostel-details.component';

@NgModule({
  declarations: [
    HmsComponent,
    VisitorTableComponent,
   SubmitVisitorComponent,
   HmsAdminNavBarComponent,
   ExitVisitorComponent,
   RequestNewHostelComponent,
   ViewHostelListComponent,
   ViewHostelListComponent,
   ViewHostelDetailsComponent,
   AddEventComponent,
   ViewEventListComponent,
   ViewWinnerListComponent,
   UpdateEventComponent,
   LeaveStatusComponent,
   RoomShiftStatusComponent,
   CreateFloorInfoComponent,
   ViewRoomRequestsComponent,
   ApproveRoomRequestComponent,
   ViewHostelRequestComponent,
   ApproveHostelRequestComponent,
   CreateMasterListComponent,
   HostelListComponent,
   HostelDetailsComponent,
  ],
  imports: [
    CommonModule,
    HmsRoutingModule,
    MatTableModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatButtonModule,
    MatToolbarModule,
    MatInputModule,
    MatIconModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatOptionModule,
    MatSelectModule,
    MatExpansionModule,
    MatCheckboxModule,
    MatGridListModule,
    MatDividerModule
]
})
export class HmsModule { }
