import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class QmsService {
  private apiUrl = 'http://localhost:8090/api/qms';  // Base URL for your backend API

  constructor(private http: HttpClient) {}

  // Fetch files based on template name (GET request with query parameter)
  // getFiles(templateName: string): Observable<any[]> {
  //   const params = templateName ? `?string=${templateName}` : '';
  //   return this.http.get<any[]>(`${this.apiUrl}/getfiles${params}`);
  // }

  getFiles(templateName: string): Observable<any[]> {
  let params = new HttpParams();
  if (templateName) {
    params = params.set('templateName', templateName);
  }
  return this.http.get<any[]>(`${this.apiUrl}/getfiles`, { params });
}

  // Send document to approver (POST request, as before)
  sendToApprover(qms: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/toapprover`, qms);
  }
}
