import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { HostelManagerService } from '../../services/hostel-manager.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-room-requests',
  templateUrl: './view-room-requests.component.html',
  styleUrls: ['./view-room-requests.component.css']
})
export class ViewRoomRequestsComponent implements OnInit {

  displayedColumns: string[] = [
    'reqId',
    'requestDate',
    'studentName',
    'hostelId',
    'roomType',
    'registrationDate'
  ];

  dataSource = new MatTableDataSource<any>([]);

  constructor(
    private roomRequestService: HostelManagerService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.roomRequestService.getAllRoomRequests('PENDING').subscribe({
      next: (data) => this.dataSource.data = data,
      error: (err) => console.error('Failed to fetch room requests', err)
    });
  }

  onRowClick(row: any): void {
    this.router.navigate(['approve-room-requests', row.reqId], { relativeTo: this.route});
    // this.router.navigate(['view-hostel', hostel.hostelId], { relativeTo: this.route });
  }
}
