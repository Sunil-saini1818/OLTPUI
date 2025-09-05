import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/homeServices/auth/auth.service';
import { StartCollegeService } from 'src/app/homeServices/start-college.service';
  // import AuthService

@Component({
  selector: 'app-start-college',
  templateUrl: './start-college.component.html',
  styleUrls: ['./start-college.component.css']
})
export class StartCollegeComponent {
  constructor(
    private startCollegeService: StartCollegeService,
    private snackBar: MatSnackBar,
    private router: Router,
    private authService: AuthService  // inject AuthService
  ) {}

  startMyDay(): void {
    console.log('Inside startMyDay');

    // Get user session from cookie via AuthService
    const session = this.authService.getUserSession();

    if (!session) {
      this.snackBar.open('User session not found.', 'Close', { duration: 3000 });
      return;
    }

    const collegeId = session?.cuid?.collegeId;

    if (!collegeId) {
      this.snackBar.open('College ID not found in session.', 'Close', { duration: 3000 });
      return;
    }

    // Call backend service
    this.startCollegeService.startCollege(collegeId).subscribe({
      next: () => {
        this.snackBar.open('College day started successfully!', 'Close', { duration: 3000 });
        setTimeout(() => {
          this.authService.clearSession();
          this.router.navigate(['/home/login']);
        }, 2000);
      },
      error: (err) => {
        console.error('Error starting college day:', err);
        const message = err?.error?.message || err?.error || 'An error occurred';
        this.snackBar.open(`Failed to start day: ${message}`, 'Close', { duration: 4000 });
      }
    });
  }
}
