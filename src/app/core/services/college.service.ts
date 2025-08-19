import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

interface CollegeRecord {
  rid: number;
  collegeName: string;
  collegeAddress: string;
  contactNo: number;
  pincode: number;
  email: string;
  status: 'Request' | 'Approved' | 'Rejected';
  university: string;
  collegeList: any[];
  constituentCollege: string;
  collegeType: string;
}
@Injectable({
  providedIn: 'root'
})
export class CollegeService {

  constructor(private http: HttpClient) {}

  getColleges(): Observable<CollegeRecord[]> {
    return this.http.get<CollegeRecord[]>(`${baseUrl}/core/collegeRequest/getcollegerecord`);
  }

  updateCollegeRecord(college: CollegeRecord): Observable<string> {
    return this.http.put<string>(`${baseUrl}/core/collegeRequest/updaterecord`, college, { responseType: 'text' as 'json' });
  }

  registerCollegeId(college: CollegeRecord, collegeId: string, password: string): Observable<string> {
    const url = `${baseUrl}?collegeId=${encodeURIComponent(collegeId)}&password=${encodeURIComponent(password)}`;
    return this.http.post<string>(url, college, { responseType: 'text' as 'json' });
  }
}
