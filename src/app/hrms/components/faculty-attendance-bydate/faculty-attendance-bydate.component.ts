import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacultyAttendanceService } from '../../services/faculty-attendance.service';

@Component({
  selector: 'app-faculty-attendance-date',
  templateUrl: './faculty-attendance-bydate.component.html',
  styleUrls: ['./faculty-attendance-bydate.component.css']
})
export class FacultyAttendanceDateComponent {
  dateForm: FormGroup;
  attendanceList: any[] = [];
  errorMessage = '';

  constructor(private fb: FormBuilder, private attendanceService: FacultyAttendanceService) {
    this.dateForm = this.fb.group({
      date: ['', Validators.required]
    });
  }

  onSubmit(): void {
    const { date } = this.dateForm.value;

    this.attendanceService.getAttendanceByDate(date).subscribe({
      next: (response) => {
        console.log(response);
        this.attendanceList = response;
        this.errorMessage = '';
      },
      error: (err) => {
        console.log(err);
        this.attendanceList = [];
        this.errorMessage = err.error?.message || 'Error retrieving attendance data.';
      }
    });
  }
}
