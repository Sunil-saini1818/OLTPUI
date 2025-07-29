import { Component } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { GrievanceService } from '../../services//grievance.service';

@Component({
  selector: 'app-grievance-display',
  templateUrl: './grievance-display.component.html',
  styleUrls: ['./grievance-display.component.css']
})
export class GrievanceDisplayComponent {
departments: string[] = ['CSE', 'ECE', 'CIVIL', 'MECH','IT']; // change as needed

  grievanceForm = new FormGroup({
    department: new FormControl('')
  });

  grievances: any[] = [];
  total = 0;
  active = 0;
  closed = 0;

  constructor(private grievanceService: GrievanceService) {}

  loadData() {
    const dept = this.grievanceForm.value.department;
    if (!dept) return;

    // First API: Get list by department & active status
    this.grievanceService.getGrievanceByStatusAndDept(dept, 'active').subscribe({
      next: (res) => this.grievances = res,
      error: () => alert('Error loading grievance list')
    });

    // Second API: Get counts by department
    this.grievanceService.getGrievanceCountsByDept(dept).subscribe({
      next: (res) => {
        this.total = res.length;
        this.active = res.filter((g: any) => g.status === 'active').length;
        this.closed = res.filter((g: any) => g.status === 'closed').length;
      },
      error: () => alert('Error loading grievance counts')
    });
  }
}

