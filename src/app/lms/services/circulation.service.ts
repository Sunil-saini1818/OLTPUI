// circulation.service.ts
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';
@Injectable({ providedIn: 'root' })
export class CirculationService {
 

  constructor(private http: HttpClient) {}

  getIssueBookStudentByDate(date: string, cuid: string): Observable<any[]> {
    const params = new HttpParams().set('date', date).set('cuid', cuid);
    return this.http.get<any[]>(`${baseUrl}/ManageCirculation/IssueBookDetailsStudent`, { params });
  }

  getSubmitBookStudentByDate(date: string, cuid: string): Observable<any[]> {
    const params = new HttpParams().set('selectedDate', date).set('cuid', cuid);
    return this.http.get<any[]>(`${baseUrl}/ManageCirculation/SubmitBooksStudents`, { params });
  }

  getIssueBookFacultyByDate(date: string, cuid: string): Observable<any[]> {
    const params = new HttpParams().set('date', date).set('cuid', cuid);
    return this.http.get<any[]>(`${baseUrl}/ManageCirculation/IssueBookDetailsFaculty`, { params });
  }

  getSubmitBookFacultyByDate(date: string, cuid: string): Observable<any[]> {
    const params = new HttpParams().set('selectedDate', date).set('cuid', cuid);
    return this.http.get<any[]>(`${baseUrl}/ManageCirculation/SubmitBooksFaculty`, { params });
  }
}
