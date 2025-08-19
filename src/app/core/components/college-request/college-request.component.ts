import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';import { CollegeService } from '../../services/college.service';

interface CollegeRecord {
  rid: number;
  collegeName: string;
  collegeAddress: string;
  contactNo: number;
  pincode: number;
  email: string;
  status: 'Request' | 'Approved' | 'Rejected';
  university: string;
  collegeList: any[];
  constituentCollege: string;
  collegeType: string;
}

@Component({
  selector: 'app-college-request',
  templateUrl: './college-request.component.html',
  styleUrls: ['./college-request.component.css']
})
export class CollegeRequestComponent implements OnInit {
  displayedColumns: string[] = ['collegeName', 'collegeAddress', 'contactNo', 'pincode', 'email', 'university', 'actions'];
  dataSource = new MatTableDataSource<CollegeRecord>([]);

  constructor(
    private collegeService: CollegeService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchColleges();
  }

  fetchColleges(): void {
    this.collegeService.getColleges().subscribe({
      next: (data) => {
        console.log('Fetched colleges (raw):', JSON.stringify(data, null, 2));
        if (!data || data.length === 0) {
          console.warn('No college records returned from API.');
          this.dataSource.data = [];
          this.snackBar.open('No college records found in the database.', 'Close', { duration: 3000 });
          return;
        }
        this.dataSource.data = data.filter(record => {
          const isValid = record && record.rid && record.collegeName;
          if (!isValid) {
            console.warn('Invalid record filtered out:', JSON.stringify(record, null, 2));
          }
          return isValid;
        });
        console.log('Filtered dataSource.data:', JSON.stringify(this.dataSource.data, null, 2));
        if (this.dataSource.data.length === 0) {
          this.snackBar.open('No valid college records found.', 'Close', { duration: 3000 });
        }
      },
      error: (error) => {
        console.error('Error fetching colleges:', error);
        this.snackBar.open(`Failed to fetch colleges: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }

  approveRequest(college: CollegeRecord): void {
    console.log('Approve request input college:', JSON.stringify(college, null, 2));
    if (!college || !college.rid || !college.collegeName) {
      console.error('Invalid college record:', college);
      this.snackBar.open('Invalid college record. Please try again.', 'Close', { duration: 3000 });
      return;
    }
    const updatedCollege = { ...college, status: 'Approved' as 'Approved' };
    console.log('Sending updated college:', JSON.stringify(updatedCollege, null, 2));
    this.collegeService.updateCollegeRecord(updatedCollege).subscribe({
      next: (response) => {
        console.log('Update response:', response);
        this.fetchColleges();
        this.snackBar.open('College approved successfully', 'Close', { duration: 3000 });
        console.log('Navigating to create-college-id with updatedCollege:', JSON.stringify(updatedCollege, null, 2));
        this.router.navigate(['homeMainConsole/core/create-college-id'], { state: { updatedCollege } });
      },
      error: (error) => {
        console.error('Error approving request:', error);
        this.snackBar.open(`Failed to approve college: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }

  rejectRequest(college: CollegeRecord): void {
    console.log('Reject request input college:', JSON.stringify(college, null, 2));
    if (!college || !college.rid || !college.collegeName) {
      console.error('Invalid college record:', college);
      this.snackBar.open('Invalid college record. Please try again.', 'Close', { duration: 3000 });
      return;
    }
    const updatedCollege = { ...college, status: 'Rejected' as 'Rejected' };
    console.log('Sending updated college:', JSON.stringify(updatedCollege, null, 2));
    this.collegeService.updateCollegeRecord(updatedCollege).subscribe({
      next: (response) => {
        console.log('Update response:', response);
        this.fetchColleges();
        this.snackBar.open('College rejected successfully', 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('Error rejecting request:', error);
        this.snackBar.open(`Failed to reject college: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }
}