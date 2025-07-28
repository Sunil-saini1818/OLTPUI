import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HostelMasterList } from '../../models/hostel-master-list';
import { HostelManagerService } from '../../services/hostel-manager.service';
import { HostelEventList } from '../../models/hostel-event-list';
import { EventService } from '../../services/event-service.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css']
})
export class AddEventComponent implements OnInit {
  eventForm!: FormGroup;
  hostels: HostelMasterList[] = [];

  constructor(
    private fb: FormBuilder,
    private hostelManagerService: HostelManagerService,
    private eventService: EventService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fetchHostelList();
  }

  private initForm(): void {
    this.eventForm = this.fb.group({
      hostelId: ['', Validators.required],
      eventName: ['', Validators.required],
      eventType: ['', Validators.required],
      startingDate: ['', Validators.required],
      endDate: [''],
      winnerName: [''],
      collegeName: [''],
      prize: [''],
      status: ['']
    });
  }

  fetchHostelList(): void {
    this.hostelManagerService.getAllHostels().subscribe({
      next: (data: HostelMasterList[]) => this.hostels = data,
      error: (err: any) => {
        console.error('❌ Failed to load hostels', err);
        this.snackBar.open('❌ Failed to load hostel list', 'Close', { duration: 3000 });
      }
    });
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      const formData = this.eventForm.value;

      const eventPayload: HostelEventList = {
        ...formData,
        hostelId: {
          hostelId: formData.hostelId
        }
      };

      this.eventService.addEvent(eventPayload).subscribe({
        next: () => {
          this.snackBar.open('✅ Event added successfully!', 'Close', {
            duration: 3000
          });
          this.eventForm.reset();
        },
        error: (err) => {
          console.error('❌ Error adding event', err);
          this.snackBar.open('❌ Failed to add event', 'Close', {
            duration: 3000
          });
        }
      });
    } else {
      this.snackBar.open('⚠️ Please fill out required fields.', 'Close', {
        duration: 3000
      });
    }
  }
}
