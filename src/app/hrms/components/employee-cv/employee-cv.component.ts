import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-cv',
  templateUrl: './employee-cv.component.html',
  styleUrls: ['./employee-cv.component.css']
})
export class EmployeeCvComponent implements OnInit {
  cvForm!: FormGroup;
  fileMap: { [key: string]: File } = {};

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cvForm = this.fb.group({
      nameOfEmployee: ['', Validators.required],
      designation: ['', Validators.required],
      departmentName: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      natureOfAppointment: ['', Validators.required],
      dateOfJoiningTheInstitution: ['', Validators.required],
      salary: [null, Validators.required],
      panNo: ['', Validators.required],
      bankAccountNo: ['', Validators.required],
      uniqueId: ['', Validators.required],
      collegeId: ['', Validators.required],
      empId: ['', Validators.required] // dropdown or autocomplete in UI
    });
  }

  onFileChange(event: any, controlName: string): void {
    const file = event.target.files[0];
    if (file) {
      this.fileMap[controlName] = file;
    }
  }
onSubmit(): void {
  if (!this.cvForm.valid) {
    console.log('Form invalid');
    return;
  }

  const formData = new FormData();

  Object.entries(this.cvForm.value).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      formData.append(key, String(value));
    }
  });

  for (const key in this.fileMap) {
    if (this.fileMap.hasOwnProperty(key)) {
      formData.append(key, this.fileMap[key]);
    }
  }

  console.log('Submitting form data...');
  formData.forEach((val, key) => {
    console.log(`${key}:`, val);
  });

  // TODO: Send formData to backend here
}}