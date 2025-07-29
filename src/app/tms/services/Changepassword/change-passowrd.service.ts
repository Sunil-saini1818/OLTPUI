import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from '../helper';

@Injectable({
  providedIn: 'root',
})
export class ChangePasswordService {
 // private apiUrl = 'http://localhost:8090/tms';  // adjust port if needed

  constructor(private http: HttpClient) {}

  getPassword(loginId: string): Observable<string> {
    // Here the backend expects 'string' as param name
    const params = new HttpParams().set('string', loginId);
    return this.http.get(`${baseUrl}/tms/get`, {
      params,
      responseType: 'text',
    });
  }
}
