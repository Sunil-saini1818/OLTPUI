import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import baseUrl from './helper';
import { Observable } from 'rxjs';
import gmsUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class CheckStatusService {
 
  public commonList: any = [];

  private baseUrl = `${gmsUrl}/api/dino`;

  constructor(private http: HttpClient) {}

  getLoginByUserId(userid: string): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/tofindLoginByLoginId?userid=' + userid);
  }

  getComplaintByCId(cid: string): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/checkStatusbyc_id/' + cid);
  }

  getComplaintsByStatus(status: string): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl + '/getListOfComplaintByStatus/' + status);
  }

  setCommonList(data: any[]): void {
    this.commonList = data;
  }

  getCommonList(): any[] {
    return this.commonList;
  }
}

