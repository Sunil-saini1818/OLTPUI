import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../services/event-service.service';
import { HostelEventList } from '../../models/hostel-event-list';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-update-event',
  templateUrl: './update-event.component.html',
  styleUrls: ['./update-event.component.css']
})
export class UpdateEventComponent implements OnInit {
  eventForm: FormGroup;
  event: HostelEventList | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private snackBar: MatSnackBar
  ) {
    this.eventForm = this.fb.group({
      endDate: [null],
      winnerName: [''],
      collegeName: [''],
      prize: [''],
      status:['Completed']
    });
  }

  ngOnInit(): void {
    const eventId = this.route.snapshot.paramMap.get('id');
    if (eventId) {
      this.eventService.findEventById(+eventId).subscribe({
        next: (data: HostelEventList) => {
          this.event = data;
          this.eventForm.patchValue({
            endDate: data.endDate ? new Date(data.endDate) : null,
            winnerName: data.winnerName || '',
            collegeName: data.collegeName || '',
            prize: data.prize || ''
          });
        },
        error: (err) => {
          console.error('❌ Failed to load event:', err);
        }
      });
    }
  }

  private formatDate(date: any): string | null {
    if (!date || isNaN(new Date(date).getTime())) {
      return null;
    }
    return new Date(date).toISOString().split('T')[0];
  }

  onUpdate(): void {
  if (this.event && this.eventForm.valid) {
    const updatedEvent: HostelEventList = {
      ...this.event,
      ...this.eventForm.value,
      endDate: this.formatDate(this.eventForm.value.endDate),
      hostelId: {
        hostelId: this.event.hostelId?.hostelId ?? 0
      }
    };

    this.eventService.updateEvent(updatedEvent).subscribe({
      next: () => {
        this.snackBar.open('✅ Event updated successfully', 'Close', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
        this.router.navigate(['/events']);
      },
      error: (err) => {
        console.error('❌ Failed to update event:', err);
        this.snackBar.open('❌ Failed to update event', 'Close', {
          duration: 3000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }
}

onCancel(): void {
  if (this.event) {
    this.eventService.cancelEvent(this.event).subscribe({
      next: (response) => {
        this.snackBar.open(response.body || '🚫 Event cancelled successfully', 'Close', { duration: 3000 });
        this.router.navigate(['/events']);
      },
      error: (err) => {
        console.error('❌ Failed to cancel event:', err);
        this.snackBar.open('❌ Failed to cancel event', 'Close', { duration: 3000 });
      }
    });
  }
}

}