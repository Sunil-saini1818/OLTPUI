import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event-service.service';
import { HostelEventList } from '../../models/hostel-event-list';

@Component({
  selector: 'app-view-winner-list',
  templateUrl: './view-winner-list.component.html',
  styleUrls: ['./view-winner-list.component.css']
})
export class ViewWinnerListComponent implements OnInit {
  winners: HostelEventList[] = [];
  displayedColumns: string[] = ['winnerName', 'collegeName', 'prize', 'eventName'];

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadWinners();
  }

  loadWinners(): void {
    this.eventService.getEventList().subscribe({
      next: (data: HostelEventList[]) => {
        this.winners = data.filter(e => e.winnerName); // Show only events with winners
      },
      error: (err) => {
        console.error('❌ Failed to fetch winners', err);
      }
    });
  }
}
