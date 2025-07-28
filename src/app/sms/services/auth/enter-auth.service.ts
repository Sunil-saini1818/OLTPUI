import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';


@Injectable({
  providedIn: 'root'
})
export class EnterAuthService {
  private baseUrl = `${BASE_URL}/auth/enterAuth`; // dynamically append endpoint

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
