import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EnquiryReg {
  enquiryId: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class OfficerListService {

  private baseUrl = 'http://localhost:8090/ems/officeList';

  constructor(private http: HttpClient) { }

  checkEnquiryStatus(eid: string): Observable<EnquiryReg> {
    return this.http.get<EnquiryReg>(`${this.baseUrl}/checkEnquiryresult/${eid}`, { responseType: 'text' as 'json' });
  }
}
