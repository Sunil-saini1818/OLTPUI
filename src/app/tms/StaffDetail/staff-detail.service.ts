import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../services/helper';

@Injectable({
  providedIn: 'root'
})
export class StaffDetailService {
 // private apiUrl = 'http://localhost:8090/tms/StaffDetail';

  constructor(private http: HttpClient) {}

  getStaffDetail(staffId: string): Observable<any> {
    const params = new HttpParams().set('staffId', staffId);
    return this.http.get<any>(`${baseUrl}/tms/StaffDetail`, { params });
  }
}
