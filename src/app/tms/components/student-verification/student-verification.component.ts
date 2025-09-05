import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-verification',
  templateUrl: './student-verification.component.html',
  styleUrls: ['./student-verification.component.css']
})
export class StudentVerificationComponent {
  verificationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.verificationForm = this.fb.group({
      studentId: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.verificationForm.valid) {
      const studentId = this.verificationForm.get('studentId')?.value;
      console.log('Submitting studentId:', studentId);
      this.router.navigate(['homeMainConsole/tms/student-vehicle-information'], { queryParams: { studentId } });
    }
  }
}