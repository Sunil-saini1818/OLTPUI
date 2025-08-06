import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class StartCollegeService {
  constructor(private http: HttpClient) {}

  startCollege(collegeId: String): Observable<any> {
  const params = new HttpParams().set('collegeId', collegeId.toString());
  return this.http.post(`${baseUrl}/login/startCollege`, null, { params,responseType: 'text' });
}
}
