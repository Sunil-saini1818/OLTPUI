import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-college-hr',
  templateUrl: './create-college-hr.component.html',
  styleUrls: ['./create-college-hr.component.css']
})
export class CreateCollegeHRComponent implements OnInit{
 hrForm: FormGroup;
  isLoading = false;
  passwordStrengthMessage = '';
  passwordStrengthClass = '';

  constructor(private fb: FormBuilder) {
    this.hrForm = this.fb.group({
      userId: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.mustMatch('password', 'confirmPassword') });
  }

  ngOnInit(): void {
    this.hrForm.get('password')?.valueChanges.subscribe(value => {
      this.updatePasswordStrength(value);
    });
  }

  mustMatch(controlName: string, matchingControlName: string) {
    return (formGroup: FormGroup) => {
      const control = formGroup.controls[controlName];
      const matchingControl = formGroup.controls[matchingControlName];

      if (matchingControl.errors && !matchingControl.errors['mustMatch']) {
        return;
      }

      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ mustMatch: true });
      } else {
        matchingControl.setErrors(null);
      }
    };
  }

  updatePasswordStrength(password: string): void {
    if (!password) {
      this.passwordStrengthMessage = '';
      this.passwordStrengthClass = '';
      return;
    }

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < 8) {
      this.passwordStrengthMessage = 'Weak: Password too short';
      this.passwordStrengthClass = 'password-weak';
    } else if (hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChars) {
      this.passwordStrengthMessage = 'Strong';
      this.passwordStrengthClass = 'password-strong';
    } else {
      this.passwordStrengthMessage = 'Medium: Add more character types';
      this.passwordStrengthClass = 'password-medium';
    }
  }

  onSubmit(): void {
    if (!this.hrForm.valid || this.isLoading) {
      return; // Prevent submission if form is invalid or loading
    }

    this.isLoading = true;
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', this.hrForm.value);
      this.isLoading = false;
    }, 1000);
  }
}
