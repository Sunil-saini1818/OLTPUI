// employee-basic.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeBasicService {
  private baseUrl = 'http://localhost:8090/employeeBasic';

  constructor(private http: HttpClient) {}

  addEmployeeBasic(applicantId: string, deptId: string, postId: string, empData: any): Observable<any> {
    const url = `${this.baseUrl}/add?applicantId=${applicantId}&deptId=${deptId}&postId=${postId}`;
    return this.http.post(url, empData, { responseType: 'text' });
  }
}
