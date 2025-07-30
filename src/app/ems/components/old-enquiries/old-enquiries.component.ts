import { Component } from '@angular/core';

@Component({
  selector: 'app-old-enquiries',
  templateUrl: './old-enquiries.component.html',
  styleUrls: ['./old-enquiries.component.css']
})

export class OldEnquiriesComponent {
  selectedCollege: string | null = null;
  selectedDepartment: string | null = null;

  colleges = [
    { value: 'college1', viewValue: 'College 1' },
    { value: 'college2', viewValue: 'College 2' },
    { value: 'college3', viewValue: 'College 3' }
  ];

  departments = [
    { value: 'dept1', viewValue: 'Department 1' },
    { value: 'dept2', viewValue: 'Department 2' },
    { value: 'dept3', viewValue: 'Department 3' }
  ];
}
