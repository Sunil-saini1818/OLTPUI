import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Router } from '@angular/router'; // <-- Import Router
import { EnquiryService } from '../../services/enquiry.service';

@Component({
  selector: 'app-ems-enquiry-registration',
  templateUrl: './enquiry-registration.component.html',
  styleUrls: ['./enquiry-registration.component.css']
})
export class EnquiryRegistrationComponent implements OnInit {

  enquiryForm!: FormGroup;

  universities = ['University A', 'University B', 'University C'];
  colleges: string[] = [];
  departments: string[] = [];

  universityToColleges: { [key: string]: string[] } = {
    'University A': ['College A1', 'College A2'],
    'University B': ['College B1', 'College B2'],
    'University C': ['College C1', 'College C2']
  };

  collegeToDepartments: { [key: string]: string[] } = {
    'College A1': ['Dept A1-1', 'Dept A1-2'],
    'College A2': ['Dept A2-1', 'Dept A2-2'],
    'College B1': ['Dept B1-1', 'Dept B1-2'],
    'College B2': ['Dept B2-1', 'Dept B2-2'],
    'College C1': ['Dept C1-1', 'Dept C1-2'],
    'College C2': ['Dept C2-1', 'Dept C2-2']
  };

  selectedFile: File | null = null;

  // Inject FormBuilder, RegisterationService, and Router
  constructor(
    private fb: FormBuilder,
    private registerationService: EnquiryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.enquiryForm = this.fb.group({
      university: ['', Validators.required],
      college: ['', Validators.required],
      department: ['', Validators.required],
      enquiryDescription: ['', [Validators.required, Validators.minLength(10)]],
      file: [null]
    });
  }

  onUniversityChange(event: any) {
    const selectedUniversity = event.target.value;
    this.colleges = this.universityToColleges[selectedUniversity] || [];
    this.enquiryForm.patchValue({ college: '', department: '' });
    this.departments = [];
  }

  onCollegeChange(event: any) {
    const selectedCollege = event.target.value;
    this.departments = this.collegeToDepartments[selectedCollege] || [];
    this.enquiryForm.patchValue({ department: '' });
  }

  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
      this.enquiryForm.patchValue({ file: this.selectedFile });
    }
  }

  onSubmit() {
    if (this.enquiryForm.invalid) {
      alert('Please fill all required fields correctly.');
      return;
    }

    const formData = new FormData();
    formData.append('university', this.enquiryForm.get('university')?.value);
    formData.append('college', this.enquiryForm.get('college')?.value);
    formData.append('department', this.enquiryForm.get('department')?.value);
    formData.append('enquiryDescription', this.enquiryForm.get('enquiryDescription')?.value);

    if (this.selectedFile) {
      formData.append('file', this.selectedFile, this.selectedFile.name);
    }

    // Uncomment this when service is ready
    // this.registerationService.enquiryRegister(formData).subscribe({
    //   next: (res: string) => {
    //     alert('Enquiry submitted successfully!');
    //     this.enquiryForm.reset();
    //     this.colleges = [];
    //     this.departments = [];
    //     this.selectedFile = null;
    //   },
    //   error: (err: any) => {
    //     alert('Submission failed. Please try again.');
    //     console.error(err);
    //   }
    // });
  }

  onBack(): void {
    // Option 1: Use browser history
    window.history.back();

    // Option 2 (alternative): Navigate to a specific route using Angular Router
    // this.router.navigate(['/desired-route']); // <-- replace with actual route
  }
}
