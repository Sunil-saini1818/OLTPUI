// import { Injectable } from '@angular/core';
// import { HttpClient, HttpParams } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { ApiConfig } from './helper';

// export interface QmsRecord {
//   sno?: number;
//   authorId: string;
//   riviewerId: string;
//   approverId: string;
//   fileHeader: string;
//   templateName?: string;
//   collegeId?: { collegeId: string };
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class QmsService {

//   private baseUrl = ApiConfig.BASE_URL;

//   constructor(private http: HttpClient) {}

//   getTemplates(collegeId: string): Observable<string[]> {
//     const params = new HttpParams().set('cm', collegeId);
//     return this.http.get<string[]>(`${this.baseUrl}/getTemplates`, { params });
//   }

//   getFiles(templateName: string): Observable<QmsRecord[]> {
//     const params = new HttpParams().set('string', templateName);
//     return this.http.get<QmsRecord[]>(`${this.baseUrl}/getfiles`, { params });
//   }

//   createFiles(files: QmsRecord[]): Observable<string> {
//     return this.http.post(`${this.baseUrl}/createfiles`, files, { responseType: 'text' });
//   }
// }





import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiConfig } from './helper';

export interface QmsRecord {
  sno?: number;
  authorId: string;
  riviewerId: string;
  approverId: string;
  fileHeader: string;
  sentToRiviewDate?: string;   // ISO string dates
  lastDateToRiview?: string;
  templateName?: string;
  countNoOfRiview?: number;
  countNoOfApproves?: number;
  approvedOn?: string;
  collegeId?: { collegeId: string };
}

@Injectable({
  providedIn: 'root'
})
export class QmsService1 {

  private baseUrl = ApiConfig.BASE_URL;

  constructor(private http: HttpClient) {}

  getTemplates(collegeId: string): Observable<string[]> {
    const params = new HttpParams().set('cm', collegeId);
    return this.http.get<string[]>(`${this.baseUrl}/getTemplates`, { params });
  }

  getFiles(templateName: string): Observable<QmsRecord[]> {
    // const params = new HttpParams().set('string', templateName);
    const params = new HttpParams().set('templateName', templateName);

    return this.http.get<QmsRecord[]>(`${this.baseUrl}/getfiles`, { params });
  }

  createFiles(files: QmsRecord[]): Observable<string> {
    return this.http.post(`${this.baseUrl}/createfiles`, files, { responseType: 'text' });
  }

  deleteRecord(sno: number): Observable<string> {
    // Assuming your backend expects the record to delete by sending the sno as a query param
    const params = new HttpParams().set('sno', sno.toString());
    // DELETE with responseType text so we can get message string from backend
    return this.http.delete(`${this.baseUrl}/deleteRecord`, { params, responseType: 'text' });
  }
}
