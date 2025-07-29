import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class StudentVehicleService {
 // private baseUrl = 'http://localhost:8090/tms'; // Replace with actual backend URL

  constructor(private http: HttpClient) {}

  // Fetch routes
  getRoutes(): Observable<string[]> {
    return this.http.get<string[]>(`${baseUrl}/tms/getRoutes`);
  }

  // Fetch stops by route
  getStopsByRoute(routeId: string): Observable<string[]> {
    let params = new HttpParams().set('routeId', routeId);
    return this.http.get<string[]>(`${baseUrl}/tms/getStopsByRoute`, { params });
  }

  // Fetch registration IDs
  getRegIds(): Observable<string[]> {
    return this.http.get<string[]>(`${baseUrl}/tms/getRegIds`);
  }

  // Submit student vehicle registration
  registerStudentVehicle(data: any): Observable<any> {
    return this.http.post(`${baseUrl}/tms/registerStudentVehicle`, data);
  }
}
