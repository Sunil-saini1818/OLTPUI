import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class SubmitReportService {
 private apiUrl = `${smsUrl}/sms/report/submitReport`;

  constructor(private http: HttpClient) {}

  submitReport(id: string, type: string, sub: string, content: string): Observable<string> {
    const params = new HttpParams()
      .set('id', id)
      .set('type', type)
      .set('sub', sub)
      .set('content', content);

    return this.http.post(this.apiUrl, null, {
      params,
      responseType: 'text'
    });
  }
}
