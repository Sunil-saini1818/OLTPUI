import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FacultyAttendanceService {
 // private apiUrl = 'http://localhost:8090/attendance/by-empid-and-date';
 private apiUrl = 'http://localhost:8090/attendance';

  constructor(private http: HttpClient) {}

  getAttendanceByEmpIdAndDate(empId: string, date: string): Observable<any[]> {
    const params = new HttpParams()
      .set('empId', empId)
      .set('date', date); // Format: yyyy-MM-dd

    return this.http.get<any[]>(`${this.apiUrl}/by-empid-and-date`, { params });
  }

  getAttendanceByDate(date: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/by-date?date=${date}`);
}

uploadAttendance(data: any): Observable<string> {
  return this.http.post<string>(`${this.apiUrl}/upload`, data, {
    responseType: 'text' as 'json' 
  });
}
}
