import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class ExitAuthService {
  private apiUrl = `${smsUrl}/sms/auth/exitAuth`; 

  constructor(private http: HttpClient) {}

  exitAuth(id: string, category: string): Observable<string> {
    const params = new HttpParams()
      .set('id', id)
      .set('category', category);

    return this.http.get(this.apiUrl, { params, responseType: 'text' });
  }

}