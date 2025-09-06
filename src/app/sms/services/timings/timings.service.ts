// src/app/services/timings.service.ts
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import smsUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class TimingsService {
  private baseUrl = `${smsUrl}/sms/timing`;

  constructor(private http: HttpClient) {}




// getDetails(category: string, date: string): Observable<any> {
//   const params = new HttpParams()
//     .set('category', category)
//     .set('dateStr', date);
//   return this.http.get(this.baseUrl, { params, responseType: 'text' }); 
// }
getDetails(category: string, dateStr: string): Observable<any> {
  const params = new HttpParams()
    .set('category', category)
    .set('dateStr', dateStr);

  return this.http.get(`${this.baseUrl}/getDetails`, { params });
}




}
