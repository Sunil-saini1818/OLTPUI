import { Component, OnInit } from '@angular/core';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';

interface ClassEntry {
  facultyId: { empId: string };
  subjectId: { courseId: { courseName: string } };
  startTime: Date;
  endTime: Date;
  roomId: { roomNo: string };
  batchSemId: { sectionId: { section: string } };
  lectureId?: any;   // For classes taken, holds lecture details
  macAddress?: string; // For styling rows (optional)
}

@Component({
  selector: 'app-day-end',
  templateUrl: './day-end.component.html',
  styleUrls: ['./day-end.component.css']
})
export class DayEndComponent implements OnInit {

  total: number = 0;
  totalTaken: number = 0;
  msg1: string = '';

  selectedDate: Date = new Date();

  classesMissed: ClassEntry[] = [];
  classesTaken: ClassEntry[] = [];

  labels = {
    classesDetails: 'Class Details',
    selectADate: 'Select a Date'
  };

  summaryData = [
    { label: 'Total Classes', value: 0 },
    { label: 'Classes Taken', value: 0 }
  ];
  summaryDisplayedColumns = ['label', 'value'];

  classesMissedDisplayedColumns = ['facultyId', 'subjectName', 'startTime', 'endTime', 'roomNo', 'section'];
  classesTakenDisplayedColumns = ['facultyId', 'subjectName', 'startTime', 'endTime', 'roomNo', 'section'];

  constructor() {}

  ngOnInit(): void {
    this.loadData(this.selectedDate);
  }

  loadData(date: Date): void {
    this.msg1 = '';

    // Sample data - replace with real API calls
    this.classesMissed = [
      {
        facultyId: { empId: 'F123' },
        subjectId: { courseId: { courseName: 'Mathematics' } },
        startTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 9, 0),
        endTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 10, 0),
        roomId: { roomNo: '101' },
        batchSemId: { sectionId: { section: 'A' } }
      },
      // add more missed classes here...
    ];

    this.classesTaken = [
      {
        facultyId: { empId: 'F124' },
        subjectId: { courseId: { courseName: 'Physics' } },
        startTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 10, 15),
        endTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 11, 15),
        roomId: { roomNo: '102' },
        batchSemId: { sectionId: { section: 'B' } },
        lectureId: {
          facultyId: { empId: 'F124' },
          subjectId: { courseId: { courseName: 'Physics' } },
          roomId: { roomNo: '102' },
          batchSemId: { sectionId: { section: 'B' } }
        }
      },
      // add more taken classes here...
    ];

    this.total = this.classesMissed.length + this.classesTaken.length;
    this.totalTaken = this.classesTaken.length;

    this.summaryData = [
      { label: 'Total Classes', value: this.total },
      { label: 'Classes Taken', value: this.totalTaken }
    ];

    if (this.total === 0) {
      this.msg1 = 'No classes scheduled for the selected date.';
    }
  }

  onDateChange(event: MatDatepickerInputEvent<Date>): void {
    if (event.value) {
      this.selectedDate = event.value;
      this.loadData(this.selectedDate);
    }
  }

  onMissedRowClick(row: ClassEntry): void {
    alert(`Missed class: ${row.subjectId.courseId.courseName} by ${row.facultyId.empId}`);
  }

  onTakenRowClick(row: ClassEntry): void {
    alert(`Taken class: ${row.lectureId.subjectId.courseId.courseName} by ${row.lectureId.facultyId.empId}`);
  }

  printPage(): void {
    window.print();
  }
}
