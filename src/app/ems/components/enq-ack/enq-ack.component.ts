import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-enq-ack',
  templateUrl: './enq-ack.component.html',
  styleUrls: ['./enq-ack.component.css']
})
export class EnqAckComponent implements OnInit {

  reg = {
    heading4: 'Old Enquiries Acknowledgement',
    College: 'College',
    Department: 'Department'
  };

  collegename: string[] = [];
  departmentname: string[] = [];

  selectedCollege = '';
  selectedDepartment = '';

  ngOnInit(): void {
    this.getCollegeNames();
  }

  getCollegeNames() {
    this.collegename = ['College A', 'College B', 'College C'];
  }

  onCollegeChange(event: Event) {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.selectedCollege = selectedValue;

    this.departmentname = ['Dept X', 'Dept Y', 'Dept Z'];
  }

  onSubmit() {
    console.log('Selected College:', this.selectedCollege);
    console.log('Selected Department:', this.selectedDepartment);
  }
}
