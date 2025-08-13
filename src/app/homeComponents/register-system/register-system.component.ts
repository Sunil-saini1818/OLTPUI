import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register-system',
  templateUrl: './register-system.component.html',
  styleUrls: ['./register-system.component.css']
})
export class RegisterSystemComponent {
    selectedForm: 'university' | 'college' = 'university';
  universityForm: FormGroup;
  collegeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.universityForm = this.fb.group({
      universityName: ['', Validators.required],
      location: ['', Validators.required]
    });

    this.collegeForm = this.fb.group({
      collegeName: ['', Validators.required],
      affiliatedUniversity: ['', Validators.required]
    });
  }

  submitUniversityForm() {
    if (this.universityForm.valid) {
      console.log('University Form Submitted:', this.universityForm.value);
    }
  }

  submitCollegeForm() {
    if (this.collegeForm.valid) {
      console.log('College Form Submitted:', this.collegeForm.value);
    }
  }
}
