import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-college-hr',
  templateUrl: './create-college-hr.component.html',
  styleUrls: ['./create-college-hr.component.css']
})
export class CreateCollegeHRComponent {
  hrForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.hrForm = this.fb.group({
      userId: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.hrForm.valid) {
      console.log('HR Login Data:', this.hrForm.value);
      // Handle submission (e.g., send to server)
    } else {
      this.hrForm.markAllAsTouched(); // Show validation errors
    }
  }
}
