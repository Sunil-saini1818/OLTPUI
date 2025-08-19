import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UniversityService } from '../../services/university.service';
import { MatSnackBar } from '@angular/material/snack-bar';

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
  selector: 'app-create-uni-id',
  templateUrl: './create-uni-id.component.html',
  styleUrls: ['./create-uni-id.component.css']
})
export class CreateUniIdComponent implements OnInit {
  university: UniversityRecord | null = null;
  uniIdForm: FormGroup;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private universityService: UniversityService,
    private snackBar: MatSnackBar
  ) {
    this.uniIdForm = this.fb.group({
      univid: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    // Access state from history.state instead of getCurrentNavigation
    this.university = history.state['university'] as UniversityRecord | null;
    console.log('Received university in CreateUniId:', JSON.stringify(this.university, null, 2));
    if (!this.university) {
      this.snackBar.open('No university data available.', 'Close', { duration: 3000 });
      this.router.navigate(['approveuniversity']);
    }
  }

  createUniversityId(): void {
    if (this.uniIdForm.invalid || !this.university) {
      this.snackBar.open('Please fill out the form correctly.', 'Close', { duration: 3000 });
      return;
    }

    const { univid, password } = this.uniIdForm.value;
    this.universityService.registerUniversityId(this.university, univid, password).subscribe({
      next: (response) => {
        console.log('Register response:', response);
        this.snackBar.open('University ID registered successfully', 'Close', { duration: 3000 });
        this.router.navigate(['approveuniversity']);
      },
      error: (error) => {
        console.error('Error registering university ID:', error);
        this.snackBar.open(`Failed to register university ID: ${error.status} ${error.statusText}`, 'Close', { duration: 3000 });
      }
    });
  }
}