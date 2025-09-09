
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import gmsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class ComplaintServiceService {

   constructor(private http: HttpClient) {}

 /* registerComplaint(data: any): Observable<any> {
    return this.http.post(`${baseUrl}/api/dino/createComplaintRegister`, data, { responseType: 'text' });
  }
    */
    registerComplaint(data: any): Observable<any> {
    return this.http.post(`${gmsUrl}/api/dino/createComplaintRegister`, data, { responseType: 'text' });
  }

  // New method to get the complaint list
  getComplaintList(): Observable<any[]> {
    return this.http.get<any[]>(`${gmsUrl}/api/dino/getlistofComplainantRegister`);
  }
}
