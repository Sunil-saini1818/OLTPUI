import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface QmsRecord {
  sno: number;
  authorId?: string;
  riviewerId?: string;
  approverId?: string;
  fileHeader?: string;
  sentToRiviewDate?: string;
  lastDateToRiview?: string;
  templateName?: string;
  countNoOfRiview?: number;
  countNoOfApproves?: number;
  approvedOn?: string;
  release?: number;
  status?: string;
  cid?: number;
  marks?: number;
  session?: string;
  deptid?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthoreditService {

  private baseUrl = 'http://localhost:8090/api/qms';

  constructor(private http: HttpClient) { }

  getFiles(filterString: string): Observable<QmsRecord[]> {
    const params = new HttpParams().set('templateName', filterString);
    return this.http.get<QmsRecord[]>(`${this.baseUrl}/getfiles`, { params });
  }

  toAuthor(record: QmsRecord): Observable<string> {
    return this.http.put(`${this.baseUrl}/toauthor`, record, { responseType: 'text' });
  }

}
