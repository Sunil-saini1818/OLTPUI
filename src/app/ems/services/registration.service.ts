import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Enquiry {
  enquiryId?: string;
  enquiryDesc?: string;
  enquiryDate?: string;
  enquiryAction?: string;
  id?: string;
  description?: string;
  date?: string;
  action?: string;
  visitorId: string;
}


@Injectable({
  providedIn: 'root'
})
export class RegistrationService {

  private baseUrl = 'http://localhost:8090/ems/registeration';

  constructor(private http: HttpClient) { }

  getEnquiries(): Observable<Enquiry[]> {
    return this.http.get<Enquiry[]>(`${this.baseUrl}/enquiryList`);
  }
}
