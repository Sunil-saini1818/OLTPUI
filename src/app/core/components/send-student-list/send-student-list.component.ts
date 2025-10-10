import { Component, OnInit } from '@angular/core';
import { StudentRegistrationService } from '../../services/student-registration.service';
import { Student } from '../../models/enrollment.model';

@Component({
  selector: 'app-send-student-list',
  templateUrl: './send-student-list.component.html',
  styleUrls: ['./send-student-list.component.css']
})
export class SendStudentListComponent implements OnInit {
  students: Student[] = [];
  noStudents: boolean = false;

  constructor(private enrollmentService: StudentRegistrationService) {}

  ngOnInit(): void {
    this.enrollmentService.getBatchStudents().subscribe(data => {
      console.log('Received data:', data);
      this.students = data;
      this.noStudents = data.length === 0;
    });
  }

  onSend(): void {
    this.enrollmentService.sendStudents().subscribe(
      response => {
        alert(response);  // Or handle with a message component
      },
      error => {
        console.error('Send failed', error);
      }
    );
  }
}