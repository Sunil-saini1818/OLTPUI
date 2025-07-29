import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-vehicle-registration',
  templateUrl: './student-vehicle-registration.component.html',
  styleUrls: ['./student-vehicle-registration.component.css']
})
export class StudentVehicleRegistrationComponent implements OnInit {
  displayedColumns: string[] = ['memberId', 'vehicleMemberId', 'regId'];
  registrationForm!: FormGroup;

  routeList: string[] = [];
  stopList: string[] = [];
  regIdList: string[] = [];

  public errorMessage: string = '';
  public memberData: any[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      collegeId: ['', Validators.required],
      route: ['', Validators.required],
      stop: ['', Validators.required],
      regId: ['', Validators.required]
    });

    // Sample values for dropdowns
    this.routeList = ['J1', 'H1', 'Q1', 'T1'];
    this.stopList = ['S123', 'H123', 'Q123', 'T123'];
    this.regIdList = ['ABC123', 'HR26AB2345', 'HR26AB2435', 'HR26AB1234'];
  }

  onSubmit(): void {
    if (this.registrationForm.invalid) {
      this.errorMessage = 'Please fill out all fields correctly.';
      return;
    }

    this.errorMessage = '';
    console.log('Form Submitted:', this.registrationForm.value);

    // Simulated response data
    this.memberData = [
      {
        memberId: 'M001',
        vehicleMemberId: 'VM001',
        regId: this.registrationForm.value.regId
      },
      {
        memberId: 'M002',
        vehicleMemberId: 'VM002',
        regId: this.registrationForm.value.regId
      }
    ];
  }
}
