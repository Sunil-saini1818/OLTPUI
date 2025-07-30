import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { VisitorRecord } from '../../models/visitor-record';
import { EnquiryService } from '../../services/enquiry.service';

@Component({
  selector: 'app-visitor-registration',
  templateUrl: './visitor-registration.component.html',
  styleUrls: ['./visitor-registration.component.css']
})
export class VisitorRegistrationComponent implements OnInit {
  visitorForm!: FormGroup;
  submitted = false;
  generatedVisitorId: string | null = null; // To show visitorId after registration

  constructor(
    private fb: FormBuilder,
    private registerationService: EnquiryService
  ) {}

  ngOnInit(): void {
    this.visitorForm = this.fb.group({
      visitorId: [this.generateVisitorId(), Validators.required],
      firstName: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      lastName: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      sex: [''], // optional
      contactNumber: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.minLength(10)]],
      emailId: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required, Validators.pattern('^[A-Za-z0-9 ]+$')]],
      purpose: [''],
      dateTime: [this.getFormattedDateTime(), Validators.required]
    });
  }

  // Generate visitorId using prefix 'V' + timestamp
  generateVisitorId(): string {
    return 'V' + Date.now();
  }

  // ISO string date/time
  getFormattedDateTime(): string {
    return new Date().toISOString();
  }

  get f() {
    return this.visitorForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.visitorForm.invalid) {
      return;
    }

    const visitorData: VisitorRecord = this.visitorForm.value;

    this.registerationService.visitorRegister(visitorData).subscribe({
      next: (res) => {
        this.generatedVisitorId = visitorData.visitorId;
        alert(`Visitor registered successfully! Visitor ID: ${this.generatedVisitorId}`);
        this.onReset();
      },
      error: (err) => {
        alert('Error occurred during registration.');
        console.error(err);
      }
    });
  }

  onReset(): void {
    this.submitted = false;
    this.generatedVisitorId = null;
    this.visitorForm.reset({
      visitorId: this.generateVisitorId(),
      dateTime: this.getFormattedDateTime()
    });
  }
}
