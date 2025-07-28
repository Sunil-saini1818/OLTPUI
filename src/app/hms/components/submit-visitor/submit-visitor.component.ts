import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VisitorTableService } from 'src/app/hms/services/visitor-table.service';
import { HostelManagerService } from 'src/app/hms/services/hostel-manager.service';

@Component({
  selector: 'app-visitor-form',
  templateUrl: './submit-visitor.component.html',
  styleUrls: ['./submit-visitor.component.css']
})
export class SubmitVisitorComponent implements OnInit {
  visitorForm: FormGroup;
  submitted = false;
  successMessage = '';
  hostelOptions: any[] = [];

  constructor(
    private fb: FormBuilder,
    private visitorService: VisitorTableService,
    private hostelManagerService: HostelManagerService
  ) {
    this.visitorForm = this.fb.group({
      hostelVisitorId: [null],
      id: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      sex: ['', Validators.required],
      emailid: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      contactNo: ['', Validators.required],
      purpose: ['', Validators.required],
      idType: ['', Validators.required],
      visitorType: ['', Validators.required],
      roomRequired: ['', Validators.required],
      roomStatus: ['', Validators.required],
      hostelId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.fetchHostelList();
  }

  fetchHostelList(): void {
    this.hostelManagerService.getAllHostels().subscribe({
      next: (data) => this.hostelOptions = data,
      error: (err) => console.error('❌ Failed to load hostels', err)
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.visitorForm.invalid) {
      this.successMessage = '⚠️ Please fill all required fields.';
      return;
    }

    const formValue = { ...this.visitorForm.value };

    if (typeof formValue.hostelId === 'string') {
      formValue.hostelId = { hostelId: formValue.hostelId };
    }

    delete formValue.hostelVisitorId;

    // ✅ Automatically set current time as entry time
    formValue.entrydateAndTime = new Date().toISOString();

    // ❌ Remove exitdateAndTime field entirely

    this.visitorService.submitVisitor(formValue).subscribe({
      next: res => {
        this.successMessage = '✅ Visitor submitted successfully!';
        this.visitorForm.reset();
        this.submitted = false;
      },
      error: err => {
        console.error('❌ Submission failed', err);
        this.successMessage = '❌ Failed to submit visitor.';
      }
    });
  }
}
