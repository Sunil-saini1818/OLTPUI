import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VisitorExitService {
  private baseUrl = 'http://localhost:8090/sms/visitor'; 

  constructor(private http: HttpClient) {}


exitVisitor(visitorId: string): Observable<void> {
  return this.http.post<void>(`${this.baseUrl}/exitVisitor?id=${visitorId}`, {});
}
// exitVisitor(visitorId: string): Observable<any> {
//   return this.http.post<any>(`${this.baseUrl}/exitVisitor`, { visitorId });
// }
}

