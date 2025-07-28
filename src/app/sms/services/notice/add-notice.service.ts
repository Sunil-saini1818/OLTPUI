import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../shared/helper1';


@Injectable({
  providedIn: 'root'
})
export class AddNoticeService {
  constructor(private http: HttpClient) {}

  addNotice(notice: any, collegeId: string): Observable<string> {
    const params = new HttpParams().set('CID', collegeId);
    return this.http.post(`${BASE_URL}/Notice/add`, notice, { params, responseType: 'text' });
  }
}

