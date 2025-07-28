import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../../services/event-service.service';
import { HostelEventList } from '../../models/hostel-event-list';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-view-event-list',
  templateUrl: './view-event-list.component.html',
  styleUrls: ['./view-event-list.component.css']
})
export class ViewEventListComponent implements OnInit {

  displayedColumns: string[] = [
    'hostelId',
    'eventId',
    'eventName',
    'eventType',
    'startingDate',
    'endDate',
    'winnerName',
    'collegeName',
    'prize',
    'status'
  ];

  dataSource: HostelEventList[] = [];

  constructor(
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadEventList();
  }

  loadEventList(): void {
    this.eventService.getEventList().subscribe({
      next: (data) => this.dataSource = data,
      error: (err) => console.error('❌ Failed to load event list', err)
    });
  }

  onRowClick(event: HostelEventList): void {
    // this.router.navigate(['/update-event', event.eventId]);
    console.log('Row clicked:', this.dataSource);
   this.router.navigate(['update-event', event.eventId], { relativeTo: this.route });
  }
}
