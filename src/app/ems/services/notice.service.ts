import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';
export interface CollegeDTO {
  collegeId: string;
}

export interface NoticeDTO {
  id: number;
  title: string;
  message: string;
  typeOfAccess: string;
  collegeId: CollegeDTO;
   timeStamp?: string;
}
@Injectable({
  providedIn: 'root'
})
export class NoticeService {
 

  constructor(private http: HttpClient) {}

    getCollegeById(collegeId: string): Observable<CollegeDTO> {
  return this.http.get<CollegeDTO>(`${baseUrl}/ems/OstNotice/findCollegeByCollegeId`, {
    params: { collegeId: collegeId }
  });
}
  getSurveyComponents(): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/api/survey/componenetList`);
  }

  getDepartments(): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/ems/OstNotice/getEmployeeDeptByDeptId`);
  }

  submitNotice(noticeData: any): Observable<any> {
    return this.http.post(`${baseUrl}/ems/OstNotice/addSurveyNotice`, noticeData, { responseType: 'text' as 'json' });
  }
}
