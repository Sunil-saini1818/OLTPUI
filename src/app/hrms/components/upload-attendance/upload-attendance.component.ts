import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: 'app-upload-attendance',
  templateUrl: './upload-attendance.component.html',
  styleUrls: ['./upload-attendance.component.css']
})
export class UploadAttendanceComponent implements OnInit {
  attendanceForm!: FormGroup;
  message: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.attendanceForm = this.fb.group({
      empId: ['', Validators.required],
      dateOfAttendance: ['', Validators.required],
      timeIn: ['', Validators.required],
      timeOut: ['', Validators.required],
      machineId: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

 onSubmit(): void {
  if (this.attendanceForm.invalid) {
    this.message = 'Please fill in all required fields.';
    return;
  }

  const formValue = this.attendanceForm.value;

  const payload = {
    dateOfAttendance: formValue.dateOfAttendance,
    timeIn: formValue.timeIn,
    timeOut: formValue.timeOut,
    machineId: formValue.machineId,
    status: formValue.status,
    empId: { empId: formValue.empId }  // Wrap it if it's a ManyToOne
  };

  this.http.post('http://localhost:8090/attendance/upload', payload).subscribe({
    next: () => {
      this.message = 'Attendance uploaded successfully!';
      this.attendanceForm.reset();
    },
    error: (error) => {
      console.error('Upload error:', error);
      this.message = 'Failed to upload attendance.';
    }
  });
}

}
