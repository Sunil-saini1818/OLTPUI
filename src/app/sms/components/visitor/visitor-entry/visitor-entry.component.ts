import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VisitorService } from 'src/app/sms/services/visitor/visitor.service';

@Component({
  selector: 'app-visitor-entry',
  templateUrl: './visitor-entry.component.html',
  styleUrls: ['./visitor-entry.component.css']
})
export class VisitorEntryComponent implements OnInit {
  visitorForm!: FormGroup;
  photoSelected: boolean = false;
  photoError: boolean = false;
  selectedPhoto: File | null = null;

  constructor(
    private fb: FormBuilder,
    private visitorService: VisitorService
  ) {}

  ngOnInit(): void {
    this.visitorForm = this.fb.group({
      visitorId: [this.generateVisitorId(), Validators.required],  // required
      fname: ['', Validators.required],                             // required
      lname: ['', Validators.required],                             // required
      address: ['', Validators.required],                           // required
      sex: [''],                                                    // optional
      contactNumber: [''],                                          // optional
      emailId: [''],                                                // optional
      dateTime: [this.getFormattedDateTime()],                      // auto-generated
      purpose: [''],                                                // optional
      vehicle: ['']                                                 // optional
    });
  }

  generateVisitorId(): string {
    return 'V' + Date.now();
  }

  // getFormattedDateTime(): string {
  //   const now = new Date();
  //   const year = now.getFullYear();
  //   const month = String(now.getMonth() + 1).padStart(2, '0');
  //   const day = String(now.getDate()).padStart(2, '0');
  //   const hours = String(now.getHours()).padStart(2, '0');
  //   const minutes = String(now.getMinutes()).padStart(2, '0');
  //   const seconds = String(now.getSeconds()).padStart(2, '0');

  //   return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  // }

  getFormattedDateTime(): string {
  return new Date().toISOString(); // This returns ISO 8601 format: "2025-07-19T12:18:20.123Z"
}

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.photoSelected = true;
      this.photoError = false;
      this.selectedPhoto = file;
    } else {
      this.photoSelected = false;
      this.photoError = true;
    }
  }

  onSubmit(): void {
    if (this.visitorForm.invalid || !this.photoSelected) {
      this.photoError = !this.photoSelected;
      return;
    }

    const formValue = this.visitorForm.value;

    const visitorData = {
      visitorId: formValue.visitorId,
      firstName: formValue.fname,
      lastName: formValue.lname,
      sex: formValue.sex,
      address: formValue.address,
      emailId: formValue.emailId,
      contactNumber: formValue.contactNumber,
      dateTime: formValue.dateTime, 
      purpose: formValue.purpose
    };

    const choice = formValue.vehicle;

    this.visitorService.registerVisitor(visitorData, choice).subscribe({
      next: () => alert('Visitor registered successfully!'),
      error: (err) => alert('Error: ' + err.message)
    });
  }

  onReset(): void {
    this.visitorForm.reset({
      visitorId: this.generateVisitorId(),
      dateTime: this.getFormattedDateTime()
    });
    this.photoSelected = false;
    this.photoError = false;
    this.selectedPhoto = null;
  }
}
