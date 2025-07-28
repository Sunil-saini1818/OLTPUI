import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';

@Injectable({
  providedIn: 'root'
})
export class SubmitReportService {
 private apiUrl = `${BASE_URL}/report/submitReport`;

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
