import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// import { CollegeCalendar } from '../models/college-calendar.model';  // Update path if needed
import { CollegeCalendar } from '../models/college-calendar';
import baseUrl from './helper';
import { CollegePrograms } from '../models/college-programs';

@Injectable({
  providedIn: 'root',
})
export class CollegeCalendarService {

  constructor(private http: HttpClient) {}

  getCalendarByCollegeId(collegeId: string): Observable<CollegeCalendar[]> {
    const url = `${baseUrl}/ams/calendar/by-college/${collegeId}`;
    return this.http.get<CollegeCalendar[]>(url);
  }

  //  getCollegeProgramsByBranch(collegeId: string): Observable<CollegePrograms[]> {
  //   return this.http.get<CollegePrograms[]>(`${baseUrl}/admin/collegeProgramsByBranch/${collegeId}`);
  // }
}
