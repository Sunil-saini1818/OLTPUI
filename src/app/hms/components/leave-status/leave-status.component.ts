import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FacilityManagerService } from '../../services/facility-manager.service';
import { HostelStudentLeave } from '../../models/hostel-student-leave';

// interface LeaveRequest {
//   leaveId: number;
//   hostelRegistrationId: number;
//   reason: string;
//   status: string;
//   selected?: boolean;
// }

@Component({
  selector: 'app-leave-status',
  templateUrl: './leave-status.component.html',
  styleUrls: ['./leave-status.component.css']
})
export class LeaveStatusComponent implements OnInit {
  leaveList: HostelStudentLeave[] = [];
  displayedColumns: string[] = ['leaveId', 'hostelRegistrationId', 'reason', 'status', 'documents', 'select'];

  constructor(
    private facilityManagerService: FacilityManagerService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadLeaveList();
  }

loadLeaveList(): void {
  this.facilityManagerService.getHostelStudentLeaveByStatus('PENDING').subscribe(
      (data: HostelStudentLeave[]) => {
        this.leaveList = data || [];
        console.log('✅ Leave list loaded successfully', this.leaveList);
      },
      (error) => {
        console.error('❌ Failed to load leave list:', error);
        this.leaveList = [];
      }
    );
}

  onAccept(): void {
    const selected = this.leaveList.filter(req => req.selected);
    if (selected.length === 0) {
      this.snackBar.open('⚠️ Please select at least one request', 'Close', { duration: 3000 });
      return;
    }

    // Set status before sending
    selected.forEach(req => req.status = 'APPROVED');

    this.facilityManagerService.approveStatus(selected).subscribe({
      next: () => {
        this.snackBar.open('✅ Accepted selected requests', 'Close', { duration: 3000 });
        this.loadLeaveList();
      },
      error: () => {
        this.snackBar.open('❌ Failed to accept requests', 'Close', { duration: 3000 });
      }
    });
  }

  onReject(): void {
    const selected = this.leaveList.filter(req => req.selected);
    if (selected.length === 0) {
      this.snackBar.open('⚠️ Please select at least one request', 'Close', { duration: 3000 });
      return;
    }

    selected.forEach(req => req.status = 'REJECTED');

    this.facilityManagerService.approveStatus(selected).subscribe({
      next: () => {
        this.snackBar.open('🚫 Rejected selected requests', 'Close', { duration: 3000 });
        this.loadLeaveList();
      },
      error: () => {
        this.snackBar.open('❌ Failed to reject requests', 'Close', { duration: 3000 });
      }
    });
  }
}
