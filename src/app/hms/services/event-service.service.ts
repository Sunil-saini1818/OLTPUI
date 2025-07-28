import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';
import { Observable } from 'rxjs';
import { HostelEventList } from '../models/hostel-event-list';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  findHostelEventListByEventId(eventId: string) {
    throw new Error('Method not implemented.');
  }

  constructor(private http: HttpClient) { }

  addEvent(event: HostelEventList): Observable<string> {

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<string>(`${baseUrl}/api/HostelManagerController/addEvent`, event, { responseType: 'text' as 'json' });
  }

  getEventList(): Observable<HostelEventList[]> {

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.get<HostelEventList[]>(`${baseUrl}/api/HostelManagerController/getEventList`, { headers });
  }

  updateEvent(event: HostelEventList): Observable<string> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<string>(`${baseUrl}/api/HostelManagerController/updateEvent`, event, { responseType: 'text' as 'json' });
  }

 cancelEvent(event: HostelEventList): Observable<HttpResponse<string>> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  return this.http.request<string>('DELETE', `${baseUrl}/api/HostelManagerController/cancelEvent`, {
    headers,
    body: event,
    observe: 'response',
    responseType: 'text' as 'json' // Important: so response isn't parsed as JSON
  });
}



  findEventById(id: number): Observable<HostelEventList> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  return this.http.get<HostelEventList>(`${baseUrl}/api/HostelManagerController/findHostelEventListByEventId`, {headers,params: new HttpParams().set('id', id.toString())
  });
}


}
