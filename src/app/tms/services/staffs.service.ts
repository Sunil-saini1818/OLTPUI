// path: src/app/tms/services/staffs.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import tmsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class StaffsService {
 // private apiUrl = 'http://localhost:8090/tms/Staffs'; // Adjust if needed

  constructor(private http: HttpClient) {}

  getStaffsByCollegeId(collegeId: string): Observable<any[]> {
    const params = new HttpParams().set('collegeId', collegeId);
    return this.http.get<any[]>(`${tmsUrl}/tms/Staffs`, { params });
  }
}
