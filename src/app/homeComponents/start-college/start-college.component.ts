import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { StartCollegeService } from 'src/app/homeServices/start-college.service';

@Component({
  selector: 'app-start-college',
  templateUrl: './start-college.component.html',
  styleUrls: ['./start-college.component.css']
})
export class StartCollegeComponent {
  constructor(
    private startCollegeService: StartCollegeService,
    private snackBar: MatSnackBar,
    private router:Router,
  ) {}

  startMyDay(): void {
  console.log('Inside startMyDay');

  const sessionString = localStorage.getItem('userSession');

  if (!sessionString) {
    this.snackBar.open('User session not found.', 'Close', { duration: 3000 });
    return;
  }

  let collegeId: string | null = null;

  try {
    const session = JSON.parse(sessionString);
    collegeId = session?.cuid?.collegeId;

    if (!collegeId) {
      this.snackBar.open('College ID not found in session.', 'Close', { duration: 3000 });
      return;
    }
  } catch (e) {
    console.error('Failed to parse session:', e);
    this.snackBar.open('Invalid session data.', 'Close', { duration: 3000 });
    return;
  }

  // Call backend service
  this.startCollegeService.startCollege(collegeId).subscribe({
    next: () => {
      this.snackBar.open('College day started successfully!', 'Close', { duration: 3000 });
      setTimeout(() => {
          this.router.navigate(['/login']);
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