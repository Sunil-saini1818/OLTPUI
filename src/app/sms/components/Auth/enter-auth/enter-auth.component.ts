import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EnterAuthService } from 'src/app/sms/services/auth/enter-auth.service';

@Component({
  selector: 'app-enter-auth',
  templateUrl: './enter-auth.component.html',
  styleUrls: ['./enter-auth.component.css']
})
export class EnterAuthComponent implements OnInit {
  authForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: EnterAuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.authForm = this.fb.group({
      category: ['', Validators.required],
      id: ['', Validators.required],
      choice: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.authForm.invalid) {
      this.snackBar.open('Please fill all required fields.', 'Close', { duration: 3000 });
      return;
    }

    const { category, id, choice } = this.authForm.value;

    this.authService.enterAuth(category, id, choice).subscribe({
      next: (response) => {
        this.snackBar.open(response, 'Close', { duration: 3000 });
      },
      error: (err) => {
        console.error('Error submitting auth:', err);
        this.snackBar.open('Error submitting entry', 'Close', { duration: 3000 });
      }
    });
  }
}
