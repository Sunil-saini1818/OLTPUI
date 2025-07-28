import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';

export interface SecurityStaffSchedule {
  scheduleId: number;
  scheduleName: string;
  scheduleStartTime: string;
  scheduleEndTime: string;
  scheduleAddDate: string; 
  scheduletype?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ViewScheduleService {
 private baseUrl = `${BASE_URL}/admin`; 

  constructor(private http: HttpClient) {}

  getSchedules(): Observable<SecurityStaffSchedule[]> {
    return this.http.get<SecurityStaffSchedule[]>(`${this.baseUrl}/getSchedule`);
  }
}
