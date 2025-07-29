import { Component } from '@angular/core';
import { StudentBasicService } from '../../services//student-basic.service';
@Component({
  selector: 'app-student-basic',
  templateUrl: './student-basic.component.html',
  styleUrls: ['./student-basic.component.css']
})
export class StudentBasicComponent {
 userId = '';
  studentData: any;
  errorMessage = '';

  constructor(private studentService: StudentBasicService) {}

  fetchStudentData(): void {
    this.studentService.getStudentBasicById(this.userId).subscribe({
      next: (data) => {
        this.studentData = data;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Error:', error);
        this.errorMessage = 'User not found or server error.';
      },
      complete: () => {
        console.log('Student data fetch complete.');
      }
    });
  }
}