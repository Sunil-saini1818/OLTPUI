import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class StudentPersonalService {
 constructor(private http: HttpClient) {}

  getStudentById(userid: string): Observable<any> {
    return this.http.get(`${baseUrl}/api/dino/tofindStudentPersonalByStudentId?userid=${userid}`);
  }
}
