import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VisitorService {
// private baseUrl = 'http://localhost:8090/sms/visitor';


  constructor(private http: HttpClient) {}
registerVisitor(visitorData: any, choice: string) {
  const url = `http://localhost:8090/sms/visitor/enterVisitor?choice=${choice}`;
  return this.http.post(url, visitorData, { responseType: 'text' }); 
}
}


