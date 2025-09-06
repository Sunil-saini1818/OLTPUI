import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from '../helper';

@Injectable({
  providedIn: 'root'
})
export class VisitorExitService {
  private baseUrl = `${smsUrl}/sms/visitor`; 

  constructor(private http: HttpClient) {}


exitVisitor(visitorId: string): Observable<void> {
  return this.http.post<void>(`${this.baseUrl}/exitVisitor?id=${visitorId}`, {});
}
// exitVisitor(visitorId: string): Observable<any> {
//   return this.http.post<any>(`${this.baseUrl}/exitVisitor`, { visitorId });
// }
}

