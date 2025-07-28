import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface Visitor {
  firstName: string;
  lastName: string;
  gender: string;
  contactNo: string;
  email: string;
  address: string;
  purpose?: string;
}
 
@Injectable({
  providedIn: 'root'
})
export class VisitorServiceService {

  

  constructor(private http: HttpClient) {}

 
registerVisitor(visitor: Visitor): Observable<any> {
  return this.http.post(`${baseUrl}/api/register/visitorRegister`, visitor);
}
}
