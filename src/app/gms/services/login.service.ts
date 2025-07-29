import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper'; 
@Injectable({
  providedIn: 'root'
})
export class LoginService {
constructor(private http: HttpClient) {}

  getLoginById(userid: string): Observable<any> {
    return this.http.get(`${baseUrl}/api/dino/tofindLoginByLoginId?userid=${userid}`);
  }
}
