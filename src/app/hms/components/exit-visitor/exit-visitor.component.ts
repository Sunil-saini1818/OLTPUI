import { Component } from '@angular/core';
import { VisitorTableService } from 'src/app/hms/services/visitor-table.service'; // Adjust the path as needed
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-exit-visitor',
  templateUrl: './exit-visitor.component.html',
  styleUrls: ['./exit-visitor.component.css']
})
export class ExitVisitorComponent {
  visitorId: string = '';
  message: string = '';

  constructor(
    private visitorService: VisitorTableService,
    private snackBar: MatSnackBar
  ) {}

  onExit(): void {
    if (!this.visitorId.trim()) {
      this.message = 'Visitor ID is required.';
      return;
    }

    this.visitorService.exitVisitor(this.visitorId).subscribe({
      next: (res) => {
        this.message = res;
        this.snackBar.open('✅ Visitor exited successfully', 'Close', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
      },
      error: (err) => {
        this.message = '❌ Exit failed: ' + (err?.error || 'Unknown error');
        this.snackBar.open(this.message, 'Close', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }
}
