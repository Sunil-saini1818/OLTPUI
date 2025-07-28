import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';

@Injectable({
  providedIn: 'root'
})
export class ExitAuthService {
  private apiUrl = `${BASE_URL}/auth/exitAuth`; 

  constructor(private http: HttpClient) {}

  exitAuth(id: string, category: string): Observable<string> {
    const params = new HttpParams()
      .set('id', id)
      .set('category', category);

    return this.http.get(this.apiUrl, { params, responseType: 'text' });
  }

}