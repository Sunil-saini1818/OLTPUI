import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CollegeService } from '../../services/college.service';
import { MatSnackBar } from '@angular/material/snack-bar';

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
  selector: 'app-create-college-id',
  templateUrl: './create-college-id.component.html',
  styleUrls: ['./create-college-id.component.css']
})
export class CreateCollegeIdComponent implements OnInit {
  college: CollegeRecord | null = null;
  collegeIdForm: FormGroup;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private collegeService: CollegeService,
    private snackBar: MatSnackBar
  ) {
    this.collegeIdForm = this.fb.group({
      collegeId: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.college = history.state['updatedCollege'] as CollegeRecord | null;
    console.log('Received updatedCollege in CreateCollegeId:', JSON.stringify(this.college, null, 2));
    if (!this.college) {
      this.snackBar.open('No college data available.', 'Close', { duration: 3000 });
      this.router.navigate(['homeMainConsole/core/approvecollege']);
    }
  }

  createCollegeId(): void {
    if (this.collegeIdForm.invalid || !this.college) {
      this.snackBar.open('Please fill out the form correctly.', 'Close', { duration: 3000 });
      return;
    }

    const { collegeId, password } = this.collegeIdForm.value;
    this.collegeService.registerCollegeId(this.college, collegeId, password).subscribe({
      next: (response) => {
        console.log('Register response:', response);
        this.snackBar.open('College ID registered successfully', 'Close', { duration: 3000 });
        this.router.navigate(['homeMainConsole/core/approvecollege']);
      },
      error: (error) => {
        console.error('Error registering college ID:', error);
        this.snackBar.open(`Failed to register college ID: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }
}