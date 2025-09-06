import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from '../helper';


@Injectable({
  providedIn: 'root'
})
export class EnterAuthService {
  private baseUrl = `${smsUrl}/sms/auth/enterAuth`; // dynamically append endpoint

  constructor(private http: HttpClient) {}

  enterAuth(category: string, id: string, choice: string): Observable<string> {
    const params = new HttpParams()
      .set('category', category)
      .set('id', id)
      .set('choice', choice);

    return this.http.get(this.baseUrl, {
      params,
      responseType: 'text'
    });
  }
}
