import { Component } from '@angular/core';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-editprofile',
  templateUrl: './editprofile.component.html',
  styleUrls: ['./editprofile.component.css']
})
export class EditprofileComponent {
  editProfileForm!: FormGroup;
  message: string | null = null;

  educationData = [
  { qualification: '10th', year: '2015', board: 'CBSE', percentage: 88 },
  { qualification: '12th', year: '2017', board: 'CBSE', percentage: 91 },
  { qualification: 'B.Tech', year: '2021', board: 'University', percentage: 85 }
];

displayedColumns: string[] = ['qualification', 'year', 'board', 'percentage'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.editProfileForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      phoneNo: ['', [Validators.required, Validators.pattern("^[0-9]{10,13}$")]],
      dob: [null, Validators.required],
      gender: ['', Validators.required],
      father: ['', Validators.maxLength(30)],
      mother: ['', Validators.maxLength(30)],
      addressP: ['', Validators.maxLength(200)],
      addressC: ['', Validators.maxLength(200)],
      securityQuestion: ['', Validators.required],
      answer: ['', [Validators.required, Validators.maxLength(20)]]
    });
  }

  onSubmitBasics() {
    if (this.editProfileForm.get('email')?.invalid || this.editProfileForm.get('phoneNo')?.invalid) {
      this.message = 'Please correct errors in Basics section.';
      return;
    }
    this.message = 'Basics updated successfully!';
  }

  onSubmitPersonals() {
    if (this.editProfileForm.get('gender')?.invalid || this.editProfileForm.get('answer')?.invalid) {
      this.message = 'Please correct errors in Personal Details.';
      return;
    }
    this.message = 'Personal details updated successfully!';
  }

  onSaveProfile() {
    if (this.editProfileForm.invalid) {
      this.message = 'Please fix all form errors before saving.';
      return;
    }
    this.message = 'Profile saved successfully!';
    // Optionally: send `this.editProfileForm.value` to backend service
  }
}

