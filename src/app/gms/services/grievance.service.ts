import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class GrievanceService {
constructor(private http: HttpClient) {}

  getGrievanceByStatusAndDept(dept: string, status: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getGrievanceRegBystatusandDep?department=${dept}&s=${status}`);
  }

  getGrievanceCountsByDept(dept: string): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/dino/getGrievanceRegbyCompAgainstDept?department=${dept}`);
  }
}