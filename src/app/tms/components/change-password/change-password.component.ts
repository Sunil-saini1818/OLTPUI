import { Component } from '@angular/core';
import { ChangePasswordService } from '../../services/Changepassword/change-passowrd.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent {
  loginId: string = '';
  outcome: string = '';
  loading: boolean = false;

  constructor(private changePasswordService: ChangePasswordService) {}

  fetchPassword() {
    if (!this.loginId.trim()) {
      this.outcome = 'Please enter your login ID.';
      return;
    }

    this.loading = true;
    this.outcome = '';

    this.changePasswordService.getPassword(this.loginId.trim()).subscribe({
      next: (password) => {
        this.outcome = `Password fetched from server: ${password}`;
        this.loading = false;
      },
      error: (error) => {
        this.outcome = `Error fetching password: ${error.message || error.statusText}`;
        this.loading = false;
      },
    });
  }
}
