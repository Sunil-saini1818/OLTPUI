import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';

@Injectable({
  providedIn: 'root',
})
export class EditScheduleService {
  private apiUrl = `${BASE_URL}/admin/editStaffSchedule`;

  constructor(private http: HttpClient) {}

  editSchedule(schedule: any): Observable<string> {
    // Important: Tell Angular to expect plain text, not JSON
    return this.http.put(this.apiUrl, schedule, { responseType: 'text' });
  }
}
