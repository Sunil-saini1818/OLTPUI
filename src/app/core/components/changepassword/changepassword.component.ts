import { Component } from '@angular/core';
import { ChangepasswordService,ChangePasswordRequest } from '../../services/changepassword.service';
import { FormBuilder, FormGroup, Validators, FormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
export class SubmitErrorStateMatcher implements ErrorStateMatcher {
  isSubmitted = false;
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    return !!(control && control.invalid && (control.touched || this.isSubmitted));
  }
}
@Component({
  selector: 'app-changepassword',
  templateUrl: './changepassword.component.html',
  styleUrls: ['./changepassword.component.css']
})
export class ChangepasswordComponent {
   changePasswordForm!: FormGroup;
  submitted = false;
  passwordMismatch = false;
  serverError: string | null = null;
   successMessage: string | null = null;

  constructor(private fb: FormBuilder, private changePasswordService: ChangepasswordService) {}

  ngOnInit() {
    this.changePasswordForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required]],
      confirmNewPassword: ['', Validators.required],
    });
  }

  onSubmit() {
    this.submitted = true;
    this.serverError = null;
    this.passwordMismatch = false;

    if (this.changePasswordForm.invalid) {
      return;
    }

    const newPassword = this.changePasswordForm.value.newPassword;
    const confirmNewPassword = this.changePasswordForm.value.confirmNewPassword;

    if (newPassword !== confirmNewPassword) {
      this.passwordMismatch = true;
      return;
    }

    const payload: ChangePasswordRequest = {
      oldPassword: this.changePasswordForm.value.oldPassword,
      newPassword: newPassword,
      confirmNewPassword: confirmNewPassword,
    };

    this.changePasswordService.changePassword(payload).subscribe({
      next: (response) => {
        console.log('Password changed successfully', response);
         this.successMessage = 'Password changed successfully!';
        // Optionally reset form or show success message here
        this.changePasswordForm.reset();
        this.submitted = false;
      },
      error: (error) => {
        console.error('Error changing password', error);
        this.serverError = error.error?.message || 'Failed to change password. Please try again.';
      },
    });
  }
}


