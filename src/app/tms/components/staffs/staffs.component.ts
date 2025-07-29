import { Component } from '@angular/core';
import { StaffsService } from '../../services/staffs.service';

@Component({
  selector: 'app-staffs',
  templateUrl: './staffs.component.html',
  styleUrls: ['./staffs.component.css']
})
export class StaffsComponent {
  collegeId: string = '';
  staffs: any[] = [];
  errorMessage: string = '';

  constructor(private staffsService: StaffsService) {}

  fetchStaffs(): void {
    if (!this.collegeId.trim()) {
      this.errorMessage = 'Please enter College ID';
      return;
    }

    this.staffsService.getStaffsByCollegeId(this.collegeId).subscribe({
      next: (data) => {
        this.staffs = data;
        this.errorMessage = '';
      },
      error: (err) => {
        this.staffs = [];
        this.errorMessage = 'Error fetching data from the server';
        console.error(err);
      }
    });
  }

  getLicenseImage(base64Data: string): string {
    return `data:image/jpeg;base64,${base64Data}`;
  }
}