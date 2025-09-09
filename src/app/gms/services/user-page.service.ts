import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import gmsUrl from './helper';
@Injectable({
  providedIn: 'root'
})
export class UserPageService {

  constructor(private http: HttpClient) {}

  getGrievanceByCid(cid: string): Observable<any> {
    return this.http.get(`${gmsUrl}/api/dino/checkStatusbyc_id/${cid}`);
  }

  getDescriptionsByCid(cid: string): Observable<any[]> {
    return this.http.get<any[]>(`${gmsUrl}/api/dino/getListOfGrievanceDescriptionbyListCId?cid=${cid}`);
  }

  getActionByCno(cno: string): Observable<any> {
    return this.http.get(`${gmsUrl}/api/dino/tofindComplaintsActionByCNo2?cno=${cno}`);
  }

  updateReminder(id: string, newReminder: number): Observable<any> {
    return this.http.put(`${gmsUrl}/api/dino/updateReminderbyid/${id}?newReminder=${newReminder}`, null, { responseType: 'text' });
  }
}
 
