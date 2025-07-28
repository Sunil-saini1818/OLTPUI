import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';

export interface SecurityStaffSchedule {
  scheduleId: number;
  scheduleName: string;
  scheduleStartTime: string;
  scheduleEndTime: string;
  scheduleAddDate?: string | null;
  staffId?: string | null;
  postingPlace?: string | null;
  scheduleType?: string | null;
  scheduleStatus?: string | null;
}


@Injectable({
  providedIn: 'root',
})
export class AddScheduleService {
  private apiUrl = `${BASE_URL}/admin/setSchedule`;

  constructor(private http: HttpClient) {}

setSchedule(schedule: SecurityStaffSchedule): Observable<any> {
  return this.http.post(`${this.apiUrl}`, schedule, { responseType: 'text' });
}
}