import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { VisitorRecord } from '../models/visitor-record';
import { Observable } from 'rxjs';
import { EnquiryRecord } from '../models/enquiry-record';

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {

    private baseUrl = 'http://localhost:8090/api/register';
  
    constructor(private http: HttpClient) {}
  
    visitorRegister(data: VisitorRecord): Observable<string> {
      return this.http.post(`${this.baseUrl}/visitorRegister`, data, { responseType: 'text' });
    }
  
    getAllVisitors(): Observable<VisitorRecord[]> {
      return this.http.get<VisitorRecord[]>(`${this.baseUrl}/visitorsList`);
    }
  
    // updateEnquiry(data: EnquiryRecord): Observable<string> {
    //   return this.http.put(`${this.baseUrl}/enquiryUpdate`, data, { responseType: 'text' });
    // }
  
    getAllEnquiries(): Observable<EnquiryRecord[]> {
      return this.http.get<EnquiryRecord[]>(`${this.baseUrl}/enquiryList`);
    }
  
    getEnquiryById(id: string): Observable<EnquiryRecord> {
      return this.http.get<EnquiryRecord>(`${this.baseUrl}/enquiry/${id}`);
    }
}
