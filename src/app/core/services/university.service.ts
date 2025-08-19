import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import baseUrl from './helper';

interface UniversityRecord {
  rid: number;
  name: string;
  address: string;
  contactNumber: number;
  pincode: number;
  email: string;
  status: 'Request' | 'Approved' | 'Rejected';
  universityList: any[];
}

@Injectable({
  providedIn: 'root'
})
export class UniversityService {

  constructor(private http: HttpClient) {}

  getUniversities(): Observable<UniversityRecord[]> {
    return this.http.get<UniversityRecord[]>(`${baseUrl}/core/collegeRequest/getuniversityrecord`);
  }

  updateUniversityRecord(university: UniversityRecord): Observable<string> {
    return this.http.put<string>(`${baseUrl}/core/collegeRequest/updateuniversityrecord`, university,{ responseType: 'text' as 'json' });
  }
  registerUniversityId(university: UniversityRecord, univid: string, password: string): Observable<string> {
    const url = `${baseUrl}/core/collegeRequest/register-univid?univid=${encodeURIComponent(univid)}&password=${encodeURIComponent(password)}`;
    return this.http.post<string>(url, university, { responseType: 'text' as 'json' });
  }
}