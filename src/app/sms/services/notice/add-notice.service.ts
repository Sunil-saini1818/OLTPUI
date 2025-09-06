import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import smsUrl from '../helper';


@Injectable({
  providedIn: 'root'
})
export class AddNoticeService {
  constructor(private http: HttpClient) {}

  addNotice(notice: any, collegeId: string): Observable<string> {
    const params = new HttpParams().set('CID', collegeId);
    return this.http.post(`${smsUrl}/sms/Notice/add`, notice, { params, responseType: 'text' });
  }
}

