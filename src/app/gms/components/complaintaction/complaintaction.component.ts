import { Component } from '@angular/core';
import { ComplaintactionService } from '../../services/complaintaction.service';
@Component({
  selector: 'app-complaintaction',
  templateUrl: './complaintaction.component.html',
  styleUrls: ['./complaintaction.component.css']
})
export class ComplaintactionComponent {

  complaintActions: any[] = [];     // no interface used
  complaintId: string = '';
  errorMsg = '';
  loading = false;

  constructor(private complaintActionService1:ComplaintactionService) {}

  fetchActions() {
    if (!this.complaintId.trim()) {
      this.errorMsg = 'Please enter a Complaint ID.';
      return;
    }

    this.loading = true;
    this.errorMsg = '';

    this.complaintActionService1.getComplaintActionsByCid(this.complaintId).subscribe({
      next: res => {
        this.complaintActions = res;
        this.loading = false;
      },
      error: err => {
        this.errorMsg = 'Failed to fetch data.';
        this.complaintActions = [];
        this.loading = false;
        console.error(err);
      }
    });
    alert('button work')
  }
}