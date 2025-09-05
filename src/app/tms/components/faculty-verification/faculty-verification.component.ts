import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-faculty-verification',
  templateUrl: './faculty-verification.component.html',
  styleUrls: ['./faculty-verification.component.css']
})
export class FacultyVerificationComponent {
  verificationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.verificationForm = this.fb.group({
      facultyId: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.verificationForm.valid) {
      const facultyId = this.verificationForm.get('facultyId')?.value;
      console.log('Submitting facultyId:', facultyId);
      this.router.navigate(['homeMainConsole/tms/faculty-vehicle-information'], { queryParams: { empId: facultyId } });
    }
  }
}