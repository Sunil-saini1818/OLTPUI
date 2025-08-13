import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// import { CollegeCalendar } from '../models/college-calendar.model';  // Update path if needed
import { CollegeCalendar } from '../models/college-calendar';

@Injectable({
  providedIn: 'root',
})
export class CollegeCalendarService {
  private baseUrl = 'http://localhost:8080/ams/calendar';

  constructor(private http: HttpClient) {}

  getCalendarByCollegeId(collegeId: string): Observable<CollegeCalendar[]> {
    const url = `${this.baseUrl}/by-college/${collegeId}`;
    return this.http.get<CollegeCalendar[]>(url);
  }
}
