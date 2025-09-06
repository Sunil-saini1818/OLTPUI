import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import smsUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class VisitorService {
// private baseUrl = `${smsUrl}/sms/visitor`;


  constructor(private http: HttpClient) {}
registerVisitor(visitorData: any, choice: string) {
  const url = `${smsUrl}sms/visitor/enterVisitor?choice=${choice}`;
  return this.http.post(url, visitorData, { responseType: 'text' }); 
}
}


