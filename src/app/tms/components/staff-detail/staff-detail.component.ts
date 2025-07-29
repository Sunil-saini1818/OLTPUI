import { Component } from '@angular/core';
import { StaffDetailService } from '../../StaffDetail/staff-detail.service';



@Component({
  selector: 'app-staff-detail',
  templateUrl: './staff-detail.component.html',
  styleUrls: ['./staff-detail.component.css']
})
export class StaffDetailComponent {
  staffId: string = '';
  staffDetail: any;
  errorMessage: string = '';

  constructor(private staffService: StaffDetailService) {}

  getDetails(): void {
    if (this.staffId.trim()) {
    this.staffService.getStaffDetail(this.staffId).subscribe({
  next: (data: any) => {
    this.staffDetail = data;
    this.errorMessage = '';
  },
  error: (err: any) => {
    console.error(err);
    this.staffDetail = null;
    this.errorMessage = 'Staff not found or server error.';
  }
});

    } else {
      this.errorMessage = 'Please enter a valid Staff ID.';
    }
  }

   getKeys(obj: any): string[] {
    return Object.keys(obj);
}
}