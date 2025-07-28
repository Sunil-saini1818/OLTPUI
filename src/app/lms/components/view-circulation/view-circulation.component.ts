import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CirculationService } from '../../services/circulation.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-view-circulation',
  templateUrl: './view-circulation.component.html',
  styleUrls: ['./view-circulation.component.css']
})
export class ViewCirculationComponent implements OnInit, AfterViewInit {
  form: FormGroup;

  // Updated Columns to match your HTML's matColumnDef keys
  issueStudentColumns = ['accessionNo', 'category', 'location', 'issueDate', 'studentId', 'firstName', 'lastName'];
  submitStudentColumns = ['accessionNo', 'category', 'location', 'submissionDate', 'studentId', 'firstName', 'lastName'];

  issueFacultyColumns = ['accessionNo', 'category', 'location', 'issueDate', 'empId', 'firstName', 'lastName'];
  submitFacultyColumns = ['accessionNo', 'category', 'location', 'submissionDate', 'empId', 'firstName', 'lastName'];

  issueStudentData = new MatTableDataSource<any>([]);
  submitStudentData = new MatTableDataSource<any>([]);
  issueFacultyData = new MatTableDataSource<any>([]);
  submitFacultyData = new MatTableDataSource<any>([]);

  @ViewChild('issueStudentPaginator') issueStudentPaginator!: MatPaginator;
  @ViewChild('submitStudentPaginator') submitStudentPaginator!: MatPaginator;
  @ViewChild('issueFacultyPaginator') issueFacultyPaginator!: MatPaginator;
  @ViewChild('submitFacultyPaginator') submitFacultyPaginator!: MatPaginator;

  showStudentTables = false;
  showFacultyTables = false;
  errorMsg = '';

  constructor(private fb: FormBuilder, private circulationService: CirculationService) {
    this.form = this.fb.group({
      type: ['select'],
      member: ['member'],
      date: [null],
      task: ['select']
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit() {
    this.issueStudentData.paginator = this.issueStudentPaginator;
    this.submitStudentData.paginator = this.submitStudentPaginator;
    this.issueFacultyData.paginator = this.issueFacultyPaginator;
    this.submitFacultyData.paginator = this.submitFacultyPaginator;
  }

  onViewDetail() {
    this.errorMsg = '';
    this.showStudentTables = false;
    this.showFacultyTables = false;

    const { type, member, date, task } = this.form.value;
    const cuid = 'skit'; // Replace with real user id logic

    if (!date || type === 'select' || member === 'member' || task === 'select') {
      this.errorMsg = 'Please select all filters correctly.';
      return;
    }

    const formattedDate = date.toISOString().split('T')[0];

    if (member === 'student') {
      // Clear faculty data
      this.issueFacultyData.data = [];
      this.submitFacultyData.data = [];

      if (task === 'issue') {
        this.circulationService.getIssueBookStudentByDate(formattedDate, cuid).subscribe({
          next: (data) => {
            if (data && data.length) {
              this.issueStudentData.data = data;
              this.submitStudentData.data = [];
              this.showStudentTables = true;
            } else {
              this.errorMsg = 'No issued books found for student on selected date.';
              this.showStudentTables = false;
            }
          },
          error: () => {
            this.errorMsg = 'Error fetching issued books for student.';
            this.showStudentTables = false;
          }
        });
      } else if (task === 'submit') {
        this.circulationService.getSubmitBookStudentByDate(formattedDate, cuid).subscribe({
          next: (data) => {
            if (data && data.length) {
              this.submitStudentData.data = data;
              this.issueStudentData.data = [];
              this.showStudentTables = true;
            } else {
              this.errorMsg = 'No submitted books found for student on selected date.';
              this.showStudentTables = false;
            }
          },
          error: () => {
            this.errorMsg = 'Error fetching submitted books for student.';
            this.showStudentTables = false;
          }
        });
      }
    } else if (member === 'faculty') {
      // Clear student data
      this.issueStudentData.data = [];
      this.submitStudentData.data = [];

      if (task === 'issue') {
        this.circulationService.getIssueBookFacultyByDate(formattedDate, cuid).subscribe({
          next: (data) => {
            if (data && data.length) {
              this.issueFacultyData.data = data;
              this.submitFacultyData.data = [];
              this.showFacultyTables = true;
            } else {
              this.errorMsg = 'No issued books found for faculty on selected date.';
              this.showFacultyTables = false;
            }
          },
          error: () => {
            this.errorMsg = 'Error fetching issued books for faculty.';
            this.showFacultyTables = false;
          }
        });
      } else if (task === 'submit') {
        this.circulationService.getSubmitBookFacultyByDate(formattedDate, cuid).subscribe({
          next: (data) => {
            if (data && data.length) {
              this.submitFacultyData.data = data;
              this.issueFacultyData.data = [];
              this.showFacultyTables = true;
            } else {
              this.errorMsg = 'No submitted books found for faculty on selected date.';
              this.showFacultyTables = false;
            }
          },
          error: () => {
            this.errorMsg = 'Error fetching submitted books for faculty.';
            this.showFacultyTables = false;
          }
        });
      }
    }
  }
}
