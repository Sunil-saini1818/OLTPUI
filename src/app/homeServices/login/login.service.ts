import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from '../helper';
import { UserSession } from 'src/app/homeInterfaces/userSession';

@Injectable({
  providedIn: 'root'
})
export class LoginService {  // Adjust if you need a full API path

  constructor(private http: HttpClient) {}

  checkPassword(userid: string, password: string): Observable<UserSession> {
    const params = new HttpParams()
      .set('userid', userid)
      .set('password', password);

    return this.http.get<UserSession>(`${baseUrl}/login/`, { params ,withCredentials: true});
  }
}
