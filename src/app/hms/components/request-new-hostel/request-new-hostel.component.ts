import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HostelManagerService } from 'src/app/hms/services/hostel-manager.service';
import { HostelCreateRequest } from 'src/app/hms/models/hostel-create-request';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';

export interface collegeId {
  collegeId: string;
}

@Component({
  selector: 'app-new-hostel-request',
  templateUrl: './request-new-hostel.component.html',
  styleUrls: ['./request-new-hostel.component.css']
})
export class RequestNewHostelComponent implements OnInit {
  hostelForm!: FormGroup;
  collegeList: collegeId[] = [];

  constructor(
    private fb: FormBuilder,
    private hostelManagerService: HostelManagerService,
    private snackBar: MatSnackBar // ✅ Inject MatSnackBar
  ) {}

  ngOnInit(): void {
    this.hostelForm = this.fb.group({
      collegeId: [null, Validators.required],
      hostelName: ['', Validators.required],
      address: ['', Validators.required],
      type: ['', Validators.required],
      floors: [0, [Validators.required, Validators.min(1)]],
      totalRooms: [0, [Validators.required, Validators.min(1)]],
      roomTypes: ['', Validators.required],
      status: ['']
    });

    this.loadCollegeNames();
  }

  loadCollegeNames(): void {
    this.hostelManagerService.getCollegeList().subscribe({
      next: (list: collegeId[]) => {
        this.collegeList = list;
        console.log('Loaded colleges:', this.collegeList);
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to load college list:', err);
        this.snackBar.open('❌ Failed to load college list.', 'Close', {
          duration: 3000
        });
      }
    });
  }

  onSubmit(): void {
    const formValue = this.hostelForm.value;

    if (typeof formValue.collegeId === 'string') {
      formValue.collegeId = { collegeId: formValue.collegeId };
    }

    this.hostelManagerService.performNewHostel(formValue).subscribe({
      next: (res) => {
        console.log('✅ Hostel created:', res);
        this.snackBar.open('✅ Hostel created successfully!', 'Close', {
          duration: 3000
        });
        this.onReset();
      },
      error: (err) => {
        console.error('❌ Error:', err);
        this.snackBar.open('❌ Failed to create hostel.', 'Close', {
          duration: 3000
        });
      }
    });
  }

  onReset(): void {
    this.hostelForm.reset();
    // this.snackBar.open('🔄 Form reset successfully.', 'Close', {
    //   duration: 2000
    // });
  }
}
