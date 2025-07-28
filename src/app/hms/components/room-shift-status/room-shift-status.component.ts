import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FacilityManagerService } from '../../services/facility-manager.service';
import { HostelRoomShift } from '../../models/hostel-room-shift';

@Component({
  selector: 'app-room-shift-status',
  templateUrl: './room-shift-status.component.html',
  styleUrls: ['./room-shift-status.component.css']
})
export class RoomShiftStatusComponent implements OnInit {
  roomShiftList: HostelRoomShift[] = [];
  displayedColumns: string[] = [
    'stuId',
    'hostelRegId',
    'reason',
    'status',
    'roomNo',
    'newRoom',
    'select'
  ];

  constructor(
    private facilityManagerService: FacilityManagerService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadRoomShifts();
  }

  loadRoomShifts(): void {
    this.facilityManagerService.getHostelRoomShiftByStatus('PENDING').subscribe({
      next: (data: HostelRoomShift[]) => (this.roomShiftList = data),
      error: () => console.error('Failed to fetch room shift requests')
    });
  }

  onApprove(): void {
    const selected = this.roomShiftList.filter(r => r.selected);
    if (selected.length === 0) {
      this.snackBar.open('⚠️ Please select at least one request', 'Close', { duration: 3000 });
      return;
    }

    selected.forEach(req => req.status = 'APPROVED');

    this.facilityManagerService.approvedRoomShifts(selected).subscribe({
      next: () => {
        this.snackBar.open('✅ Approved selected requests', 'Close', { duration: 3000 });
        this.loadRoomShifts();
      },
      error: () => {
        this.snackBar.open('❌ Failed to approve requests', 'Close', { duration: 3000 });
      }
    });
  }

  onReject(): void {
    const selected = this.roomShiftList.filter(r => r.selected);
    if (selected.length === 0) {
      this.snackBar.open('⚠️ Please select at least one request', 'Close', { duration: 3000 });
      return;
    }

    selected.forEach(req => req.status = 'REJECTED');

    this.facilityManagerService.approvedRoomShifts(selected).subscribe({
      next: () => {
        this.snackBar.open('🚫 Rejected selected requests', 'Close', { duration: 3000 });
        this.loadRoomShifts();
      },
      error: () => {
        this.snackBar.open('❌ Failed to reject requests', 'Close', { duration: 3000 });
      }
    });
  }
}
