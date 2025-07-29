import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class UserPageService {
private baseUrl = 'http://localhost:8090/api/dino';

  constructor(private http: HttpClient) {}

  getGrievanceByCid(cid: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/checkStatusbyc_id/${cid}`);
  }

  getDescriptionsByCid(cid: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getListOfGrievanceDescriptionbyListCId?cid=${cid}`);
  }

  getActionByCno(cno: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/tofindComplaintsActionByCNo2?cno=${cno}`);
  }

  updateReminder(id: string, newReminder: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/updateReminderbyid/${id}?newReminder=${newReminder}`, null, { responseType: 'text' });
  }
}
 
