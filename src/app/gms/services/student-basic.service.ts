import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import gmsUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class StudentBasicService {
constructor(private http: HttpClient) {}

   getStudentBasicById(userId: string): Observable<any> {
    return this.http.get<any>(`${gmsUrl}/api/dino/tofindStudentBasicByStudentId?userid=${userId}`);
  }
}

