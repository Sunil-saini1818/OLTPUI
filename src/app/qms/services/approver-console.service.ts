// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class ApproverConsoleService {
//   private baseUrl = 'http://localhost:8090/api/qms';

//   constructor(private http: HttpClient) {}

//   getRecords(templateName: string): Observable<any[]> {
//     return this.http.get<any[]>(`${this.baseUrl}/records?templateName=${templateName}`);
//   }

//   approveRecord(record: any): Observable<any> {
//     return this.http.put(`${this.baseUrl}/approve`, record, { responseType: 'text' });
//   }

//   rejectRecord(record: any): Observable<any> {
//     return this.http.put(`${this.baseUrl}/reject`, record, { responseType: 'text' });
//   }

//   downloadFile(sno: number): Observable<Blob> {
//     return this.http.get(`${this.baseUrl}/download/${sno}`, { responseType: 'blob' });
//   }
// }


// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface QmsRecord {
//   id: number;
//   name: string;
//   status: string;
//   approvedCount: number;
//   approvalTime?: string;
//   [key: string]: any; // for other dynamic props
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class ApproverConsoleService {

//   private baseUrl = 'http://localhost:8090/api/qms';

//   constructor(private http: HttpClient) { }

//   getFiles(templateName: string): Observable<QmsRecord[]> {
//     return this.http.get<QmsRecord[]>(`${this.baseUrl}/getfiles?string=${templateName}`);
//   }

//   approveRecord(record: QmsRecord): Observable<string> {
//     const payload = {
//       id: record.id,
//       status: 'Approved',
//       approvedCount: (record.approvedCount || 0) + 1,
//       approvalTime: new Date().toISOString()
//     };
//     return this.http.put<string>(`${this.baseUrl}/approve`, payload);
//   }

//   rejectRecord(record: QmsRecord): Observable<string> {
//     const payload = {
//       id: record.id,
//       status: 'Rejected'
//     };
//     return this.http.put<string>(`${this.baseUrl}/reject`, payload);
//   }
// }


// import { Injectable } from '@angular/core';
// import { HttpClient, HttpParams } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface QmsRecord {
//   sno: number;                 // ID
//   fileHeader: string;          // Title
//   countNoOfApproves: number;   // Approve count
//   status: string;              // Status text
//   approvedOn?: string;         // ISO date string
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class ApproverConsoleService {
//   private baseUrl = 'http://localhost:8090/api/qms';  // Change port if needed

//   constructor(private http: HttpClient) {}

//   getFiles(templateName: string): Observable<QmsRecord[]> {
//     const params = new HttpParams().set('string', templateName);
//     return this.http.get<QmsRecord[]>(`${this.baseUrl}/getfiles`, { params });
//   }

//   approve(record: QmsRecord): Observable<string> {
//     return this.http.put<string>(`${this.baseUrl}/approve`, record);
//   }

//   reject(record: QmsRecord): Observable<string> {
//     return this.http.put<string>(`${this.baseUrl}/reject`, record);
//   }
// }



import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface QmsRecord {
  sno: number;
  fileHeader: string;
  countNoOfApproves: number;
  status: string;
  approvedOn?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApproverConsoleService {
  private baseUrl = 'http://localhost:8090/api/qms';

  constructor(private http: HttpClient) {}

  getFiles(templateName: string): Observable<QmsRecord[]> {
    const params = new HttpParams().set('templateName', templateName);
    return this.http.get<QmsRecord[]>(`${this.baseUrl}/getfiles`, { params });
  }

  approve(record: QmsRecord): Observable<string> {
    return this.http.put(`${this.baseUrl}/approve`, record, { responseType: 'text' });
  }

  reject(record: QmsRecord): Observable<string> {
    return this.http.put(`${this.baseUrl}/reject`, record, { responseType: 'text' });
  }
}
