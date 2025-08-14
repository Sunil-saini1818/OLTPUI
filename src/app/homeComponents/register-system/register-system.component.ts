import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RegisterSystemService } from 'src/app/homeServices/register-system.service';

interface University {
  uid: string;
}

@Component({
  selector: 'app-register-system',
  templateUrl: './register-system.component.html',
  styleUrls: ['./register-system.component.css']
})
export class RegisterSystemComponent implements OnInit {
  selectedForm: 'university' | 'college' = 'university';
  universityForm: FormGroup;
  collegeForm: FormGroup;
  universities: University[] = [];
  isLoading: boolean = false;
  collegeTypes: string[] = ['Government', 'Private', 'Other'];
  constituentOptions: string[] = ['Yes', 'No'];

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private universityService: RegisterSystemService,
    private snackBar: MatSnackBar
  ) {
    this.universityForm = this.fb.group({
      universityName: ['', Validators.required],
      address: ['', Validators.required],
      contactNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      emailId: ['', [Validators.required, Validators.email]]
    });

    this.collegeForm = this.fb.group({
      collegeName: ['', Validators.required],
      collegeType: ['', Validators.required],
      isConstituent: ['', Validators.required],
      affiliatedUniversity: ['', Validators.required],
      address: ['', Validators.required],
      contactNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      emailId: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.isLoading = true;
    this.collegeForm.get('affiliatedUniversity')?.disable();
    this.collegeForm.get('collegeType')?.disable();
    this.collegeForm.get('isConstituent')?.disable();
    this.universityService.getUniversities().subscribe({
      next: (universities: University[]) => {
        this.universities = universities;
        this.isLoading = false;
        this.collegeForm.get('affiliatedUniversity')?.enable();
        this.collegeForm.get('collegeType')?.enable();
        this.collegeForm.get('isConstituent')?.enable();
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.isLoading = false;
        this.collegeForm.get('affiliatedUniversity')?.enable();
        this.collegeForm.get('collegeType')?.enable();
        this.collegeForm.get('isConstituent')?.enable();
        this.snackBar.open(error.message, 'Close', { duration: 3000 });
        this.cdr.detectChanges();
      }
    });
  }

  selectForm(form: 'university' | 'college') {
    this.selectedForm = form;
    this.cdr.detectChanges();
  }

  onInputFocus(event: FocusEvent) {
    this.cdr.detectChanges();
  }

  submitUniversityForm() {
    if (this.universityForm.valid) {
      this.isLoading = true;
      this.universityForm.disable();
      const formData = {
        name: this.universityForm.get('universityName')?.value,
        address: this.universityForm.get('address')?.value,
        contactNumber: this.universityForm.get('contactNumber')?.value,
        pincode: this.universityForm.get('pinCode')?.value,
        email: this.universityForm.get('emailId')?.value,
        status: 'Request'
      };
      this.universityService.submitUniversityForm(formData).subscribe({
        next: (response: string) => {
          this.isLoading = false;
          this.universityForm.enable();
          this.snackBar.open(response || 'University form submitted successfully', 'Close', { duration: 3000 });
          console.log('University Form Submitted:', response);
          this.universityForm.reset();
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.isLoading = false;
          this.universityForm.enable();
          this.snackBar.open(error.message, 'Close', { duration: 3000 });
          this.cdr.detectChanges();
        }
      });
    }
  }

  submitCollegeForm() {
    if (this.collegeForm.valid) {
      this.isLoading = true;
      this.collegeForm.disable();
      const formData = {
        collegeName: this.collegeForm.get('collegeName')?.value,
        collegeType: this.collegeForm.get('collegeType')?.value,
        isConstituent: this.collegeForm.get('isConstituent')?.value,
        university: this.collegeForm.get('affiliatedUniversity')?.value,
        collegeAddress: this.collegeForm.get('address')?.value,
        contactNo: this.collegeForm.get('contactNumber')?.value,
        pincode: this.collegeForm.get('pinCode')?.value,
        email: this.collegeForm.get('emailId')?.value,
        status: 'Request'
      };
      this.universityService.submitCollegeForm(formData).subscribe({
        next: (response: string) => {
          this.isLoading = false;
          this.collegeForm.enable();
          this.snackBar.open(response || 'College Request Submitted Successfully', 'Close', { duration: 3000 });
          console.log('College Form Submitted:', response);
          this.collegeForm.reset();
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.isLoading = false;
          this.collegeForm.enable();
          this.snackBar.open(error.message, 'Close', { duration: 3000 });
          this.cdr.detectChanges();
        }
      });
    }
  }
}