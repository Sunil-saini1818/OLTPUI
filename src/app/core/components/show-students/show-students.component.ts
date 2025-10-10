import { Component, OnInit } from '@angular/core';
import { Student } from '../../models/student.model';
import { SharedService } from '../../services/shared.service';

@Component({
  selector: 'app-show-students',
  templateUrl: './show-students.component.html',
  styleUrls: ['./show-students.component.css']
})
export class ShowStudentsComponent implements OnInit {
  students: Student[] = [];

  constructor(private sharedService: SharedService) {}

  ngOnInit(): void {
    this.students = this.sharedService.students;
  }
}
