import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // Adjust path
import { HmsService } from '../../services/hms.service';

interface HostelRequest {
  rqId: string;
  hostelName: string;
  address: string;
  floors: number;
  totalRooms: number;
  type: string;
  status: string;
  roomTypes: number;
  collegeId: { collegeId: string };
}

@Component({
  selector: 'app-view-hostel-request',
  templateUrl: './view-hostel-request.component.html',
  styleUrls: ['./view-hostel-request.component.css']
})
export class ViewHostelRequestComponent implements OnInit {
  hostelRequests: HostelRequest[] = [];
  loading: boolean = true;
  errorMessage: string | null = null;

  constructor(
    private hmsService: HmsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadHostelRequests();
  }

  loadHostelRequests() {
    this.loading = true;
    this.hmsService.getHostelRequests().subscribe(
      (data: HostelRequest[]) => {
        console.log('Fetched hostel requests:', data);
        this.hostelRequests = data;
        this.errorMessage = null;
        this.loading = false;
      },
      error => {
        console.error('Error fetching hostel requests:', error);
        this.errorMessage = 'Failed to load hostel requests.';
        this.loading = false;
      }
    );
  }

  showDetail(request: HostelRequest) {
    console.log('Selected request:', request.rqId);
    this.router.navigate(['homeMainConsole/hms/approve-hostel-request'], { queryParams: { rqId: request.rqId } });
  }
}