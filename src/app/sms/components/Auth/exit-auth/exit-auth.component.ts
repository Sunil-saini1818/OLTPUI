import { Component } from '@angular/core';
import { ExitAuthService } from 'src/app/sms/services/auth/exit-auth.service';


@Component({
  selector: 'app-exit-auth',
  templateUrl: './exit-auth.component.html',
  styleUrls: ['./exit-auth.component.css']
})
export class ExitAuthComponent {
  id: string = '';
  category: string = 'Student'; 
  message: string = '';

  constructor(private exitAuthService: ExitAuthService) {}

  onSubmit(): void {
    if (!this.id.trim()) {
      this.message = 'ID is required.';
      return;
    }

    this.exitAuthService.exitAuth(this.id, this.category).subscribe({
      next: (res) => {
        this.message = res;
      },
      error: (err) => {
        console.error('Error occurred:', err);
        this.message = 'An error occurred while processing your request.';
      }
    });
  }
}
