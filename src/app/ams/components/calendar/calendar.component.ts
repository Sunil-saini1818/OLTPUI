import { Component, OnInit } from '@angular/core';

interface CollegeCalendarEntry {
  semester: string;
  program: string;
  year: string;
  calendarDescription: string;
  startingDate: Date;
  endingDate: Date;
}

@Component({
  selector: 'app-view-college-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css'],
})
export class CalendarComponent implements OnInit {

  // Toggle display like `collegecalendarsession.flag`
  flag = true;

  // Columns to display in Material table
  displayedColumns: string[] = ['semester', 'program', 'year', 'description', 'startDate', 'endDate'];

  // Dummy data (replace with API call)
  calendarData: CollegeCalendarEntry[] = [];

  ngOnInit(): void {
    // Simulate loading data
    this.calendarData = [
      {
        semester: 'Sem 1',
        program: 'B.Tech',
        year: '2025',
        calendarDescription: 'Orientation and Classes Begin',
        startingDate: new Date('2025-08-01'),
        endingDate: new Date('2025-12-15')
      },
      {
        semester: 'Sem 2',
        program: 'B.Tech',
        year: '2026',
        calendarDescription: 'Spring Semester',
        startingDate: new Date('2026-01-10'),
        endingDate: new Date('2026-05-20')
      }
    ];
  }
}
