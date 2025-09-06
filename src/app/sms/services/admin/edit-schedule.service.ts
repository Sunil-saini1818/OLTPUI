import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from '../helper';

@Injectable({
  providedIn: 'root',
})
export class EditScheduleService {
  private apiUrl = `${smsUrl}/sms/admin/editStaffSchedule`;

  constructor(private http: HttpClient) {}

  editSchedule(schedule: any): Observable<string> {
    // Important: Tell Angular to expect plain text, not JSON
    return this.http.put(this.apiUrl, schedule, { responseType: 'text' });
  }
}
