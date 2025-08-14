import { Component, OnInit } from '@angular/core';
import { CollegeCalendarService } from '../../services/calendar.service';
import { CollegeCalendar } from '../../models/college-calendar';

@Component({
  selector: 'app-view-college-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css'],
})
export class CalendarComponent implements OnInit {

  flag = true;

  displayedColumns: string[] = ['semester', 'description', 'startDate', 'endDate'];
  calendarData: CollegeCalendar[] = [];

  constructor(private calendarService: CollegeCalendarService) {}

  ngOnInit(): void {
    const collegeId = 'skit'; // Replace with actual dynamic logic

    this.calendarService.getCalendarByCollegeId(collegeId).subscribe({
      next: (data) => {
        this.calendarData = data;
        console.log(this.calendarData);
      },
      error: (err) => {
        console.error('Error loading calendar data', err);
      }
    });
    console.log(this.calendarData);
  }
}
