import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacultyAttendanceService } from '../../services/faculty-attendance.service';

@Component({
  selector: 'app-faculty-attendance',
  templateUrl: './faculty-attendance.component.html',
  styleUrls: ['./faculty-attendance.component.css']
})
export class FacultyAttendanceComponent {
  attendanceForm: FormGroup;
  attendanceList: any[] = [];
  errorMessage = '';

  constructor(private fb: FormBuilder, private attendanceService: FacultyAttendanceService) {
    this.attendanceForm = this.fb.group({
      empId: ['', Validators.required],
      date: ['', Validators.required]
    });
  }

  onSubmit(): void {
    const { empId, date } = this.attendanceForm.value;
    this.attendanceService.getAttendanceByEmpIdAndDate(empId, date).subscribe({
      next: (response) => {
        this.attendanceList = response;
        this.errorMessage = '';
      },
      error: (err) => {
        this.attendanceList = [];
        this.errorMessage = err.error?.message || 'Error retrieving attendance data.';
      }
    });
  }

  formatTime(datetime: string): string {
    const date = new Date(datetime);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}
