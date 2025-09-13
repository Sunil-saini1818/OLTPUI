import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import eduUrl from '../edu/services/helper';
import baseUrl from './helper';
import { CountAttendanceResponse, StudentLedger } from '../homeInterfaces/Student-Ledger-model';

interface University {
  uid: string;
}
@Injectable({
  providedIn: 'root'
})
export class RegisterSystemService {
  constructor(private http: HttpClient) {}

  getUniversities(): Observable<University[]> {
    return this.http.get<University[]>(`${eduUrl}/api/edu/getUniversity`).pipe(
      catchError(error => {
        console.error('Error fetching universities:', error);
        return throwError(() => new Error('Failed to load universities. Please try again later.'));
      })
    );
  }

  submitUniversityForm(formData: any): Observable<any> {
    return this.http.post(`${eduUrl}/api/edu/sendRequest`, formData,{ responseType: 'text' }).pipe(
      catchError(error => {
        console.error('Error submitting university form:', error);
        return throwError(() => new Error('Failed to submit university form. Please try again.'));
      })
    );
  }

  submitCollegeForm(formData: any): Observable<any> {
    return this.http.post(`${eduUrl}/api/edu/createCollege`, formData,{ responseType: 'text' }).pipe(
      catchError(error => {
        console.error('Error submitting college form:', error);
        return throwError(() => new Error('Failed to submit college form. Please try again.'));
      })
    );
  }
  getStudentLedger(studentId: string): Observable<StudentLedger> {
    return this.http.get<StudentLedger>(`${baseUrl}/getStudentLedger?studentId=${studentId}`);
  }
  getAttendance(studentId: string): Observable<CountAttendanceResponse> {
    return this.http.get<CountAttendanceResponse>(`${baseUrl}/countAttendance?studentId=${studentId}`);
  }
}
