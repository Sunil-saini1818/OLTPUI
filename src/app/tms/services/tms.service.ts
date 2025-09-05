import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import tmsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class TmsService { // API endpoint

  constructor(private http: HttpClient) {}

  getTmsDetails(): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/tms-details`);
  }
  getVehicleList(): Observable<any[]> {
    return this.http.get<any[]>(`${tmsUrl}/vehicle-list`);
  }
  getRouteList(): Observable<string[]> {
    return this.http.get<string[]>(`${tmsUrl}/route-list`);
  }

  getRouteDetails(routeId: string,collegeid: string): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/route-details?routeId=${routeId}&collegeid=${collegeid}`);
  }
  getStopList(routeId: string, collegeId: string): Observable<string[]> {
    return this.http.get<string[]>(`${tmsUrl}/getStoplist?routeId=${routeId}&collegeid=${collegeId}`);
  }

  getStFtStop(routeId: string, collegeId: string, stop: string): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/getStFtStop?routeId=${routeId}&collegeid=${collegeId}&stopname=${stop}`);
  }
  getStudentsOnRoute(routeId: string, collegeId: string): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/students-on-route?routeId=${routeId}&collegeid=${collegeId}`);
  }
  getFacultiesOnRoute(routeId: string, collegeId: string): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/faculties-on-route?routeId=${routeId}&collegeid=${collegeId}`);
  }
  getStudentVehicleVerification(studentId: string): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/studentVehicleVerification?studentId=${studentId}`);
  }
  getFacultyVehicleVerification(empId: string): Observable<any> {
    return this.http.get<any>(`${tmsUrl}/facultyVehicleVerification?empId=${empId}`);
  }
}
