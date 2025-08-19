import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { UniversityService } from '../../services/university.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

interface UniversityRecord {
  rid: number;
  name: string;
  address: string;
  contactNumber: number;
  pincode: number;
  email: string;
  status: 'Request' | 'Approved' | 'Rejected';
  universityList: any[];
}

@Component({
  selector: 'app-university-request',
  templateUrl: './university-request.component.html',
  styleUrls: ['./university-request.component.css']
})
export class UniversityRequestComponent implements OnInit {
  displayedColumns: string[] = ['name', 'address', 'contactNumber', 'pincode', 'email', 'actions'];
  dataSource = new MatTableDataSource<UniversityRecord>([]);

  constructor(
    private universityService: UniversityService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchUniversities();
  }

  fetchUniversities(): void {
    this.universityService.getUniversities().subscribe({
      next: (data) => {
        console.log('Fetched universities:', JSON.stringify(data, null, 2));
        this.dataSource.data = data.filter(record => record && record.rid && record.name);
        console.log('Filtered dataSource.data:', JSON.stringify(this.dataSource.data, null, 2));
      },
      error: (error) => {
        console.error('Error fetching universities:', error);
        this.snackBar.open(`Failed to fetch universities: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }

  approveRequest(university: UniversityRecord): void {
    console.log('Approve request input university:', JSON.stringify(university, null, 2));
    if (!university || !university.rid || !university.name) {
      console.error('Invalid university record:', university);
      this.snackBar.open('Invalid university record. Please try again.', 'Close', { duration: 3000 });
      return;
    }
    const updatedUniversity = { ...university, status: 'APROVE' as 'Approved' };
    console.log('Sending updated university:', JSON.stringify(updatedUniversity, null, 2));
    this.universityService.updateUniversityRecord(updatedUniversity).subscribe({
      next: (response) => {
        console.log('Update response:', response);
        this.fetchUniversities();
        this.snackBar.open('University approved successfully', 'Close', { duration: 3000 });
        console.log('Navigating to create-uni-id with state:', JSON.stringify(updatedUniversity, null, 2));
        this.router.navigate(['homeMainConsole/core/create-uni-id'], { state: { university: updatedUniversity } });
      },
      error: (error) => {
        console.error('Error approving request:', error);
        this.snackBar.open(`Failed to approve university: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }

  rejectRequest(university: UniversityRecord): void {
    console.log('Reject request input university:', JSON.stringify(university, null, 2));
    if (!university || !university.rid || !university.name) {
      console.error('Invalid university record:', university);
      this.snackBar.open('Invalid university record. Please try again.', 'Close', { duration: 3000 });
      return;
    }
    const updatedUniversity = { ...university, status: 'REJECT' as 'Rejected' };
    console.log('Sending updated university:', JSON.stringify(updatedUniversity, null, 2));
    this.universityService.updateUniversityRecord(updatedUniversity).subscribe({
      next: (response) => {
        console.log('Update response:', response);
        this.fetchUniversities();
        this.snackBar.open('University rejected successfully', 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('Error rejecting request:', error);
        this.snackBar.open(`Failed to reject university: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }
}