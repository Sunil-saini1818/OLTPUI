import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HmsService } from '../../services/hms.service'; // Adjust path
import { HttpErrorResponse } from '@angular/common/http';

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
  selector: 'app-approve-hostel-request',
  templateUrl: './approve-hostel-request.component.html',
  styleUrls: ['./approve-hostel-request.component.css']
})
export class ApproveHostelRequestComponent implements OnInit {
  request: HostelRequest | null = null;
  loading: boolean = true;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private hmsService: HmsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const rqId = params['rqId'];
      console.log('Received rqId:', rqId);
      if (rqId) {
        this.loadRequestDetails(rqId);
      } else {
        this.errorMessage = 'No request ID provided.';
        this.loading = false;
      }
    });
  }

  loadRequestDetails(rqId: string) {
    this.loading = true;
    this.successMessage = null;
    this.errorMessage = null;
    this.hmsService.getHostelRequests().subscribe(
      (data: HostelRequest[]) => {
        const request = data.find(r => r.rqId === rqId);
        if (request) {
          console.log('Fetched request details:', request);
          this.request = request;
          this.errorMessage = null;
        } else {
          this.errorMessage = 'Request not found.';
        }
        this.loading = false;
      },
      error => {
        console.error('Error fetching request details:', error);
        this.errorMessage = 'Failed to load request details: ' + (error.message || 'Unknown error');
        this.loading = false;
      }
    );
  }

  approveRequest() {
    if (this.request) {
      this.loading = true;
      this.successMessage = null;
      this.errorMessage = null;
      console.log('Sending approval request:', this.request);
      this.hmsService.approveHostelRequest(this.request).subscribe(
        (hostelId: string) => {
          console.log('Approval successful, hostelId:', hostelId);
          this.successMessage = `Hostel approved successfully. Hostel ID: ${hostelId}`;
          this.loading = false;
          setTimeout(() => {
            this.router.navigate(['homeMainConsole/hms/create-master-list'], { queryParams: { hostelId } });
          }, 2000);
        },
        (error: HttpErrorResponse) => {
          console.error('Error approving request:', {
            status: error.status,
            statusText: error.statusText,
            message: error.message,
            response: error.error
          });
          this.errorMessage = `Failed to approve hostel request: ${error.status} ${error.statusText} - ${error.message || 'Unknown error'}`;
          this.loading = false;
        }
      );
    }
  }

  rejectRequest() {
    if (this.request) {
      this.loading = true;
      this.successMessage = null;
      this.errorMessage = null;
      console.log('Sending rejection request:', this.request);
      this.hmsService.rejectHostelRequest(this.request).subscribe(
        (response: string) => {
          console.log('Rejected hostel request:', response);
          this.successMessage = response;
          this.loading = false;
          setTimeout(() => {
            this.router.navigate(['homeMainConsole/hms/view-hostel-request']);
          }, 2000);
        },
        (error: HttpErrorResponse) => {
          console.error('Error rejecting request:', {
            status: error.status,
            statusText: error.statusText,
            message: error.message,
            response: error.error
          });
          this.errorMessage = `Failed to reject hostel request: ${error.status} ${error.statusText} - ${error.message || 'Unknown error'}`;
          this.loading = false;
        }
      );
    }
  }
}